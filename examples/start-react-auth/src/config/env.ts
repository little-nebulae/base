import { z } from "zod";

const EnvSchema = z.object({
  SQLITE_FILE_PATH: z.string().nonempty(),
  BETTER_AUTH_URL: z.url(),
  BETTER_AUTH_SECRET_VERSION_1: z.base64().min(32),
});

export const env = EnvSchema.parse(process.env);
