import type { StandardSchemaV1 } from "@standard-schema/spec";

import { BaseError } from "@little-nebulae/error";

import { formatIssues } from "@/format-issues";

export const SCHEMA_ASSERTION_ERROR_CODE = "SCHEMA_ASSERTION_ERROR";
export type SchemaAssertionErrorCode = typeof SCHEMA_ASSERTION_ERROR_CODE;

export class SchemaAssertionError<
  TCause extends StandardSchemaV1.FailureResult =
    StandardSchemaV1.FailureResult,
> extends BaseError<
  SchemaAssertionErrorCode,
  TCause,
  Pick<StandardSchemaV1.Props, "vendor">
> {
  readonly code = SCHEMA_ASSERTION_ERROR_CODE;
  readonly issues: TCause["issues"];

  constructor({
    message,
    cause,
    vendor,
  }: {
    message?: string;
    cause: TCause;
    vendor: string;
  }) {
    super({
      message: message ?? formatIssues(cause.issues),
      cause,
      meta: { vendor },
    });
    this.name = "SchemaAssertionError";
    this.issues = cause.issues;
  }
}
