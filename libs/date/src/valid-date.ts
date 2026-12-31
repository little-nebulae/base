import type { DateTimeString, Timestamp } from "@/types";

export class ValidDate extends Date {
  constructor(value: number | string | Date = new Date()) {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      // oxlint-disable-next-line unicorn/prefer-type-error
      throw new Error("Invalid Date");
    }
    super(date);
  }

  static override now(): Timestamp {
    // oxlint-disable-next-line typescript/no-unsafe-type-assertion
    return super.now() as Timestamp;
  }

  static override parse(dateString: string): Timestamp {
    const timestamp = super.parse(dateString);
    if (Number.isNaN(timestamp)) {
      throw new RangeError("Invalid Date");
    }
    // oxlint-disable-next-line typescript/no-unsafe-type-assertion
    return timestamp as Timestamp;
  }

  override toISOString(): DateTimeString {
    // oxlint-disable-next-line typescript/no-unsafe-type-assertion
    return super.toISOString() as DateTimeString;
  }
}
