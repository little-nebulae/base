import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";

import { getUser } from "@/features/auth/ops/get-user";

export const Route = createFileRoute("/_authenticated")({
  beforeLoad: async ({ location }) => {
    const getUserResult = await getUser();

    if (getUserResult.success) {
      return getUserResult;
    }

    if (getUserResult.error.code === "UNAUTHENTICATED_ERROR") {
      throw redirect({
        to: "/sign-in",
        search: { redirect: location.pathname },
      });
    }
    return getUserResult;
  },
  component: AuthenticatedLayout,
});

function AuthenticatedLayout() {
  return <Outlet />;
}
