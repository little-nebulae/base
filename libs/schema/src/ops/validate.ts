import type { AsyncResult } from "@little-nebulae/result";
import type { StandardSchemaV1 } from "@standard-schema/spec";

import { createFailure, createSuccess } from "@little-nebulae/result";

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
}): AsyncResult<
  StandardSchemaV1.InferOutput<TSchema>,
  SchemaValidationError<StandardSchemaV1.FailureResult>
> {
  let result = schema["~standard"].validate(input);
  if (result instanceof Promise) {
    result = await result;
  }

  if (result.issues) {
    return createFailure(
      new SchemaValidationError({
        cause: result,
        vendor: schema["~standard"].vendor,
      }),
    );
  }

  return createSuccess(result.value);
}
