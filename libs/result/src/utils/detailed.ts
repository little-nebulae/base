import type {
  AnyChildrenDetails,
  AnyInputDetails,
  DetailedSuccess,
  ResultDetails,
} from "@/types/detailed";

export function createDetailedSuccess<
  TInput extends AnyInputDetails,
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
