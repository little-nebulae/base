import type { StandardSchemaV1 } from "@standard-schema/spec";
import type { $ZodError } from "zod/v4/core";

import { BaseError } from "@little-nebulae/error";
import { prettifyError } from "zod/v4/core";

export const SCHEMA_VALIDATION_ERROR_CODE = "SCHEMA_VALIDATION_ERROR";
export type SchemaValidationErrorCode = typeof SCHEMA_VALIDATION_ERROR_CODE;

export interface SchemaValidationErrorCause<
  TIssues extends readonly StandardSchemaV1.Issue[] =
    readonly StandardSchemaV1.Issue[],
> extends Error {
  readonly issues: TIssues;
}

export class SchemaValidationError extends BaseError<
  SchemaValidationErrorCode,
  $ZodError,
  null
> {
  readonly code = SCHEMA_VALIDATION_ERROR_CODE;
  readonly issues: readonly StandardSchemaV1.Issue[];

  constructor({ message, cause }: { message?: string; cause: $ZodError }) {
    super({ message: message ?? prettifyError(cause), cause, meta: null });
    this.name = "SchemaValidationError";
    this.issues = cause.issues;
  }
}
