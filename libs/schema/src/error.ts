import type { StandardSchemaV1 } from "@standard-schema/spec";

import { BaseError } from "@little-nebulae/error";

import { formatIssues } from "@/format-issues";

export const SCHEMA_VALIDATION_ERROR_CODE = "SCHEMA_VALIDATION_ERROR";
export type SchemaValidationErrorCode = typeof SCHEMA_VALIDATION_ERROR_CODE;

export interface SchemaValidationErrorCause<
  TIssues extends readonly StandardSchemaV1.Issue[] =
    readonly StandardSchemaV1.Issue[],
>
  extends StandardSchemaV1.FailureResult {
  readonly issues: TIssues;
}

export class SchemaValidationError<
  TCause extends SchemaValidationErrorCause = StandardSchemaV1.FailureResult,
> extends BaseError<
  SchemaValidationErrorCode,
  TCause,
  Pick<StandardSchemaV1.Props, "vendor">
> {
  readonly code = SCHEMA_VALIDATION_ERROR_CODE;
  readonly issues: readonly StandardSchemaV1.Issue[];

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
    this.name = "SchemaValidationError";
    this.issues = cause.issues;
  }
}
