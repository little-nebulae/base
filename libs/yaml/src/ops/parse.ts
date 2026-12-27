import type { Result } from "@little-nebulae/result";

import {
  composeErrorMessage,
  isError,
  UnexpectedError,
} from "@little-nebulae/error";
import { createFailure, createSuccess } from "@little-nebulae/result";
import { parse } from "yaml";

import type {
  YamlDocumentOptions,
  YamlParseOptions,
  YamlSchemaOptions,
  YamlToJavaScriptOptions,
} from "@/types";

import { YamlParseError } from "@/errors/parse";

interface YamlParseParams
  extends
    YamlParseOptions,
    YamlDocumentOptions,
    YamlSchemaOptions,
    YamlToJavaScriptOptions {
  source: string;
}

export function yamlParse({
  source,
  ...options
}: YamlParseParams): Result<unknown, YamlParseError | UnexpectedError> {
  try {
    const value = parse(source, options) as unknown;
    return createSuccess(value);
  } catch (cause) {
    if (isError(cause) && YamlParseError.isCause(cause)) {
      return createFailure(new YamlParseError({ cause, meta: null }));
    }
    return createFailure(
      new UnexpectedError({
        message: composeErrorMessage({
          operation: "parse source text as YAML",
        }),
        cause,
        meta: null,
      }),
    );
  }
}
