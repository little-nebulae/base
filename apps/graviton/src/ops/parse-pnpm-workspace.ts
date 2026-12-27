import type { UnexpectedError } from "@little-nebulae/error";
import type { NodeSystemError } from "@little-nebulae/node-error";
import type { AsyncResult } from "@little-nebulae/result";
import type { YamlParseError } from "@little-nebulae/yaml";
import type { ZodError } from "zod";

import { nodeReadFileText } from "@little-nebulae/node-fs";
import { createFailure, createSuccess } from "@little-nebulae/result";
import { SchemaValidationError } from "@little-nebulae/schema";
import { yamlParse } from "@little-nebulae/yaml";
import { join } from "node:path";
import { prettifyError } from "zod";

import type { PnpmWorkspace } from "@/schemas/pnpm-workspace";

import { PnpmWorkspaceSchema } from "@/schemas/pnpm-workspace";

export async function parsePnpmWorkspace({
  cwd,
}: {
  cwd: string;
}): AsyncResult<
  PnpmWorkspace,
  | NodeSystemError<"NO_ENTRY">
  | YamlParseError
  | SchemaValidationError<ZodError>
  | UnexpectedError
> {
  const path = join(cwd, "pnpm-workspace.yaml");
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

  const validateResult = PnpmWorkspaceSchema.safeParse(value);
  if (!validateResult.success) {
    return createFailure(
      new SchemaValidationError({
        message: prettifyError(validateResult.error),
        cause: validateResult.error,
        vendor: PnpmWorkspaceSchema["~standard"].vendor,
      }),
    );
  }
  const { data } = validateResult;

  return createSuccess(data);
}
