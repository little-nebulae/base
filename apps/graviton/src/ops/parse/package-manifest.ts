import type { UnexpectedError } from "@little-nebulae/error";
import type { JsonParseError } from "@little-nebulae/json";
import type { NodeSystemError } from "@little-nebulae/node-error";
import type { AsyncResult } from "@little-nebulae/result";

import { jsonParse } from "@little-nebulae/json";
import { nodeReadFileText } from "@little-nebulae/node-fs";
import { createFailure, createSuccess } from "@little-nebulae/result";
import { SchemaValidationError } from "@little-nebulae/schema";
import { ArkErrors } from "arktype";
import { join } from "node:path";

import type { PackageManifest } from "@/schemas/package-manifest";

import { FILE_NAME_ENUM } from "@/constants";
import { PackageManifestSchema } from "@/schemas/package-manifest";

export async function parsePackageManifest({
  packageDirPath,
}: {
  packageDirPath: string;
}): AsyncResult<
  PackageManifest,
  | NodeSystemError<"NO_ENTRY">
  | JsonParseError
  | SchemaValidationError<ArkErrors>
  | UnexpectedError
> {
  const path = join(packageDirPath, FILE_NAME_ENUM.PACKAGE_MANIFEST);

  const readFileResult = await nodeReadFileText({ path });
  if (!readFileResult.success) {
    return readFileResult;
  }
  const text = readFileResult.data;

  const parseJsonResult = jsonParse(text);
  if (!parseJsonResult.success) {
    return parseJsonResult;
  }
  const json = parseJsonResult.data;

  const validateResult = PackageManifestSchema(json);
  if (validateResult instanceof ArkErrors) {
    return createFailure(
      new SchemaValidationError({
        message: validateResult.summary,
        cause: validateResult,
        vendor: PackageManifestSchema["~standard"].vendor,
      }),
    );
  }
  const packageManifest = validateResult;
  return createSuccess(packageManifest);
}
