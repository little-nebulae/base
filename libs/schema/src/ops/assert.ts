import type { StandardSchemaV1 } from "@standard-schema/spec";

import { SchemaAssertionError } from "@/errors/assertion";

export async function schemaAssert<TSchema extends StandardSchemaV1>({
  schema,
  input,
}: {
  schema: TSchema;
  input: StandardSchemaV1.InferInput<TSchema>;
}): Promise<StandardSchemaV1.InferOutput<TSchema>> {
  let result = schema["~standard"].validate(input);
  if (result instanceof Promise) {
    result = await result;
  }

  if (result.issues) {
    throw new SchemaAssertionError({
      cause: result,
      vendor: schema["~standard"].vendor,
    });
  }

  return result.value;
}
