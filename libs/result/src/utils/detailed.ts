import type { AnyBaseErrorCore } from "@little-nebulae/error";

import type {
  DetailedFailure,
  DetailedSuccess,
  ResultDetails,
} from "@/types/detailed";

export function createDetailedSuccess<TData>({
  data,
  details,
}: {
  data: TData;
  details: ResultDetails;
}): DetailedSuccess<TData> {
  return { success: true, data, details };
}
export function createDetailedFailure<TError extends AnyBaseErrorCore>({
  error,
  details,
}: {
  error: TError;
  details: ResultDetails;
}): DetailedFailure<TError> {
  return { success: false, error, details };
}
