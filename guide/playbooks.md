# @fjell/common-config playbook

[@fjell/common-config@1.1.44](https://www.npmjs.com/package/@fjell/common-config/v/1.1.44) · [source v1.1.44](https://github.com/fjellgrunn/common-config/tree/d8e34f8afc0e9742d25d619980f5ed47a62af6f0) · [field guide](https://getfjell.com/common-config.html?language=typescript)

Use the verified tag for reproduction. Recheck the version in `package.json` before applying this to a newer checkout.

## 1. Decide before adding a dependency

Align build, lint and test settings across Fjell TypeScript repositories. A single application with its own stable build configuration may gain little from shared presets.

Read the [decision record](https://getfjell.com/agents/common-config.json) or run `node src/cli.mjs explain common-config typescript` in [Navigator v0.2.0](https://github.com/fjellgrunn/navigator/tree/v0.2.0). The decision includes a proposed test. An adviser cannot certify the environment where your application will run.

## 2. Reproduce one behavior

Follow [the consumer run](usage.md). Match the package version, source SHA-256 and observation from `node scripts/run.mjs --json common-config` with the [pinned recipe](https://github.com/fjellgrunn/example-node/blob/a67a9797ed28874a4d0cb6c7c2512ea2673ae076/recipes.json). If the dependency tree differs, record it before changing any code.

This is a development helper with a JavaScript export. Applications do not need to load it at runtime.

## 3. Check the source

Use Node.js 22.14+ or 24 in a fresh folder. The checked source revision is `d8e34f8afc0e9742d25d619980f5ed47a62af6f0`.

~~~sh
git clone --depth 1 --branch v1.1.44 https://github.com/fjellgrunn/common-config.git inspect-common-config
cd inspect-common-config
test "$(git rev-parse HEAD)" = "d8e34f8afc0e9742d25d619980f5ed47a62af6f0" || exit 1
npm ci
node --test tests/esbuild-config.test.js
~~~

This focused run passed **4 tests** on each of Node.js 22.24 and 24.24. The consumer above runs against npm. The tests here exercise a source checkout.

- [tests/esbuild-config.test.js](https://github.com/fjellgrunn/common-config/blob/d8e34f8afc0e9742d25d619980f5ed47a62af6f0/tests/esbuild-config.test.js)

## 4. Extend the exercise

Add two entry points under different source folders with the same file name. Build the package and import both public paths from a clean consumer. Check the declarations as well as the JavaScript.

This is a proposed application check. Record the setup, inputs, observations and any remaining differences. State whether the backing service was real, emulated or absent.
