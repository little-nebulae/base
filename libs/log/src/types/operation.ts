import type { Uuid } from "@little-nebulae/uuid";
import type { Tagged } from "type-fest";

export type OperationId = Tagged<Uuid<"7">, "OperationId">;
