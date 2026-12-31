import type { ValidDate } from "@little-nebulae/date";

import { createIdColumn, timestamps } from "@little-nebulae/drizzle-sqlite";
import { index, integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

import { userId } from "@/db/tables/user";

export const accountTable = sqliteTable(
  "accounts",
  {
    id: createIdColumn(),
    userId,
    accountId: text("account_id").notNull(),
    providerId: text("provider_id").notNull(),
    accessToken: text("access_token"),
    refreshToken: text("refresh_token"),
    accessTokenExpiresAt: integer("access_token_expires_at", {
      mode: "timestamp_ms",
    }).$type<ValidDate>(),
    refreshTokenExpiresAt: integer("refresh_token_expires_at", {
      mode: "timestamp_ms",
    }).$type<ValidDate>(),
    scope: text("scope"),
    idToken: text("id_token"),
    password: text("password"),
    ...timestamps,
  },
  (table) => [index("account_userId_index").on(table.userId)],
);

export type InsertedAccount = typeof accountTable.$inferInsert;
export type SelectedAccount = typeof accountTable.$inferSelect;
