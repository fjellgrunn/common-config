# @fjell/common-config in a team roster

[@fjell/common-config@1.1.44](https://www.npmjs.com/package/@fjell/common-config/v/1.1.44) · [source v1.1.44](https://github.com/fjellgrunn/common-config/tree/d8e34f8afc0e9742d25d619980f5ed47a62af6f0) · [field guide](https://getfjell.com/common-config.html?language=typescript)

Use the verified tag for reproduction. Recheck the version in `package.json` before applying this to a newer checkout.

## Will builder options leak into esbuild?

The JavaScript CLI helper discards a builder-only option. esbuild compiles one short TypeScript command in memory and the result starts with the Node.js interpreter line.

| Decision | Criterion |
| --- | --- |
| Choose this library | Align build, lint and test settings across Fjell TypeScript repositories. |
| Keep it simpler | A single application with its own stable build configuration may gain little from shared presets. |
| Responsibility of the caller | Use only for development. It adds nothing to the runtime representation of an Item. |

## Choose a starting point

- [Run one program](usage.md) from a clean consumer. Expected result — One executable JavaScript file was built in memory.
- [Trace the interfaces](integration.md) to see what belongs in the surrounding application.
- [Check the source and plan a failure case](playbooks.md) against the verified release.
- [Read the field books](https://getfjell.com/books.html#route-adoption) · Would Fjell help here?

[Decision data](https://getfjell.com/agents/common-config.json) · [All sixteen exercises](https://github.com/fjellgrunn/example-node/blob/a67a9797ed28874a4d0cb6c7c2512ea2673ae076/recipes.json)
