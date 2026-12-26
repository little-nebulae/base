import type { $ZodError } from "zod/v4/core";

import { expectTypeOf, test } from "vitest";

import type { SchemaValidationErrorCause } from "@/error";

test("$ZodError should extend SchemaValidationErrorCause", () => {
  expectTypeOf<$ZodError>().toExtend<SchemaValidationErrorCause>();
});
