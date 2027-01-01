import type { authServer } from "@/features/auth/server";

export type AuthSessionData = typeof authServer.$Infer.Session;
export type AuthSession = AuthSessionData["session"];
export type AuthUser = AuthSessionData["user"];
