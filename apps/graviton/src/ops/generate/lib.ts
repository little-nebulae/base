import type { UnexpectedError } from "@little-nebulae/error";
import type { AsyncResult } from "@little-nebulae/result";

import { makeDirRecursively } from "@little-nebulae/node-fs";
import { createSuccess } from "@little-nebulae/result";
import { join } from "node:path";

import { DIR_NAME_ENUM } from "@/constants";
import { writePackageManifest } from "@/ops/write-package-manifest";
import { writeTsConfig } from "@/ops/write-ts-config";

export async function generateLib({
  packageDirPath,
  packageName,
}: {
  packageDirPath: string;
  packageName: string;
}): AsyncResult<void, UnexpectedError> {
  const makeSrcResult = await makeDirRecursively({
    path: join(packageDirPath, DIR_NAME_ENUM.SRC),
  });
  if (!makeSrcResult.success) {
    return makeSrcResult;
  }

  const writePackageManifestResult = await writePackageManifest({
    packageDirPath,
    name: packageName,
  });
  if (!writePackageManifestResult.success) {
    return writePackageManifestResult;
  }

  const writeTsConfigResult = await writeTsConfig({ packageDirPath });
  if (!writeTsConfigResult.success) {
    return writeTsConfigResult;
  }

  return createSuccess(undefined);
}
