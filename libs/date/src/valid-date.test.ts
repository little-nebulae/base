import { expect, test } from "vitest";

import { INVALID_DATE_ERROR_MESSAGE, ValidDate } from "@/valid-date";

test("A ValidDate instance should also be an instance of Date", () => {
  expect(new ValidDate()).toBeInstanceOf(Date);
});

test("ValidDate's constructor should throw a RangeError when the input would create an invalid date", () => {
  expect(() => new ValidDate(Number.MAX_SAFE_INTEGER)).toThrow(
    new RangeError(INVALID_DATE_ERROR_MESSAGE),
  );
});
