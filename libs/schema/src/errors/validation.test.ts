import { ArkErrors, type } from "arktype";
import { assert, expect, expectTypeOf, test } from "vitest";
import { z } from "zod";

import { SchemaValidationError } from "@/errors/validation";

test("ZodError should be assignable to SchemaValidationError's cause", () => {
  const parseResult = z.json().safeParse(undefined);
  assert(!parseResult.success);

  const validationError = new SchemaValidationError({
    message: z.prettifyError(parseResult.error),
    cause: parseResult.error,
    vendor: "zod",
  });

  expect(validationError.cause).toBeInstanceOf(z.ZodError);
  expectTypeOf(validationError.cause).toEqualTypeOf<z.ZodError<z.JSONType>>();
});

test("ArkErrors should be assignable to SchemaValidationError's cause", () => {
  const output = type("string")(undefined);
  assert(output instanceof ArkErrors);

  const validationError = new SchemaValidationError({
    message: output.summary,
    cause: output,
    vendor: "zod",
  });

  expect(validationError.cause).toBeInstanceOf(ArkErrors);
  expectTypeOf(validationError.cause).toEqualTypeOf<ArkErrors>();
});
