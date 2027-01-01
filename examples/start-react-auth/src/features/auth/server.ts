import { betterAuth } from "better-auth/minimal";

import { env } from "@/config/env";

export const authServer = betterAuth({
  baseURL: env.BETTER_AUTH_URL,
  secrets: [{ version: 1, value: env.BETTER_AUTH_SECRET_VERSION_1 }],
});
