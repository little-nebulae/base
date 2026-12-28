import { type } from "arktype";
import { assert, describe, expect, test } from "vitest";
import { z } from "zod";

import { SchemaValidationError } from "@/errors/validation";
import { schemaValidate } from "@/ops/validate";

describe("schemaValidate function should work with Zod schemas", async () => {
  test("when the input is valid", async () => {
    const schema = z.json();
    const input = { key: "value" };

    const result = await schemaValidate({ schema, input });

    assert(result.success);
    expect(result.data).toStrictEqual(input);
  });

  test("when the input is invalid", async () => {
    const schema = z.string().nonempty();
    const input = "";

    const result = await schemaValidate({ schema, input });

    assert(!result.success);
    expect(result.error).toBeInstanceOf(SchemaValidationError);
  });
});

describe("schemaValidate function should work with ArkType schemas", async () => {
  test("when the input is valid", async () => {
    const schema = type("object.json");
    const input = { key: "value" };

    const result = await schemaValidate({ schema, input });

    assert(result.success);
    expect(result.data).toStrictEqual(input);
  });

  test("when the input is invalid", async () => {
    const schema = type("string.nonblank");
    const input = "";

    const result = await schemaValidate({ schema, input });

    assert(!result.success);
    expect(result.error).toBeInstanceOf(SchemaValidationError);
  });
});
