import type {
  $Type,
  HasDefault,
  HasRuntimeDefault,
  NotNull,
} from "drizzle-orm";
import type { SQLiteTimestampBuilder } from "drizzle-orm/sqlite-core";

import { ValidDate } from "@little-nebulae/date";
import { integer } from "drizzle-orm/sqlite-core";

export const timestamps: {
  createdAt: HasRuntimeDefault<
    HasDefault<$Type<NotNull<SQLiteTimestampBuilder>, ValidDate>>
  >;
  updatedAt: HasDefault<
    HasRuntimeDefault<
      HasDefault<$Type<NotNull<SQLiteTimestampBuilder>, ValidDate>>
    >
  >;
} = {
  createdAt: integer("created_at", { mode: "timestamp_ms" })
    .notNull()
    .$type<ValidDate>()
    .$defaultFn(() => new ValidDate()),
  updatedAt: integer("updated_at", { mode: "timestamp_ms" })
    .notNull()
    .$type<ValidDate>()
    .$defaultFn(() => new ValidDate())
    .$onUpdateFn(() => new ValidDate()),
};
