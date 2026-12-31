import type { ValidDate } from "@little-nebulae/date";

import { createIdColumn, timestamps } from "@little-nebulae/drizzle-sqlite";
import { index, integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const verificationTable = sqliteTable(
  "verifications",
  {
    id: createIdColumn(),
    identifier: text("identifier").notNull(),
    value: text("value").notNull(),
    expiresAt: integer("expires_at", { mode: "timestamp_ms" })
      .notNull()
      .$type<ValidDate>(),
    ...timestamps,
  },
  (table) => [index("verification_identifier_index").on(table.identifier)],
);

export type InsertedVerification = typeof verificationTable.$inferInsert;
export type SelectedVerification = typeof verificationTable.$inferSelect;
