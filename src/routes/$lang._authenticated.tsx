import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";

import { supabase } from "@/integrations/supabase/client";

// Signed-in pages. The session lives in the browser, so this subtree renders on the client only.
export const Route = createFileRoute("/$lang/_authenticated")({
  ssr: false,
  beforeLoad: async ({ params }) => {
    const { data } = await supabase.auth.getUser();
    if (!data.user) throw redirect({ to: "/$lang/auth", params: { lang: params.lang } });
    return { userId: data.user.id, userEmail: data.user.email ?? "" };
  },
  component: () => <Outlet />,
});
