import { ValidDate } from "@little-nebulae/date";

import type { SelectedUser } from "@/db/tables/auth";
import type { UserId } from "@/db/types/ids";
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
