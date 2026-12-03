import { createFileRoute, Outlet } from "@tanstack/react-router";
import { AuthorSignIn } from "@/components/site/AuthorSignIn";
import { supabase } from "@/integrations/supabase/client";
import { asLang } from "@/lib/i18n";

// Inline sign-in keeps the shared SSR layout at the same URL while the browser session is checked.
export const Route = createFileRoute("/$lang/_authenticated")({
  ssr: false,
  beforeLoad: async () => {
    const { data } = await supabase.auth.getUser();
    return { userId: data.user?.id ?? "", userEmail: data.user?.email ?? "" };
  },
  component: AuthorLayout,
});
function AuthorLayout() {
  const { userId } = Route.useRouteContext();
  return userId ? <Outlet /> : <AuthorSignIn lang={asLang(Route.useParams().lang)} />;
}
