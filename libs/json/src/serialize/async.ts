import type { AsyncResult } from "@little-nebulae/result";
import type { ToJSONAsyncOptions } from "seroval";

import { composeErrorMessage, UnexpectedError } from "@little-nebulae/error";
import { createFailure, createSuccess } from "@little-nebulae/result";
import { toJSONAsync } from "seroval";

import type { SerovalJsonOf } from "@/types";

interface JsonSerializeAsyncParams<T> extends ToJSONAsyncOptions {
  source: T;
}

export async function jsonSerializeAsync<T>({
  source,
  ...options
}: JsonSerializeAsyncParams<T>): AsyncResult<
  SerovalJsonOf<T>,
  UnexpectedError
> {
  try {
    const json = await toJSONAsync(source, options);
    // oxlint-disable-next-line typescript/no-unsafe-type-assertion
    return createSuccess(json as SerovalJsonOf<T>);
  } catch (error) {
    return createFailure(
      new UnexpectedError({
        message: composeErrorMessage({
          operation: "serialize to JSON asynchronously",
        }),
        cause: error,
        meta: null,
      }),
    );
  }
}
