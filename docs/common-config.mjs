import { log } from "node:console";
import { createCliConfig } from "@fjell/common-config/esbuild/cli";

const config = createCliConfig({
  entryPoints: ["src/main.ts"],
  generateTypes: false,
  write: false
});
log(config.platform, config.write);
