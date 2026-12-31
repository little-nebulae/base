// oxlint-disable typescript/no-unsafe-type-assertion

import type { DateTimeString, Timestamp } from "@/types";

export const INVALID_DATE_ERROR_MESSAGE = "Invalid Date";

export class ValidDate extends Date {
  constructor(value: number | string | Date = new Date()) {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      throw new RangeError(INVALID_DATE_ERROR_MESSAGE);
    }
    super(date);
  }

  static override now(): Timestamp {
    return super.now() as Timestamp;
  }

  static override parse(dateString: string): Timestamp {
    const timestamp = super.parse(dateString);
    if (Number.isNaN(timestamp)) {
      throw new RangeError(INVALID_DATE_ERROR_MESSAGE);
    }
    return timestamp as Timestamp;
  }

  override toISOString(): DateTimeString {
    return super.toISOString() as DateTimeString;
  }
}
