import { z } from "zod";

const EnvSchema = z.object({
  SQLITE_FILE_PATH: z.string().nonempty(),
  BETTER_AUTH_URL: z.url(),
});

export const env = EnvSchema.parse(process.env);
