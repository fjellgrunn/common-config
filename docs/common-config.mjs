import { createCliConfig } from "@fjell/common-config/esbuild/cli";

const config = createCliConfig({
  entryPoints: ["src/main.ts"],
  generateTypes: false,
  write: false
});
console.log(config.platform, config.write);
