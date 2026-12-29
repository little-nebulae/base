import type { UnexpectedError } from "@little-nebulae/error";
import type { AsyncResult } from "@little-nebulae/result";
import type { PackageJson } from "type-fest";

import { jsonStringifyLosslessly } from "@little-nebulae/json";
import { nodeWriteFileText } from "@little-nebulae/node-fs";
import { join } from "node:path";

import type { Platform } from "@/constants";

import { FILE_NAME_ENUM, JSON_SPACE, PACKAGE_NAME_ENUM } from "@/constants";

const sharedDevDependencies = {
  [PACKAGE_NAME_ENUM.LITTLE_NEBULAE.TS_CONFIG]: "workspace:*",
  typescript: "catalog:",
};

export async function writePackageManifest({
  packageDirPath,
  packageName,
  platform = "neutral",
}: {
  packageDirPath: string;
  packageName: string;
  platform?: Platform;
}): AsyncResult<void, UnexpectedError> {
  const packageManifest = {
    name: packageName,
    version: "0.1.0",
    license: "MIT",
    type: "module",
    devDependencies:
      platform === "node"
        ? {
            ...sharedDevDependencies,
            "@types/node": "catalog:",
          }
        : sharedDevDependencies,
  } satisfies PackageJson;

  const path = join(packageDirPath, FILE_NAME_ENUM.PACKAGE_MANIFEST);
  const text = jsonStringifyLosslessly({
    value: packageManifest,
    space: JSON_SPACE,
  });
  const writeResult = await nodeWriteFileText({ path, text });
  return writeResult;
}
