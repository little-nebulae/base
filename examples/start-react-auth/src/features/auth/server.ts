import { drizzleAdapter } from "@better-auth/drizzle-adapter";
import { betterAuth } from "better-auth/minimal";

import { APP_NAME } from "@/config/constants";
import { env } from "@/config/env";
import { db } from "@/db";
import {
  accountTable,
  sessionTable,
  userTable,
  verificationTable,
} from "@/db/tables/auth";

export const authServer = betterAuth({
  appName: APP_NAME,
  baseURL: env.BETTER_AUTH_URL,
  secrets: [{ version: 1, value: env.BETTER_AUTH_SECRET_VERSION_1 }],
  database: drizzleAdapter(db, {
    provider: "sqlite",
    schema: {
      user: userTable,
      session: sessionTable,
      account: accountTable,
      verification: verificationTable,
    },
    transaction: true,
  }),
  advanced: {
    database: {
      generateId: false,
      joins: true,
    },
  },
});
