import type { AnyBaseErrorCore } from "@little-nebulae/error";

import type { AsyncResult, Failure, Result, Success } from "@/types";

export interface StartingDetails<TInput extends unknown> {
  source: string;
  input: TInput;
}

export type AnyChildrenDetails = (
  | Result<unknown, AnyBaseErrorCore>
  | AsyncResult<unknown, AnyBaseErrorCore>
)[];

interface PerformanceDetails {
  start: number;
  end: number;
  duration: number;
}

export interface ResultDetails<
  TInput extends unknown,
  TChildren extends AnyChildrenDetails,
> extends StartingDetails<TInput> {
  children: TChildren;
  perf?: PerformanceDetails;
}

export interface DetailedSuccess<
  TInput extends unknown,
  T extends {
    data: unknown;
    children: AnyChildrenDetails;
  },
> extends Success<T["data"]> {
  details: ResultDetails<TInput, T["children"]>;
}

export interface DetailedFailure<
  TInput extends unknown,
  T extends {
    error: AnyBaseErrorCore;
    children: AnyChildrenDetails;
  },
> extends Failure<T["error"]> {
  details: ResultDetails<TInput, T["children"]>;
}

export type DetailedResult<
  TInput extends unknown,
  TSuccess extends {
    data: unknown;
    children: AnyChildrenDetails;
  },
  TFailure extends {
    error: AnyBaseErrorCore;
    children: AnyChildrenDetails;
  },
> = DetailedSuccess<TInput, TSuccess> | DetailedFailure<TInput, TFailure>;

export type AsyncDetailedResult<
  TInput extends unknown,
  TSuccess extends {
    data: unknown;
    children: AnyChildrenDetails;
  },
  TFailure extends {
    error: AnyBaseErrorCore;
    children: AnyChildrenDetails;
  },
> = Promise<DetailedResult<TInput, TSuccess, TFailure>>;
