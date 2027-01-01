import { defineConfig } from "drizzle-kit";
import { z } from "zod";

process.loadEnvFile(".env.local");

const { SQLITE_FILE_PATH } = z
  .object({
    SQLITE_FILE_PATH: z.string().nonempty(),
  })
  .parse(process.env);

export default defineConfig({
  out: "./drizzle",
  schema: "./src/db/tables",
  dialect: "sqlite",
  dbCredentials: {
    url: SQLITE_FILE_PATH,
  },
});
