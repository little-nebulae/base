import type { BaseErrorMeta } from "@little-nebulae/error";

import { BaseError } from "@little-nebulae/error";
import { YAMLParseError } from "yaml";

export const YAML_PARSE_ERROR_CODE = "YAML_PARSE_ERROR";
export type YamlParseErrorCode = typeof YAML_PARSE_ERROR_CODE;

export class YamlParseError<
  TMeta extends BaseErrorMeta = null,
> extends BaseError<YamlParseErrorCode, YAMLParseError, TMeta> {
  readonly code = YAML_PARSE_ERROR_CODE;

  constructor({
    message,
    cause,
    meta,
  }: {
    message?: string;
    cause: YAMLParseError;
    meta: TMeta;
  }) {
    super({ message: message ?? cause.message, cause, meta });
    this.name = "YamlParseError";
  }

  static isCause(error: Error): error is YAMLParseError {
    return error instanceof YAMLParseError;
  }
}
