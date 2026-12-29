import type { TsConfigJson } from "type-fest";

import { jsonStringifyLosslessly } from "@little-nebulae/json";
import { nodeWriteFileText } from "@little-nebulae/node-fs";
import { join } from "node:path";

import type { Platform } from "@/constants";

import {
  DIR_NAME_ENUM,
  FILE_NAME_ENUM,
  JSON_SPACE,
  PACKAGE_NAME_ENUM,
} from "@/constants";

const sharedCompilerOptions = {
  paths: {
    "@/*": [`./${DIR_NAME_ENUM.SRC}/*`],
  },
};

export async function writeTsConfig({
  packageDirPath,
  platform = "neutral",
}: {
  packageDirPath: string;
  platform?: Platform;
}) {
  const tsConfig = {
    extends: `${PACKAGE_NAME_ENUM.LITTLE_NEBULAE.TS_CONFIG}/base.json`,
    compilerOptions:
      platform === "node"
        ? { ...sharedCompilerOptions, types: ["node"] }
        : platform === "browser"
          ? { ...sharedCompilerOptions, lib: ["ESNext", "DOM"] }
          : sharedCompilerOptions,
    include: [`${DIR_NAME_ENUM.SRC}/**/*`],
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
