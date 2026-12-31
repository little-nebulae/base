import type { ValidDate } from "@little-nebulae/date";

import { createIdColumn, timestamps } from "@little-nebulae/drizzle-sqlite";
import { index, integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

import { userId } from "@/db/tables/user";

export const sessionTable = sqliteTable(
  "sessions",
  {
    id: createIdColumn(),
    userId,
    token: text("token").notNull().unique(),
    expiresAt: integer("expires_at", { mode: "timestamp_ms" })
      .notNull()
      .$type<ValidDate>(),
    ipAddress: text("ip_address"),
    userAgent: text("user_agent"),
    ...timestamps,
  },
  (table) => [index("session_userId_index").on(table.userId)],
);

export type InsertedSession = typeof sessionTable.$inferInsert;
export type SelectedSession = typeof sessionTable.$inferSelect;
