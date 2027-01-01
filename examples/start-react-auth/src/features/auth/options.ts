import type { BetterAuthOptions } from "better-auth";

import { drizzleAdapter } from "@better-auth/drizzle-adapter";
import { haveIBeenPwned } from "better-auth/plugins";
import { tanstackStartCookies } from "better-auth/tanstack-start";

import { APP_NAME } from "@/config/constants";
import { env } from "@/config/env";
import { db } from "@/db";
import {
  accountTable,
  sessionTable,
  userTable,
  verificationTable,
} from "@/db/tables/auth";
import {
  COOKIE_PREFIX,
  SESSION_DATA_COOKIE_SUFFIX,
  SESSION_TOKEN_COOKIE_SUFFIX,
} from "@/features/auth/constants";

export const authOptions = {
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
      validateSchema: env.NODE_ENV === "development",
    },
    cookiePrefix: COOKIE_PREFIX,
    cookies: {
      session_token: {
        name: SESSION_TOKEN_COOKIE_SUFFIX,
      },
      session_data: {
        name: SESSION_DATA_COOKIE_SUFFIX,
      },
    },
  },
  // Make sure to keep the tanstackStartCookies plugin at the end of the array.
  plugins: [haveIBeenPwned(), tanstackStartCookies()],
} satisfies BetterAuthOptions;
