import type { StandardSchemaV1 } from "@standard-schema/spec";

export async function schemaValidate<TSchema extends StandardSchemaV1>({
  schema,
  input,
}: {
  schema: TSchema;
  input: StandardSchemaV1.InferInput<TSchema>;
}) {
  let result = schema["~standard"].validate(input);
  if (result instanceof Promise) {
    result = await result;
  }

  if (result.issues) {
    return result.issues;
  }

  return result.value;
}
