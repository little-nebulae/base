import type { BaseErrorCore } from "@little-nebulae/error";

import { BaseError, composeErrorMessage } from "@little-nebulae/error";
import { REDACTED_INPUT } from "@little-nebulae/result";

import type { SESSION_TOKEN_COOKIE } from "@/features/auth/constants";

import { env } from "@/config/env";

export const UNAUTHENTICATED_ERROR_CODE = "UNAUTHENTICATED_ERROR";
export type UnauthenticatedErrorCode = typeof UNAUTHENTICATED_ERROR_CODE;

type UnauthenticatedErrorMeta = { [SESSION_TOKEN_COOKIE]: string | undefined };

export type UnauthenticatedErrorPayload = BaseErrorCore<
  UnauthenticatedErrorCode,
  null
>;

export class UnauthenticatedError extends BaseError<
  UnauthenticatedErrorCode,
  null,
  UnauthenticatedErrorMeta
> {
  readonly code = UNAUTHENTICATED_ERROR_CODE;

  constructor({
    message,
    meta,
  }: {
    message?: string;
    meta: UnauthenticatedErrorMeta;
  }) {
    const hasSessionTokenCookie =
      meta["start_react_auth.session_token"] !== undefined;
    super({
      message:
        message ??
        composeErrorMessage({
          operation: "authenticate user",
          reason: hasSessionTokenCookie
            ? "the session token is invalid"
            : "there is no session token cookie",
        }),
      cause: null,
      meta:
        env.NODE_ENV === "development"
          ? meta
          : {
              "start_react_auth.session_token": hasSessionTokenCookie
                ? REDACTED_INPUT
                : undefined,
            },
    });
    this.name = "UnauthenticatedError";
  }

  createPayload(): UnauthenticatedErrorPayload {
    return {
      code: this.code,
      message: "Unauthenticated request. Please sign in to continue.",
      meta: null,
    };
  }
}
