import { UnexpectedError } from "@little-nebulae/error";
import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";

import { getUser } from "@/features/auth/ops/get-user";

export const Route = createFileRoute("/_authenticated")({
  beforeLoad: async ({ location }) => {
    const getUserResult = await getUser();

    if (getUserResult.success) {
      return { user: getUserResult.data };
    }

    const getUserError = getUserResult.error;
    if (getUserError.code === "UNAUTHENTICATED_ERROR") {
      throw redirect({
        to: "/sign-in",
        search: { redirect: location.pathname },
      });
    }
    throw new UnexpectedError({
      message: getUserError.message,
      cause: getUserError,
      meta: getUserError.meta,
    });
  },
  component: AuthenticatedLayout,
});

function AuthenticatedLayout() {
  return <Outlet />;
}
