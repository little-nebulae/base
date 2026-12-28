import type { TsConfigJson } from "type-fest";

import { jsonStringifyLosslessly } from "@little-nebulae/json";
import { nodeWriteFileText } from "@little-nebulae/node-fs";
import { join } from "node:path";

import {
  DIR_NAME_ENUM,
  FILE_NAME_ENUM,
  JSON_SPACE,
  PACKAGE_NAME_ENUM,
} from "@/constants";

export async function writeTsConfig({
  packageDirPath,
}: {
  packageDirPath: string;
}) {
  const tsConfig = {
    extends: `${PACKAGE_NAME_ENUM.LITTLE_NEBULAE.TS_CONFIG}/base.json`,
    compilerOptions: {
      paths: {
        "@/*": [`./${DIR_NAME_ENUM.SRC}/*`],
      },
    },
    include: [`${DIR_NAME_ENUM.SRC}/**/*`, FILE_NAME_ENUM.TSDOWN_CONFIG],
  } satisfies TsConfigJson;

  const path = join(packageDirPath, FILE_NAME_ENUM.TS_CONFIG);
  const text = jsonStringifyLosslessly({
    value: tsConfig,
    space: JSON_SPACE,
  });
  const writeResult = await nodeWriteFileText({ path, text });
  return writeResult;
}

export async function writeTsBuildConfig({
  packageDirPath,
}: {
  packageDirPath: string;
}) {
  const tsBuildConfig = {
    extends: `./${FILE_NAME_ENUM.TS_CONFIG}`,
    compilerOptions: {
      types: [],
    },
    include: [`${DIR_NAME_ENUM.SRC}/**/*`],
  } satisfies TsConfigJson;

  const path = join(packageDirPath, FILE_NAME_ENUM.TS_BUILD_CONFIG);
  const text = jsonStringifyLosslessly({
    value: tsBuildConfig,
    space: JSON_SPACE,
  });
  const writeResult = await nodeWriteFileText({ path, text });
  return writeResult;
}
