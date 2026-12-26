import { assert, describe, expect, test } from "vitest";
import { z } from "zod";

import { schemaValidate } from "@/validate";

describe("schemaValidate function should work with Zod schemas", async () => {
  test("when the input is valid", async () => {
    const schema = z.json();
    const input = { key: "value" };

    const result = await schemaValidate({ schema, input });

    assert(result.success);
    expect(result.data).toStrictEqual(input);
  });
});
