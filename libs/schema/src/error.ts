import type { StandardSchemaV1 } from "@standard-schema/spec";

import { BaseError } from "@little-nebulae/error";

export const SCHEMA_VALIDATION_ERROR_CODE = "SCHEMA_VALIDATION_ERROR";
export type SchemaValidationErrorCode = typeof SCHEMA_VALIDATION_ERROR_CODE;

export interface SchemaValidationErrorCause<
  TIssues extends readonly StandardSchemaV1.Issue[] =
    readonly StandardSchemaV1.Issue[],
> extends Error {
  readonly issues: TIssues;
}

export class SchemaValidationError<
  TCause extends SchemaValidationErrorCause,
> extends BaseError<SchemaValidationErrorCode, TCause, null> {
  readonly code = SCHEMA_VALIDATION_ERROR_CODE;
  readonly issues: readonly StandardSchemaV1.Issue[];

  constructor({ message, cause }: { message: string; cause: TCause }) {
    super({ message, cause, meta: null });
    this.name = "SchemaValidationError";
    this.issues = cause.issues;
  }
}
