import type { UnexpectedError } from "@little-nebulae/error";
import type { AsyncResult } from "@little-nebulae/result";
import type { PackageJson } from "type-fest";

import { jsonStringifyLosslessly } from "@little-nebulae/json";
import { nodeWriteFileText } from "@little-nebulae/node-fs";
import { join } from "node:path";

import { FILE_NAME_ENUM, JSON_SPACE, PACKAGE_NAME_ENUM } from "@/constants";

export async function writePackageManifest({
  packageDirPath,
  name,
}: {
  packageDirPath: string;
  name: string;
}): AsyncResult<void, UnexpectedError> {
  const packageManifest = {
    name,
    version: "0.1.0",
    license: "MIT",
    files: ["dist"],
    type: "module",
    sideEffects: false,
    exports: {
      ".": "./dist/index.js",
      [`./${FILE_NAME_ENUM.PACKAGE_MANIFEST}`]: `./${FILE_NAME_ENUM.PACKAGE_MANIFEST}`,
    },
    publishConfig: {
      access: "public",
      tag: "latest",
    },
    scripts: {
      build: "tsdown",
    },
    devDependencies: {
      "@arethetypeswrong/core": "catalog:",
      [PACKAGE_NAME_ENUM.LITTLE_NEBULAE.TSDOWN_CONFIG]: "workspace:*",
      [PACKAGE_NAME_ENUM.LITTLE_NEBULAE.TS_CONFIG]: "workspace:*",
      publint: "catalog:",
      tsdown: "catalog:",
      typescript: "catalog:",
    },
  } satisfies PackageJson;

  const path = join(packageDirPath, FILE_NAME_ENUM.PACKAGE_MANIFEST);
  const text = jsonStringifyLosslessly({
    value: packageManifest,
    space: JSON_SPACE,
  });
  const writeResult = await nodeWriteFileText({ path, text });
  return writeResult;
}
