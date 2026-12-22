import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import console from "node:console";
import { mkdirSync, writeFileSync } from "node:fs";
import process from "node:process";
import { fileURLToPath, URL } from "node:url";
import base from "@fjell/common-config";
import app from "@fjell/common-config/app";
import { createBuilder } from "@fjell/common-config/esbuild";
import { createCliConfig } from "@fjell/common-config/esbuild/cli";
import { createLibraryConfig } from "@fjell/common-config/esbuild/library";
import buildMultiFile from "@fjell/common-config/esbuild/multi-file";
import { createReactConfig } from "@fjell/common-config/esbuild/react";
import library from "@fjell/common-config/library";
import { ESLint } from "eslint";

const source = "src/nested/entry.ts";
const contents = "export const value: number = 42;\n";
mkdirSync("src/nested", { recursive: true });
writeFileSync(source, contents);
for (const config of [base, library, app]) {
  assert.ok(Array.isArray(config) && config.length > 0);
  const lint = new ESLint({ overrideConfigFile: true, overrideConfig: config });
  const [result] = await lint.lintText(contents, { filePath: source });
  assert.equal(result.errorCount + result.warningCount, 0, JSON.stringify(result.messages));
  const [invalid] = await lint.lintText("export var value: number = 42;\n", { filePath: source });
  assert.ok(invalid.messages.some(message => message.ruleId === "no-var" && message.severity === 2));
}
for (const configure of [createBuilder, createCliConfig, createLibraryConfig, createReactConfig]) {
  assert.equal(typeof configure, "function");
}

const tsc = fileURLToPath(new URL("./node_modules/typescript/bin/tsc", import.meta.url));
execFileSync(process.execPath, [tsc, "--noEmit", "--strict", source], { stdio: "inherit", timeout: 20_000 });
await buildMultiFile({ srcDir: "src", outdir: "dist", generateTypes: false });
const { value } = await import("./dist/nested/entry.js");
assert.equal(value, 42);
writeFileSync(".smoke-complete", "passed\n", { flag: "wx" });
console.log("Packed consumer passed: eight exports, three ESLint configs, TypeScript and nested esbuild output.");
