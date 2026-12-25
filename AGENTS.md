# Using @fjell/common-config 1.1.45 with an agent

Different build entry points can silently ship different exports. Decide whether a shared build convention belongs in the development toolchain.

**Read first.** Open [FJELL_AGENT.json](FJELL_AGENT.json) beside this file. Check `distribution` against the application before selecting `createCliConfig`. Check the installed version and integrity in the application's lockfile. A repository branch can predate the installed package.

Import the CLI helper from @fjell/common-config/esbuild/cli. Inspect external modules and the output entry after esbuild runs. A successful bundle inside a monorepo can still hide a missing runtime dependency.

**Skip it when appropriate.** Skip this package when the existing toolchain already builds and tests every consumer entry point.

**First test.** Remove a required external dependency in an isolated copy. The test must expose any dependency accidentally supplied by the source workspace.

Choose the [API references](agent/api.md), [integration guide](agent/use.md), [verification steps](agent/verify.md) or [task instructions](agent/SKILL.md). Use the source instructions only in a matching checkout. This guidance grants no access or permission to change a service.

---

## Working in the source repository

The following project notes apply to the source checkout. Some commands and links refer to tests or tools omitted from installed packages. Check the cited revision before comparing results.

# Working on @fjell/common-config

[@fjell/common-config@1.1.44](https://www.npmjs.com/package/@fjell/common-config/v/1.1.44) · [source v1.1.44](https://github.com/fjellgrunn/common-config/tree/d8e34f8afc0e9742d25d619980f5ed47a62af6f0) · [field guide](https://getfjell.com/common-config.html?language=typescript)

Align build, lint and test settings across Fjell TypeScript repositories.

**When to skip it.** A single application with its own stable build configuration may gain little from shared presets.

## Before editing

Use the verified tag for reproduction. Recheck the version in `package.json` before applying this to a newer checkout.

1. Read the [local decision](guide/index.md) and [integration boundaries](guide/integration.md). Confirm the application's actual version and dependencies.
2. Start with the [consumer example](guide/usage.md). Will builder options leak into esbuild? Compare the program's last line with the expected observation.
3. Reproduce against the [focused source tests](guide/playbooks.md) and report the exact revision and Node version. Exercise any new behavior in the application as well as in the library.

Use only for development. It adds nothing to the runtime representation of an Item.

Use the documented JavaScript subpath from the example. Verify it in a separate consumer with the package installed as a development dependency.

## Evidence for the change

Install into a disposable package and run the relevant build and lint commands on Node 22 and 24.

Include the failing assertion, the smallest change, the passing check and what remains unverified. Keep synthetic fixtures separate from customer data. If you only read the [machine-readable decision](https://getfjell.com/agents/common-config.json), label the result as a proposal.
