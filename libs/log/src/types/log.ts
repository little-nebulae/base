import type { DateTimeString } from "@little-nebulae/date";
import type { Uuid } from "@little-nebulae/uuid";
import type { Tagged, ValueOf } from "type-fest";

import type { LOG_LEVEL_ENUM } from "@/constants";

export type LogId = Tagged<Uuid<"7">, "LogId">;

export type LogLevel = ValueOf<typeof LOG_LEVEL_ENUM>;

export interface LogContext {
  who: string;
  didWhat: string;
  inWhere?: string;
  atWhen: DateTimeString;
}
