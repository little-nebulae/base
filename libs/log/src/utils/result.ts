import type { AnyBaseErrorCore } from "@little-nebulae/error";
import type { Except } from "type-fest";

import type { OperationDetails } from "@/types/operation";
import type { DetailedFailure, DetailedSuccess } from "@/types/result";

export function createDetailedSuccess<TData>({
  data,
  details,
}: {
  data: TData;
  details: Except<OperationDetails, "status">;
}): DetailedSuccess<TData> {
  return { success: true, data, details: { status: "succeeded", ...details } };
}

export function createDetailedFailure<TError extends AnyBaseErrorCore>({
  error,
  details,
}: {
  error: TError;
  details: Except<OperationDetails, "status">;
}): DetailedFailure<TError> {
  return { success: false, error, details: { status: "failed", ...details } };
}
