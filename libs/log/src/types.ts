import type { Uuid } from "@little-nebulae/uuid";
import type { Tagged } from "type-fest";

export type LogId = Tagged<Uuid<"7">, "LogId">;
