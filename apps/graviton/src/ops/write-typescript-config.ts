import type { TsConfigJson } from "type-fest";

import { stringifyJsonValue } from "@little-nebulae/json";
import { nodeWriteFileText } from "@little-nebulae/node-fs";
import { join } from "node:path";

import { DIR_NAME_ENUM, FILE_NAME_ENUM, PACKAGE_NAME_ENUM } from "@/constants";

export async function writeTypeScriptConfig({ dirPath }: { dirPath: string }) {
  const typescriptConfig = {
    extends: `${PACKAGE_NAME_ENUM.LITTLE_NEBULAE.TYPESCRIPT_CONFIG}/base.json`,
    compilerOptions: {
      paths: {
        "@/*": [`./${DIR_NAME_ENUM.SRC}/*`],
      },
    },
    include: [`${DIR_NAME_ENUM.SRC}/**/*`, FILE_NAME_ENUM.TSDOWN_CONFIG],
  } satisfies TsConfigJson;

  const path = join(dirPath, FILE_NAME_ENUM.TYPESCRIPT_CONFIG);
  const text = stringifyJsonValue({ value: typescriptConfig, space: 2 });
  const writeResult = await nodeWriteFileText({ path, text });
  return writeResult;
}
