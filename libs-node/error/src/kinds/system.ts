import type { BaseErrorMeta } from "@little-nebulae/error";

import { BaseError } from "@little-nebulae/error";

export const NODE_SYSTEM_ERROR_ENUM = {
  PERMISSION_DENIED: {
    CODE: "NODE_PERMISSION_DENIED_SYSTEM_ERROR",
    ERRNO: -1,
  },
  NO_ENTRY: {
    CODE: "NODE_NO_ENTRY_SYSTEM_ERROR",
    ERRNO: -2,
  },
  ACCESS_DENIED: {
    CODE: "NODE_ACCESS_DENIED_SYSTEM_ERROR",
    ERRNO: -13,
  },
  ALREADY_EXISTED: {
    CODE: "NODE_ALREADY_EXISTED_SYSTEM_ERROR",
    ERRNO: -17,
  },
  NOT_DIRECTORY: {
    CODE: "NODE_NOT_DIRECTORY_SYSTEM_ERROR",
    ERRNO: -20,
  },
  IS_DIRECTORY: {
    CODE: "NODE_IS_DIRECTORY_SYSTEM_ERROR",
    ERRNO: -21,
  },
  FILE_TOO_BIG: {
    CODE: "NODE_FILE_TOO_BIG_SYSTEM_ERROR",
    ERRNO: -27,
  },
  NAME_TOO_LONG: {
    CODE: "NODE_NAME_TOO_LONG_SYSTEM_ERROR",
    ERRNO: -36,
  },
  OVERFLOW: {
    CODE: "NODE_OVERFLOW_SYSTEM_ERROR",
    ERRNO: -75,
  },
} as const satisfies Record<
  Uppercase<string>,
  { CODE: `NODE_${Uppercase<string>}_SYSTEM_ERROR`; ERRNO: number }
>;

type NodeSystemErrorEnum = typeof NODE_SYSTEM_ERROR_ENUM;
type NodeSystemErrorShortCode = keyof NodeSystemErrorEnum;
type NodeSystemErrorCode<TShortCode extends NodeSystemErrorShortCode> =
  NodeSystemErrorEnum[TShortCode]["CODE"];

interface NodeSystemErrorCause<TShortCode extends NodeSystemErrorShortCode>
  extends NodeJS.ErrnoException {
  errno: NodeSystemErrorEnum[TShortCode]["ERRNO"];
}

export class NodeSystemError<
  TShortCode extends NodeSystemErrorShortCode,
  TMeta extends BaseErrorMeta = null,
> extends BaseError<
  NodeSystemErrorCode<TShortCode>,
  NodeSystemErrorCause<TShortCode>,
  TMeta
> {
  readonly code: NodeSystemErrorCode<TShortCode>;

  constructor({
    message,
    shortCode,
    cause,
    meta,
  }: {
    message?: string;
    shortCode: TShortCode;
    cause: NodeSystemErrorCause<TShortCode>;
    meta: TMeta;
  }) {
    super({ message: message ?? cause.message, cause, meta });
    this.name = "NodeSystemError";
    this.code = NODE_SYSTEM_ERROR_ENUM[shortCode].CODE;
  }

  static isCause<TShortCode extends NodeSystemErrorShortCode>(
    shortCode: TShortCode,
    exception: NodeJS.ErrnoException,
  ): exception is NodeSystemErrorCause<TShortCode> {
    return exception.errno === NODE_SYSTEM_ERROR_ENUM[shortCode]["ERRNO"];
  }
}
