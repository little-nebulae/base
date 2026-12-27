import type { DetailedResult, ResultDetails } from "@little-nebulae/result";

import {
  composeErrorMessage,
  isError,
  UnexpectedError,
} from "@little-nebulae/error";
import {
  createDetailedFailure,
  createDetailedSuccess,
} from "@little-nebulae/result";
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
}: YamlParseParams): DetailedResult<
  [YamlParseParams],
  { data: unknown; children: [] },
  { error: YamlParseError | UnexpectedError; children: [] }
> {
  const details = {
    source: "libs/yaml/src/ops/parse.ts",
    input: [{ source, ...options }],
    children: [],
  } satisfies ResultDetails<[YamlParseParams], []>;

  try {
    const data = parse(source, options) as unknown;
    return createDetailedSuccess({ details, data });
  } catch (cause) {
    if (isError(cause) && YamlParseError.isCause(cause)) {
      return createDetailedFailure({
        details,
        error: new YamlParseError({ cause, meta: null }),
      });
    }
    return createDetailedFailure({
      details,
      error: new UnexpectedError({
        message: composeErrorMessage({
          operation: "parse source text as YAML",
        }),
        cause,
        meta: null,
      }),
    });
  }
}
