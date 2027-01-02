import type { AsyncResult } from "@little-nebulae/result";

import { composeErrorMessage, UnexpectedError } from "@little-nebulae/error";
import { HTTP_HEADER_ENUM } from "@little-nebulae/http";
import { createFailure, createSuccess } from "@little-nebulae/result";
import { createServerOnlyFn } from "@tanstack/react-start";
import { parseCookies } from "better-auth/cookies";

import type { SelectedSession, SelectedUser } from "@/db/tables/auth";

import { SESSION_TOKEN_COOKIE } from "@/features/auth/constants";
import { UnauthenticatedError } from "@/features/auth/errors/unauthenticated";
import { authServer } from "@/features/auth/server";
import { authToDbSessionData } from "@/features/auth/utils/auth-to-db";

export const getSessionData = createServerOnlyFn(
  async ({
    headers,
  }: {
    headers: Headers;
  }): AsyncResult<
    { session: SelectedSession; user: SelectedUser },
    UnauthenticatedError | UnexpectedError
  > => {
    try {
      const authSessionData = await authServer.api.getSession({ headers });

      if (authSessionData === null) {
        const cookieHeader = headers.get(HTTP_HEADER_ENUM.COOKIE);
        const cookieMap = parseCookies(cookieHeader ?? "");
        const sessionToken = cookieMap.get(SESSION_TOKEN_COOKIE);

        return createFailure(
          new UnauthenticatedError({
            meta: { "start_react_auth.session_token": sessionToken },
          }),
        );
      }

      const { session, user } = authToDbSessionData(authSessionData);
      return createSuccess({ session, user });
    } catch (cause) {
      return createFailure(
        new UnexpectedError({
          message: composeErrorMessage({ operation: "get session data" }),
          cause,
          meta: null,
        }),
      );
    }
  },
);
