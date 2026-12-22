import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { copyFileSync, mkdtempSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { fileURLToPath, URL } from "node:url";
import process from "node:process";

const root = fileURLToPath(new URL("../", import.meta.url));
const fixture = new URL("./packed-consumer.fixture.mjs", import.meta.url);
const lock = JSON.parse(readFileSync(join(root, "package-lock.json"), "utf8"));
const npmCli = process.env.npm_execpath;
const [existingTarball, ...extra] = process.argv.slice(2);
assert.ok(npmCli, "Run via npm run test:pack");
assert.equal(extra.length, 0, "Pass at most one existing tarball");

function npm(cwd, args) {
  execFileSync(process.execPath, [npmCli, ...args], { cwd, stdio: "inherit", timeout: 120_000 });
}

const consumer = mkdtempSync(join(tmpdir(), "fjell-packed-consumer-"));
try {
  let archive;
  if (existingTarball) {
    archive = resolve(existingTarball);
    assert.ok(archive.endsWith(".tgz") && statSync(archive).isFile(), "Expected a regular .tgz archive");
  } else {
    npm(root, ["pack", "--ignore-scripts", "--pack-destination", consumer]);
    const tarballs = readdirSync(consumer).filter(name => name.endsWith(".tgz"));
    assert.equal(tarballs.length, 1, "Expected exactly one packed archive");
    archive = join(consumer, tarballs[0]);
  }

  const manifest = { name: "common-config-packed-consumer", private: true, type: "module" };
  writeFileSync(join(consumer, "package.json"), JSON.stringify(manifest));
  copyFileSync(fixture, join(consumer, "smoke.mjs"));
  const peers = ["eslint", "typescript"].map(name => `${name}@${lock.packages[`node_modules/${name}`].version}`);
  npm(consumer, ["install", "--ignore-scripts", "--no-audit", "--no-fund", "--save-exact", archive, ...peers]);
  npm(consumer, ["audit", "--omit=dev", "--audit-level=moderate"]);
  const env = Object.fromEntries(["PATH", "Path", "SystemRoot", "WINDIR", "TMPDIR", "TMP", "TEMP"]
    .filter(key => process.env[key] !== undefined).map(key => [key, process.env[key]]));
  execFileSync(process.execPath, ["smoke.mjs"], { cwd: consumer, env, stdio: "inherit", timeout: 30_000 });
  assert.equal(readFileSync(join(consumer, ".smoke-complete"), "utf8"), "passed\n");
} finally {
  rmSync(consumer, { recursive: true, force: true });
}
