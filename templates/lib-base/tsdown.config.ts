import { createLibConfig } from "@little-nebulae/tsdown-config";
import { defineConfig } from "tsdown";

export default defineConfig({
  ...createLibConfig({
    platform: "node",
    dts: false,
    exports: false,
  }),
  deps: {
    alwaysBundle: ["bingo", "zod"],
  },
});
