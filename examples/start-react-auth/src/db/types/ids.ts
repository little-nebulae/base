import type { Uuid } from "@little-nebulae/uuid";
import type { Tagged } from "type-fest";

export type UserId = Tagged<Uuid<"7">, "UserId">;

export type SessionId = Tagged<Uuid<"7">, "SessionId">;
