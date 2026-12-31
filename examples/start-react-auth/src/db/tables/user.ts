import type { Uuid } from "@little-nebulae/uuid";
import type { Tagged } from "type-fest";

import { createIdColumn, timestamps } from "@little-nebulae/drizzle-sqlite";
import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

export type UserId = Tagged<Uuid<"7">, "UserId">;

export const userTable = sqliteTable("users", {
  id: createIdColumn<UserId>(),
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
