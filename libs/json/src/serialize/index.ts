import type { Result } from "@little-nebulae/result";
import type { SerovalJSON, ToJSONOptions } from "seroval";

import { composeErrorMessage, UnexpectedError } from "@little-nebulae/error";
import { createFailure, createSuccess } from "@little-nebulae/result";
import { toJSON } from "seroval";

interface JsonSerializeParams<T> extends ToJSONOptions {
  source: T;
}

export function jsonSerialize<T>({
  source,
  ...options
}: JsonSerializeParams<T>): Result<SerovalJSON, UnexpectedError> {
  try {
    const json = toJSON(source, options);
    return createSuccess(json);
  } catch (error) {
    return createFailure(
      new UnexpectedError({
        message: composeErrorMessage({ operation: "serialize to JSON" }),
        cause: error,
        meta: null,
      }),
    );
  }
}
