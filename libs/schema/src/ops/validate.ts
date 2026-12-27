import type {
  AsyncDetailedResult,
  ResultDetails,
} from "@little-nebulae/result";
import type { StandardSchemaV1 } from "@standard-schema/spec";

import {
  createDetailedFailure,
  createDetailedSuccess,
} from "@little-nebulae/result";

import { SchemaValidationError } from "@/errors/validation";

export async function schemaValidate<
  TSchema extends StandardSchemaV1,
  TInput extends unknown,
>({
  schema,
  input,
}: {
  schema: TSchema;
  input: TInput;
}): AsyncDetailedResult<
  [{ schema: TSchema; input: TInput }],
  { data: StandardSchemaV1.InferOutput<TSchema>; children: [] },
  { error: SchemaValidationError; children: [] }
> {
  const details = {
    source: "libs/schema/src/ops/validate.ts",
    input: [{ schema, input }],
    children: [],
  } satisfies ResultDetails<[{ schema: TSchema; input: TInput }], []>;

  let result = schema["~standard"].validate(input);
  if (result instanceof Promise) {
    result = await result;
  }

  if (result.issues) {
    return createDetailedFailure({
      details,
      error: new SchemaValidationError({
        cause: result,
        vendor: schema["~standard"].vendor,
      }),
    });
  }

  return createDetailedSuccess({ details, data: result.value });
}
