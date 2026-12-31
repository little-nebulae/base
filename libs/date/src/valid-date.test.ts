import { expect, test } from "vitest";

import { ValidDate } from "@/valid-date";

test("A ValidDate instance should also be an instance of Date", () => {
  expect(new ValidDate()).toBeInstanceOf(Date);
});
