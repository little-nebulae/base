import type { TsConfigJson } from "type-fest";

import { stringifyJsonValue } from "@little-nebulae/json";
import { nodeWriteFileText } from "@little-nebulae/node-fs";
import { join } from "node:path";

import { FILE_NAME_ENUM } from "@/constants";

export async function writeTypeScriptConfig({ dirPath }: { dirPath: string }) {
  const typescriptConfig = {
    extends: "@little-nebulae/typescript-config/base.json",
    compilerOptions: {
      types: ["node"],
      paths: {
        "@/*": ["./src/*"],
      },
    },
    include: ["src/**/*", "tsdown.config.ts"],
  } satisfies TsConfigJson;

  const path = join(dirPath, FILE_NAME_ENUM.TYPESCRIPT_CONFIG);
  const text = stringifyJsonValue({ value: typescriptConfig, space: 2 });
  const writeResult = await nodeWriteFileText({ path, text });
  return writeResult;
}
