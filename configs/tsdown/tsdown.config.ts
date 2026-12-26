import { defineConfig } from "tsdown";

import { createLibConfig } from "./src/index.ts";

export default defineConfig({
  ...createLibConfig(),
  deps: {
    neverBundle: ["tsdown"],
  },
});
