import {
  createTimestamp,
  id,
  timestamps,
} from "@little-nebulae/drizzle-sqlite";
import { index, integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

import type { SessionId, UserId } from "@/db/types/ids";

export const userTable = sqliteTable("users", {
  id: id.$type<UserId>(),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  emailVerified: integer("email_verified", { mode: "boolean" }).notNull(),
  image: text("image"),
  ...timestamps,
});
export type InsertedUser = typeof userTable.$inferInsert;
export type SelectedUser = typeof userTable.$inferSelect;

export const userId = text("user_id")
  .notNull()
  .$type<UserId>()
  .references(() => userTable.id, { onDelete: "cascade" });

export const sessionTable = sqliteTable(
  "sessions",
  {
    id: id.$type<SessionId>(),
    userId,
    token: text("token").notNull().unique(),
    expiresAt: createTimestamp("expires_at").notNull(),
    ipAddress: text("ip_address"),
    userAgent: text("user_agent"),
    ...timestamps,
  },
  (table) => [index("sessions_user_id_idx").on(table.userId)],
);
export type InsertedSession = typeof sessionTable.$inferInsert;
export type SelectedSession = typeof sessionTable.$inferSelect;

export const accountTable = sqliteTable(
  "accounts",
  {
    id,
    userId,
    accountId: text("account_id").notNull(),
    providerId: text("provider_id").notNull(),
    accessToken: text("access_token"),
    refreshToken: text("refresh_token"),
    accessTokenExpiresAt: createTimestamp("access_token_expires_at"),
    refreshTokenExpiresAt: createTimestamp("refresh_token_expires_at"),
    scope: text("scope"),
    idToken: text("id_token"),
    password: text("password"),
    ...timestamps,
  },
  (table) => [index("accounts_user_id_idx").on(table.userId)],
);
export type InsertedAccount = typeof accountTable.$inferInsert;
export type SelectedAccount = typeof accountTable.$inferSelect;

export const verificationTable = sqliteTable(
  "verifications",
  {
    id,
    identifier: text("identifier").notNull(),
    value: text("value").notNull(),
    expiresAt: createTimestamp("expires_at").notNull(),
    ...timestamps,
  },
  (table) => [index("verifications_identifier_idx").on(table.identifier)],
);
export type InsertedVerification = typeof verificationTable.$inferInsert;
export type SelectedVerification = typeof verificationTable.$inferSelect;
