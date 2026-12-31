// oxlint-disable typescript/no-unsafe-type-assertion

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
    return super.now() as Timestamp;
  }

  static override parse(dateString: string): Timestamp {
    const timestamp = super.parse(dateString);
    if (Number.isNaN(timestamp)) {
      throw new RangeError("Invalid Date");
    }
    return timestamp as Timestamp;
  }

  override toISOString(): DateTimeString {
    return super.toISOString() as DateTimeString;
  }
}
