# Will builder options leak into esbuild?

[@fjell/common-config@1.1.44](https://www.npmjs.com/package/@fjell/common-config/v/1.1.44) · [source v1.1.44](https://github.com/fjellgrunn/common-config/tree/d8e34f8afc0e9742d25d619980f5ed47a62af6f0) · [field guide](https://getfjell.com/common-config.html?language=typescript)

The JavaScript CLI helper discards a builder-only option. esbuild compiles one short TypeScript command in memory and the result starts with the Node.js interpreter line.

## Run with a checked lockfile

Use Node.js 22.14+ or 24. In a fresh parent directory run the following. The lab's checkout contains all sixteen exercises. The standalone variant below installs just this example’s inputs.

~~~sh
git clone --depth 1 --branch v0.1.0 https://github.com/fjellgrunn/example-node.git fjell-node-lab
cd fjell-node-lab
node scripts/run.mjs --describe common-config
npm ci
npm test
node scripts/run.mjs --json common-config
~~~

Look for this observation in the JSON result.

> One executable JavaScript file was built in memory.

This is a development helper with a JavaScript export. Applications do not need to load it at runtime.

## Run only this program

Start in a new empty directory outside the lab. Save the following as `package.json`. Keep the resulting lockfile for a repeatable run. It pins transitive versions that can change on a new resolution.

~~~json
{
  "name": "club-common-config",
  "private": true,
  "type": "module",
  "version": "0.0.0",
  "dependencies": {},
  "devDependencies": {
    "@fjell/common-config": "1.1.44",
    "eslint": "9.39.5",
    "typescript": "5.9.3",
    "esbuild": "0.28.1"
  }
}
~~~

Save [common-config.mjs](https://github.com/fjellgrunn/example-node/blob/a67a9797ed28874a4d0cb6c7c2512ea2673ae076/examples/common-config.mjs) alongside the manifest. This listing matches its source at `a67a9797ed28`.

~~~js
import assert from "node:assert/strict";
import { createCliConfig } from "@fjell/common-config/esbuild/cli";
import { build } from "esbuild";

// Compile a small roster command in memory. Builder-only options stay behind.
const config = createCliConfig({
  entryPoints: [],
  stdin: { contents: "const shirt:number = 7; console.log(shirt)", loader: "ts" },
  generateTypes: false,
  write: false,
  sourcemap: false,
});
assert.equal("generateTypes" in config, false);
assert.equal(config.platform, "node");
const result = await build(config);
assert.equal(result.outputFiles.length, 1);
assert.match(result.outputFiles[0].text, /^#!\/usr\/bin\/env node/);
console.log("One executable JavaScript file was built in memory.");
~~~

The command exercises the build helper’s JavaScript export directly. Check the audit output, including any advisories below the failure threshold.

~~~sh
npm install --package-lock-only
npm ci
npm ls --all
npm audit --audit-level=high
node common-config.mjs
~~~

Both variants used synthetic data. The stand-alone program prints the observation above. [Try a related failure case](playbooks.md) or [review the integration](integration.md).
