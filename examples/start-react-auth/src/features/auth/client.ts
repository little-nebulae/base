import { createAuthClient } from "better-auth/react";

import { authOptions } from "@/features/auth/options";

export const authClient = createAuthClient({ $InferAuth: authOptions });
