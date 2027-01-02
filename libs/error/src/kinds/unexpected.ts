import type { BaseErrorCore, BaseErrorMeta } from "@/kinds/base";

import { DEFAULT_ERROR_MESSAGE } from "@/constants";
import { BaseError } from "@/kinds/base";

export const UNEXPECTED_ERROR_CODE = "UNEXPECTED_ERROR";
export type UnexpectedErrorCode = typeof UNEXPECTED_ERROR_CODE;

export type UnauthenticatedErrorPayload = BaseErrorCore<
  UnexpectedErrorCode,
  null
>;

export class UnexpectedError<
  TCause = unknown,
  TMeta extends BaseErrorMeta = null,
> extends BaseError<UnexpectedErrorCode, TCause, TMeta> {
  readonly code = UNEXPECTED_ERROR_CODE;

  constructor({
    message,
    cause,
    meta,
  }: {
    message: string;
    cause: TCause;
    meta: TMeta;
  }) {
    super({ message, cause, meta });
    this.name = "UnexpectedError";
  }

  getPayload({
    message = DEFAULT_ERROR_MESSAGE,
  }: { message?: string } = {}): UnauthenticatedErrorPayload {
    return {
      code: this.code,
      message,
      meta: null,
    };
  }
}
