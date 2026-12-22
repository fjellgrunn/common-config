import assert from 'node:assert/strict';
import console from 'node:console';
import process from 'node:process';
import { readFileSync } from 'node:fs';

const read = path => JSON.parse(readFileSync(path, 'utf8'));
const manifest = read('package.json');
const lock = read('package-lock.json');
const pins = read('.github/stable-artifact.json');
assert.match(manifest.version, /^\d+\.\d+\.\d+$/);
assert.equal(lock.version, manifest.version);
assert.equal(lock.packages[''].version, manifest.version);
assert.match(pins[manifest.version] ?? '', /^[a-f0-9]{128}$/);
if (process.env.RELEASE_TAG !== undefined) {
  assert.equal(process.env.RELEASE_TAG, `v${manifest.version}`);
  assert.equal(process.env.GITHUB_REF, `refs/tags/v${manifest.version}`);
  assert.equal(process.env.PRERELEASE, 'false');
}
console.log(pins[manifest.version]);
