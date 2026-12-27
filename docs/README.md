# @fjell/common-config · Integration

Supplies reusable TypeScript, ESLint and build configurations. Select a configuration for a library or command-line program and keep application-specific options in the consuming project.

[npm 1.1.45](https://www.npmjs.com/package/@fjell/common-config/v/1.1.45) · [Release source](https://github.com/fjellgrunn/common-config/tree/e33cfbb2732fa25759c925ca03358e54e9108bfd) · [Manifest](https://github.com/fjellgrunn/common-config/blob/e33cfbb2732fa25759c925ca03358e54e9108bfd/package.json)

[Run the example](https://github.com/fjellgrunn/common-config/blob/working/.github/README.md) · [Source](common-config.mjs)

## Share TypeScript build settings

Use the shared configuration in lint and build scripts. Review the output format, target environment and external dependencies for the package you build. Consumer code can use its own toolchain.

| API | Use |
| --- | --- |
| `default` | Import the shared ESLint configuration from the package root. |
| `createCliConfig` | Import from `@fjell/common-config/esbuild/cli`. Compose the options for an executable and pass them to the build tool. |

These are development tools. Keep compiler versions and target environments explicit. Check the built package from a clean installation.

## Direct dependencies

The [release manifest](https://github.com/fjellgrunn/common-config/blob/e33cfbb2732fa25759c925ca03358e54e9108bfd/package.json) has no direct Fjell runtime dependencies.

## Verify the release

1. Use an empty directory and the [example program](https://github.com/fjellgrunn/common-config/blob/working/docs/common-config.mjs). Check the output against the expected output.
2. Inspect the dependency tree with `npm ls @fjell/common-config` and confirm `1.1.45`. Match the installed version to the [release source](https://github.com/fjellgrunn/common-config/tree/e33cfbb2732fa25759c925ca03358e54e9108bfd) before comparing behavior.
3. Run lint and build in a clean checkout, then import the output from a separate consumer. A runtime import must resolve without local source aliases or build-only dependencies.

## Build a Node CLI configuration

The helper sets a Node target. Setting write to false prepares an in-memory build. This example inspects the options without invoking the bundler.

Save [common-config.mjs](https://github.com/fjellgrunn/common-config/blob/working/docs/common-config.mjs) in an empty directory. Run the following with Node.js 22.14+ or 24 and npm.

```sh
npm install --save-dev --save-exact @fjell/common-config@1.1.45 eslint@9.39.5 typescript@5.9.3
node common-config.mjs
```

```js
import { log } from "node:console";
import { createCliConfig } from "@fjell/common-config/esbuild/cli";

const config = createCliConfig({
  entryPoints: ["src/main.ts"],
  generateTypes: false,
  write: false
});
log(config.platform, config.write);
```

Expected output

```text
node false
```

## Related APIs

- [Primary keys and composite keys](https://getfjell.com/types.html?language=typescript)
- [Key equality and store behavior](https://getfjell.com/core.html?language=typescript)
- [Validate a change before writing](https://getfjell.com/lib.html?language=typescript)

[API reference](https://getfjell.com/common-config.html?language=typescript) · [Diagram](https://getfjell.com/diagrams.html?language=typescript#flow-common-config) · [Dependencies](https://getfjell.com/architecture.html?language=typescript#part-common-config) · [Tests](https://getfjell.com/common-config.html?language=typescript#reference-check)
