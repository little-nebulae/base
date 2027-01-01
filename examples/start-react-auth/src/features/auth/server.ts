import { betterAuth } from "better-auth/minimal";

import { authOptions } from "@/features/auth/options";

export const authServer = betterAuth(authOptions);
