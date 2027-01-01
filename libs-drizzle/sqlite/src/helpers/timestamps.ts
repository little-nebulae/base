import type {
  $Type,
  HasDefault,
  HasRuntimeDefault,
  NotNull,
} from "drizzle-orm";
import type { SQLiteTimestampBuilder } from "drizzle-orm/sqlite-core";

import { ValidDate } from "@little-nebulae/date";
import { integer } from "drizzle-orm/sqlite-core";

export function createTimestamp(
  name: string,
): $Type<SQLiteTimestampBuilder, ValidDate> {
  const timestamp = integer(name, { mode: "timestamp_ms" }).$type<ValidDate>();
  return timestamp;
}

export const timestamps: {
  createdAt: HasRuntimeDefault<
    HasDefault<NotNull<$Type<SQLiteTimestampBuilder, ValidDate>>>
  >;
  updatedAt: HasDefault<
    HasRuntimeDefault<
      HasDefault<NotNull<$Type<SQLiteTimestampBuilder, ValidDate>>>
    >
  >;
} = {
  createdAt: createTimestamp("created_at")
    .notNull()
    .$defaultFn(() => new ValidDate()),
  updatedAt: createTimestamp("updated_at")
    .notNull()
    .$defaultFn(() => new ValidDate())
    .$onUpdateFn(() => new ValidDate()),
};
