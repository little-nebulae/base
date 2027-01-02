import type { JsonValue } from "type-fest";

import type { SelectedUser } from "@/db/tables/auth";

export function serializeUser(user: SelectedUser) {
  return {
    ...user,
    createdAt: user.createdAt.toISOString(),
    updatedAt: user.updatedAt.toISOString(),
  } satisfies JsonValue;
}

export type SerializedUser = ReturnType<typeof serializeUser>;
