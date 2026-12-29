import { expect, test } from "vitest";

import { createExample, EXAMPLE } from "@/example";

test("createExample should create a string that starts with the subject and ends with example", () => {
  const subject = "user";
  const example = createExample({ subject });

  expect(example.startsWith(subject)).toBe(true);
  expect(example.endsWith(EXAMPLE)).toBe(true);
});
