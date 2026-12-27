import type { AnyBaseErrorCore } from "@little-nebulae/error";

import type {
  AnyChildrenDetails,
  DetailedFailure,
  DetailedSuccess,
  ResultDetails,
} from "@/types/detailed";

export function createDetailedSuccess<
  TInput extends unknown,
  T extends {
    data: unknown;
    children: AnyChildrenDetails;
  },
>({
  data,
  details,
}: {
  data: T["data"];
  details: ResultDetails<TInput, T["children"]>;
}): DetailedSuccess<TInput, T> {
  return { success: true, data, details };
}
export function createDetailedFailure<
  TInput extends unknown,
  T extends {
    error: AnyBaseErrorCore;
    children: AnyChildrenDetails;
  },
>({
  error,
  details,
}: {
  error: T["error"];
  details: ResultDetails<TInput, T["children"]>;
}): DetailedFailure<TInput, T> {
  return { success: false, error, details };
}
