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
