import type { Uuid } from "@little-nebulae/uuid";
import type { SerovalJSON } from "seroval";
import type { JsonValue, Tagged } from "type-fest";

export type OperationId = Tagged<Uuid<"7">, "OperationId">;

export type AnyOperationStatus = "succeeded" | "failed";

export type OperationDetails<
  TStatus extends AnyOperationStatus = AnyOperationStatus,
> = {
  id: OperationId;
  name: string;
  source: string;
  status: TStatus;
  input: JsonValue | SerovalJSON;
  output: JsonValue | SerovalJSON;
  perf: {
    start: number;
    end: number;
    duration: number;
  };
  children: OperationDetails[];
};
