import { z } from "zod";

const EnvSchema = z.object({
  SQLITE_FILE_PATH: z.string().nonempty(),
});

export const env = EnvSchema.parse(process.env);
