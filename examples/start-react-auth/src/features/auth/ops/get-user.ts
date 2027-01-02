import { createFailure, createSuccess } from "@little-nebulae/result";
import { createServerFn } from "@tanstack/react-start";
import { getRequestHeaders } from "@tanstack/react-start/server";

import { getSessionData } from "@/features/auth/ops/get-session-data";

export const getUser = createServerFn().handler(async () => {
  const getSessionDataResult = await getSessionData({
    headers: getRequestHeaders(),
  });

  if (!getSessionDataResult.success) {
    return createFailure(getSessionDataResult.error.getPayload());
  }

  const { user } = getSessionDataResult.data;
  return createSuccess({
    ...user,
    createdAt: user.createdAt.toISOString(),
    updatedAt: user.updatedAt.toISOString(),
  });
});
