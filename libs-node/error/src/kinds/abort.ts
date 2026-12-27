import type { BaseErrorMeta } from "@little-nebulae/error";

import { BaseError } from "@little-nebulae/error";

export const NODE_ABORT_ERROR_ENUM = {
  CODE: "NODE_ABORT_ERROR",
  CAUSE: { NAME: "AbortError", CODE: "ABORT_ERR" },
} as const;

interface NodeAbortErrorCause extends Error {
  name: typeof NODE_ABORT_ERROR_ENUM.CAUSE.NAME;
  code: typeof NODE_ABORT_ERROR_ENUM.CAUSE.CODE;
}

export class NodeAbortError<
  TMeta extends BaseErrorMeta = null,
> extends BaseError<
  typeof NODE_ABORT_ERROR_ENUM.CODE,
  NodeAbortErrorCause,
  TMeta
> {
  readonly code = NODE_ABORT_ERROR_ENUM.CODE;

  constructor({
    message,
    cause,
    meta,
  }: {
    message?: string;
    cause: NodeAbortErrorCause;
    meta: TMeta;
  }) {
    super({ message: message ?? cause.message, cause, meta });
    this.name = "NodeAbortError";
  }

  static isCause(error: Error): error is NodeAbortErrorCause {
    if (error instanceof DOMException) {
      return false;
    }
    return "code" in error && error.code === NODE_ABORT_ERROR_ENUM.CAUSE.CODE;
  }
}
