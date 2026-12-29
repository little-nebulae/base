import type { UnexpectedError } from "@little-nebulae/error";
import type { AsyncResult } from "@little-nebulae/result";

import { makeDirRecursively } from "@little-nebulae/node-fs";
import { createSuccess } from "@little-nebulae/result";
import { join } from "node:path";

import type { Platform } from "@/constants";

import { DIR_NAME_ENUM } from "@/constants";
import { writePackageManifest } from "@/ops/write-package-manifest";
import { writeTsConfig } from "@/ops/write-ts-config";

export async function generateLib({
  packageDirPath,
  packageName,
  platform,
}: {
  packageDirPath: string;
  packageName: string;
  platform: Platform;
}): AsyncResult<void, UnexpectedError> {
  const makeSrcResult = await makeDirRecursively({
    path: join(packageDirPath, DIR_NAME_ENUM.SRC),
  });
  if (!makeSrcResult.success) {
    return makeSrcResult;
  }

  const writePackageManifestResult = await writePackageManifest({
    packageDirPath,
    packageName,
    platform,
  });
  if (!writePackageManifestResult.success) {
    return writePackageManifestResult;
  }

  const writeTsConfigResult = await writeTsConfig({ packageDirPath, platform });
  if (!writeTsConfigResult.success) {
    return writeTsConfigResult;
  }

  return createSuccess(undefined);
}
