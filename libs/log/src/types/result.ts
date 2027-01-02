import type { AnyBaseErrorCore } from "@little-nebulae/error";
import type { Failure, Success } from "@little-nebulae/result";

import type { OperationDetails } from "@/types/operation";

export interface DetailedSuccess<TData> extends Success<TData> {
  details: OperationDetails<"succeeded">;
}

export interface DetailedFailure<
  TError extends AnyBaseErrorCore,
> extends Failure<TError> {
  details: OperationDetails<"failed">;
}

export type DetailedResult<TData, TError extends AnyBaseErrorCore> =
  | DetailedSuccess<TData>
  | DetailedFailure<TError>;

export type AsyncDetailedResult<
  TData,
  TError extends AnyBaseErrorCore,
> = Promise<DetailedResult<TData, TError>>;
