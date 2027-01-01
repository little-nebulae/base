import type { HasDefault, HasRuntimeDefault, IsPrimaryKey } from "drizzle-orm";
import type { SQLiteTextBuilder } from "drizzle-orm/sqlite-core";

import { generateUuidV7 } from "@little-nebulae/uuid";
import { text } from "drizzle-orm/sqlite-core";

export const id: HasRuntimeDefault<
  HasDefault<IsPrimaryKey<SQLiteTextBuilder<[string, ...string[]]>>>
> = text("id").primaryKey().$defaultFn(generateUuidV7);
