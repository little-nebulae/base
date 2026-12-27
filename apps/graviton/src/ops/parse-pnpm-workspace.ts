import type { UnexpectedError } from "@little-nebulae/error";
import type { NodeSystemError } from "@little-nebulae/node-error";
import type { AsyncResult, StartingDetails } from "@little-nebulae/result";
import type { YamlParseError } from "@little-nebulae/yaml";
import type { ZodError } from "zod";

import { nodeReadFileText } from "@little-nebulae/node-fs";
import {
  createDetailedFailure,
  createDetailedSuccess,
} from "@little-nebulae/result";
import { SchemaValidationError } from "@little-nebulae/schema";
import { yamlParse } from "@little-nebulae/yaml";
import { join } from "node:path";
import { prettifyError } from "zod";

import { PnpmWorkspaceSchema } from "@/schemas/pnpm-workspace";

export async function parsePnpmWorkspace({ cwd }: { cwd: string }) {
  const startingDetails = {
    source: "apps/graviton/src/ops/parse-pnpm-workspace.ts",
    input: { cwd },
  } satisfies StartingDetails<{ cwd: string }>;

  const path = join(cwd, "pnpm-workspace.yaml");
  const readFileResult = await nodeReadFileText({ path });
  if (!readFileResult.success) {
    return createDetailedFailure({
      error: readFileResult.error,
      details: { ...startingDetails, children: [readFileResult] },
    });
  }
  const text = readFileResult.data;

  const parseYamlResult = yamlParse({ source: text });
  if (!parseYamlResult.success) {
    return createDetailedFailure({
      error: parseYamlResult.error,
      details: {
        ...startingDetails,
        children: [readFileResult, parseYamlResult],
      },
    });
  }
  const value = parseYamlResult.data;

  const validateResult = PnpmWorkspaceSchema.safeParse(value);
  if (!validateResult.success) {
    return createDetailedFailure({
      error: new SchemaValidationError({
        message: prettifyError(validateResult.error),
        cause: validateResult.error,
        vendor: PnpmWorkspaceSchema["~standard"].vendor,
      }),
      details: {
        ...startingDetails,
        children: [readFileResult, parseYamlResult],
      },
    });
  }
  const { data } = validateResult;

  return createDetailedSuccess({
    data,
    details: {
      ...startingDetails,
      children: [readFileResult, parseYamlResult],
    },
  });
}
