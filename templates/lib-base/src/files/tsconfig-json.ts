import type { TsConfigJson } from "type-fest";

import {
  SOURCE_DIRECTORY_NAME,
  TYPESCRIPT_CONFIG_PACKAGE_NAME,
} from "@/constants";

const sourceIncludeGlob = `${SOURCE_DIRECTORY_NAME}/**/*`;

export const tsConfigJson = {
  extends: `${TYPESCRIPT_CONFIG_PACKAGE_NAME}/base.json`,
  compilerOptions: {
    types: ["node"],
    paths: {
      "@/*": [`./${SOURCE_DIRECTORY_NAME}/*`],
    },
  },
  include: [sourceIncludeGlob, "tsdown.config.ts"],
} satisfies TsConfigJson;

export const tsConfigBuildJson = {
  extends: "./tsconfig.json",
  compilerOptions: {
    types: [],
  },
  include: [sourceIncludeGlob],
} satisfies TsConfigJson;
