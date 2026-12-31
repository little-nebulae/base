export class ValidDate extends Date {
  constructor(value: number | string | Date = new Date()) {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      // oxlint-disable-next-line unicorn/prefer-type-error
      throw new Error("Invalid Date");
    }
    super(date);
  }
}
