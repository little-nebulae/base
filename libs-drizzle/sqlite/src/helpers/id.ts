import type { UuidVersion } from "@little-nebulae/uuid";
import type {
  $Type,
  HasDefault,
  HasRuntimeDefault,
  IsPrimaryKey,
  NotNull,
} from "drizzle-orm";
import type { SQLiteTextBuilder } from "drizzle-orm/sqlite-core";
import type { ExtractStrict } from "type-fest";

import { generateUuidV4, generateUuidV7 } from "@little-nebulae/uuid";
import { text } from "drizzle-orm/sqlite-core";

export type TypedIdColumn<T extends string = string> = $Type<
  HasRuntimeDefault<
    HasDefault<NotNull<SQLiteTextBuilder<[string, ...string[]]>>>
  >,
  T
>;

export function createIdColumn<T extends string = string>({
  name,
  isPrimaryKey,
  uuidVersion,
}?: {
  name?: string;
  isPrimaryKey?: true;
  uuidVersion?: ExtractStrict<UuidVersion, "4" | "7">;
}): IsPrimaryKey<TypedIdColumn<T>>;
export function createIdColumn<T extends string = string>({
  name,
  isPrimaryKey,
  uuidVersion,
}: {
  name?: string;
  isPrimaryKey: false;
  uuidVersion?: ExtractStrict<UuidVersion, "4" | "7">;
}): TypedIdColumn<T>;
export function createIdColumn<T extends string = string>({
  name = "id",
  isPrimaryKey = true,
  uuidVersion = "7",
}: {
  name?: string;
  isPrimaryKey?: boolean;
  uuidVersion?: ExtractStrict<UuidVersion, "4" | "7">;
} = {}) {
  const id = text(name)
    .notNull()
    .$defaultFn(() =>
      uuidVersion === "7" ? generateUuidV7() : generateUuidV4(),
    )
    .$type<T>();
  return isPrimaryKey ? id.primaryKey() : id.unique();
}
