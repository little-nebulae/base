import type { Result } from "@little-nebulae/result";
import type { Ban } from "@little-nebulae/types";
import type { ToJSONOptions } from "seroval";

import { composeErrorMessage, UnexpectedError } from "@little-nebulae/error";
import { createFailure, createSuccess } from "@little-nebulae/result";
import { toJSON } from "seroval";

import type { SerovalJsonOf } from "@/types";

interface JsonSerializeParams<T> extends ToJSONOptions {
  source: T &
    Ban<T, PromiseLike<unknown>, "Use jsonSerializeAsync for promises">;
}

export function jsonSerialize<T>({
  source,
  ...options
}: JsonSerializeParams<T>): Result<SerovalJsonOf<T>, UnexpectedError> {
  try {
    const json = toJSON(source, options);
    // oxlint-disable-next-line typescript/no-unsafe-type-assertion
    return createSuccess(json as SerovalJsonOf<T>);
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
