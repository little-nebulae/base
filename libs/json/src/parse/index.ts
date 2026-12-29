import type { Result } from "@little-nebulae/result";

import { composeErrorMessage, UnexpectedError } from "@little-nebulae/error";
import { createFailure, createSuccess } from "@little-nebulae/result";

import { JsonParseError } from "@/parse/error";

export function jsonParse(
  text: string,
): Result<unknown, JsonParseError | UnexpectedError> {
  try {
    const value = JSON.parse(text) as unknown;
    return createSuccess(value);
  } catch (cause) {
    if (cause instanceof SyntaxError) {
      return createFailure(new JsonParseError({ cause, meta: null }));
    }
    return createFailure(
      new UnexpectedError({
        message: composeErrorMessage({ operation: "parse JSON text" }),
        cause,
        meta: null,
      }),
    );
  }
}
