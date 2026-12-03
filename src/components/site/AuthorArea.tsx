import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useNavigate, useRouteContext } from "@tanstack/react-router";
import { LogOut } from "lucide-react";
import type { ReactNode } from "react";

import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { getDict, type Lang } from "@/lib/i18n";

/** Shows the writing pages only to the site author; the database enforces the same rule on every save. */
export function AuthorArea({ lang, children }: { lang: Lang; children: ReactNode }) {
  const w = getDict(lang).write;
  const { userId, userEmail } = useRouteContext({ from: "/$lang/_authenticated" });
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const role = useQuery({
    queryKey: ["write", "is-author", userId],
    queryFn: async () => {
      const { data, error } = await supabase.rpc("has_role", { _user_id: userId, _role: "admin" });
      if (error) throw error;
      return data === true;
    },
  });

  async function signOut() {
    await queryClient.cancelQueries();
    queryClient.clear();
    await supabase.auth.signOut();
    await navigate({ to: "/$lang/auth", params: { lang }, replace: true });
  }

  return (
    <section className="container-site py-10 md:py-14">
      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 border-b border-border pb-5">
        <p className="min-w-0 truncate text-sm text-muted-foreground">
          {w.signedInAs} <span className="text-foreground">{userEmail}</span>
        </p>
        <Button variant="outline" size="sm" onClick={signOut} className="shrink-0">
          <LogOut aria-hidden="true" />
          {w.signOut}
        </Button>
      </div>
      <div className="mt-8">
        {role.isPending ? (
          <p className="text-muted-foreground">{w.loading}</p>
        ) : role.isError ? (
          <p role="alert" className="text-destructive">
            {w.loadError}
          </p>
        ) : role.data ? (
          children
        ) : (
          <div className="max-w-xl rounded-3xl border border-border bg-card p-7 shadow-soft">
            <h1 className="text-2xl font-normal text-card-foreground">{w.notAuthorTitle}</h1>
            <p className="mt-3 leading-relaxed text-muted-foreground">{w.notAuthorText}</p>
          </div>
        )}
      </div>
    </section>
  );
}
