import type { AnyBaseErrorCore } from "@little-nebulae/error";

import type { AsyncResult, Failure, Result, Success } from "@/types";

export interface StartingDetails {
  source: string;
  input: unknown;
}

export interface ResultDetails extends StartingDetails {
  perf?: {
    start: number;
    end: number;
    duration: number;
  };
  children: (
    | Result<unknown, AnyBaseErrorCore>
    | AsyncResult<unknown, AnyBaseErrorCore>
  )[];
}

export interface DetailedSuccess<TData> extends Success<TData> {
  details: ResultDetails;
}

export interface DetailedFailure<
  TError extends AnyBaseErrorCore,
> extends Failure<TError> {
  details: ResultDetails;
}

export type DetailedResult<TData, TError extends AnyBaseErrorCore> =
  | DetailedSuccess<TData>
  | DetailedFailure<TError>;

export type AsyncDetailedResult<
  TData,
  TError extends AnyBaseErrorCore,
> = Promise<DetailedResult<TData, TError>>;
