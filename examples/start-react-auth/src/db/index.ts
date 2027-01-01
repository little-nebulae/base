import { drizzle } from "drizzle-orm/node-sqlite";

import { env } from "@/config/env";
import { relations } from "@/db/relations";

export const db = drizzle(env.SQLITE_FILE_PATH, { relations });
