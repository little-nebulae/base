import type { TsConfigJson } from "type-fest";

import { TYPESCRIPT_CONFIG_PACKAGE_NAME } from "@/constants";

export const tsConfigJson = {
  extends: `${TYPESCRIPT_CONFIG_PACKAGE_NAME}/base.json`,
  compilerOptions: {
    types: ["node"],
    paths: {
      "@/*": ["./src/*"],
    },
  },
  include: ["src/**/*", "tsdown.config.ts"],
} satisfies TsConfigJson;
