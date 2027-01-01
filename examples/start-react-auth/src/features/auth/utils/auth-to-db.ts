import { ValidDate } from "@little-nebulae/date";

import type { SelectedSession, SelectedUser } from "@/db/tables/auth";
import type { SessionId, UserId } from "@/db/types/ids";
import type { authServer } from "@/features/auth/server";

export function authToDbUser(
  user: typeof authServer.$Infer.Session.user,
): SelectedUser {
  return {
    ...user,
    // oxlint-disable-next-line typescript/no-unsafe-type-assertion
    id: user.id as UserId,
    image: user.image ?? null,
    createdAt: new ValidDate(user.createdAt),
    updatedAt: new ValidDate(user.updatedAt),
  };
}

export function authToDbSession(
  session: typeof authServer.$Infer.Session.session,
): SelectedSession {
  const {
    id,
    userId,
    token,
    expiresAt,
    ipAddress = null,
    userAgent = null,
    createdAt,
    updatedAt,
  } = session;

  return {
    // oxlint-disable-next-line typescript/no-unsafe-type-assertion
    id: id as SessionId,
    // oxlint-disable-next-line typescript/no-unsafe-type-assertion
    userId: userId as UserId,
    token,
    expiresAt: new ValidDate(expiresAt),
    ipAddress,
    userAgent,
    createdAt: new ValidDate(createdAt),
    updatedAt: new ValidDate(updatedAt),
  };
}
