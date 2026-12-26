import type { TsConfigJson } from "type-fest";

import {
  FILE_NAME_ENUM,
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
  include: [sourceIncludeGlob, FILE_NAME_ENUM.TSDOWN_CONFIG],
} satisfies TsConfigJson;

export const tsConfigBuildJson = {
  extends: `./${FILE_NAME_ENUM.TS_CONFIG}`,
  compilerOptions: {
    types: [],
  },
  include: [sourceIncludeGlob],
} satisfies TsConfigJson;
