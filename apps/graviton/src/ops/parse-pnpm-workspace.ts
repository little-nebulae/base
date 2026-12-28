import type { UnexpectedError } from "@little-nebulae/error";
import type { NodeSystemError } from "@little-nebulae/node-error";
import type { AsyncResult } from "@little-nebulae/result";
import type { YamlParseError } from "@little-nebulae/yaml";

import { nodeReadFileText } from "@little-nebulae/node-fs";
import { createFailure, createSuccess } from "@little-nebulae/result";
import { SchemaValidationError } from "@little-nebulae/schema";
import { yamlParse } from "@little-nebulae/yaml";
import { ArkErrors } from "arktype";
import { join } from "node:path";

import type { PnpmWorkspace } from "@/schemas/pnpm-workspace";

import { FILE_NAME_ENUM } from "@/constants";
import { PnpmWorkspaceSchema } from "@/schemas/pnpm-workspace";

export async function parsePnpmWorkspace({
  cwd,
}: {
  cwd: string;
}): AsyncResult<
  PnpmWorkspace,
  | NodeSystemError<"NO_ENTRY">
  | YamlParseError
  | SchemaValidationError<ArkErrors>
  | UnexpectedError
> {
  const path = join(cwd, FILE_NAME_ENUM.PNPM_WORKSPACE);
  const readFileResult = await nodeReadFileText({ path });
  if (!readFileResult.success) {
    return readFileResult;
  }
  const text = readFileResult.data;

  const parseYamlResult = yamlParse({ source: text });
  if (!parseYamlResult.success) {
    return parseYamlResult;
  }
  const value = parseYamlResult.data;

  const validateResult = PnpmWorkspaceSchema(value);
  if (validateResult instanceof ArkErrors) {
    return createFailure(
      new SchemaValidationError({
        message: validateResult.summary,
        cause: validateResult,
        vendor: PnpmWorkspaceSchema["~standard"].vendor,
      }),
    );
  }
  return createSuccess(validateResult);
}
