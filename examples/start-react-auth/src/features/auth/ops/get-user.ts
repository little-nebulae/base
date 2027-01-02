import { createFailure, createSuccess } from "@little-nebulae/result";
import { createServerFn } from "@tanstack/react-start";
import { getRequestHeaders } from "@tanstack/react-start/server";

import { getSessionData } from "@/features/auth/ops/get-session-data";

export const getUser = createServerFn().handler(async () => {
  const getSessionDataResult = await getSessionData({
    headers: getRequestHeaders(),
  });

  if (!getSessionDataResult.success) {
    const getSessionDataError = getSessionDataResult.error;

    if (getSessionDataError.code === "UNAUTHENTICATED_ERROR") {
      return createFailure({
        code: getSessionDataError.code,
        message: "Unauthenticated request. Please sign in to continue.",
        meta: null,
      });
    }

    return createFailure({
      code: getSessionDataError.code,
      message: "Something went wrong. Please try again next time.",
      meta: null,
    });
  }

  const { user } = getSessionDataResult.data;
  return createSuccess({
    ...user,
    createdAt: user.createdAt.toISOString(),
    updatedAt: user.updatedAt.toISOString(),
  });
});
