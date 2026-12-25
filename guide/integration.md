# Connecting @fjell/common-config

Use the verified tag for reproduction. Recheck the version in `package.json` before applying this to a newer checkout.

## Where it fits

Align build, lint and test settings across Fjell TypeScript repositories. Use only for development. It adds nothing to the runtime representation of an Item.

The [example](usage.md) makes one point observable. The JavaScript CLI helper discards a builder-only option. esbuild compiles one short TypeScript command in memory and the result starts with the Node.js interpreter line. This is a development helper with a JavaScript export. Applications do not need to load it at runtime.

## Two connections to consider

| Neighbor | How the application uses it |
| --- | --- |
| [@fjell/types](https://getfjell.com/types.html?language=typescript) | Build a declaration consumer separately to catch ESM import mistakes. |
| [@fjell/logging](https://getfjell.com/logging.html?language=typescript) | Check the emitted command with a synthetic log event. Keep its runtime dependency separate from build helpers. |

These are design choices. The actual direct Fjell relationships in the [release manifest](https://github.com/fjellgrunn/common-config/blob/d8e34f8afc0e9742d25d619980f5ed47a62af6f0/package.json) are listed below.

None.

## Try the boundary in your application

Install into a disposable package and run the relevant build and lint commands on Node 22 and 24.

Check an outcome and its side effects separately. Keep the authorization decision with the application. [Read the related chapters](https://getfjell.com/books.html#route-adoption) or [run the focused checks](playbooks.md).
