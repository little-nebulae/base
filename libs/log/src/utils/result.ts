import type { Except } from "type-fest";

import type { OperationDetails } from "@/types/operation";
import type { DetailedSuccess } from "@/types/result";

export function createDetailedSuccess<TData>({
  data,
  details,
}: {
  data: TData;
  details: Except<OperationDetails, "status">;
}): DetailedSuccess<TData> {
  return { success: true, data, details: { status: "succeeded", ...details } };
}
