import type { UnexpectedErrorPayload } from "@little-nebulae/error";
import type { AsyncResult } from "@little-nebulae/result";

import { createFailure, createSuccess } from "@little-nebulae/result";
import { createServerFn } from "@tanstack/react-start";
import { getRequestHeaders } from "@tanstack/react-start/server";

import type { SerializedUser } from "@/db/utils/serialize/user";
import type { UnauthenticatedErrorPayload } from "@/features/auth/errors/unauthenticated";

import { serializeUser } from "@/db/utils/serialize/user";
import { getSessionData } from "@/features/auth/ops/get-session-data";

export const getUser = createServerFn().handler(
  async (): AsyncResult<
    SerializedUser,
    UnauthenticatedErrorPayload | UnexpectedErrorPayload
  > => {
    const getSessionDataResult = await getSessionData({
      headers: getRequestHeaders(),
    });

    if (!getSessionDataResult.success) {
      return createFailure(getSessionDataResult.error.createPayload());
    }

    return createSuccess(serializeUser(getSessionDataResult.data.user));
  },
);
