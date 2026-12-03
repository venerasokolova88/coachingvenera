import { createFileRoute, Link, redirect } from "@tanstack/react-router";
import { LovableMark } from "@lovable.dev/cloud-auth-js/react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { lovable } from "@/integrations/lovable/index";
import { supabase } from "@/integrations/supabase/client";
import { asLang, getDict } from "@/lib/i18n";

export const Route = createFileRoute("/$lang/auth")({
  ssr: false,
  head: ({ params }) => {
    const d = getDict(params.lang);
    return { meta: [{ title: `${d.authPage.title} — ${d.siteName}` }, { name: "robots", content: "noindex" }] };
  },
  beforeLoad: async ({ params }) => {
    const { data } = await supabase.auth.getUser();
    if (data.user) throw redirect({ to: "/$lang/write", params: { lang: params.lang } });
  },
  component: AuthPage,
});

function GoogleLogo() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" className="!size-[18px]">
      <path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z" />
      <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z" />
      <path fill="#FBBC05" d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z" />
      <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z" />
    </svg>
  );
}

function AuthPage() {
  const lang = asLang(Route.useParams().lang);
  const a = getDict(lang).authPage;
  const navigate = Route.useNavigate();
  const [failed, setFailed] = useState(false);
  const [busy, setBusy] = useState(false);

  async function signIn(provider: "google" | "lovable") {
    setFailed(false);
    setBusy(true);
    const result = await lovable.auth.signInWithOAuth(provider, {
      redirect_uri: `${window.location.origin}/${lang}/auth`,
    });
    if (result.error) {
      setFailed(true);
      setBusy(false);
      return;
    }
    if (result.redirected) return;
    await navigate({ to: "/$lang/write", params: { lang } });
  }

  const providerClass = "h-11 w-full justify-center gap-2.5 rounded-full px-3 text-sm font-medium shadow-none";

  return (
    <section className="relative overflow-hidden bg-hero">
      <div className="grid-lines pointer-events-none absolute inset-0" />
      <div className="container-site relative py-16 md:py-24">
        <div className="mx-auto max-w-md rounded-3xl border border-border bg-card p-7 shadow-soft sm:p-9">
          <h1 className="text-3xl font-normal leading-tight text-card-foreground">{a.title}</h1>
          <p className="mt-4 leading-relaxed text-muted-foreground">{a.lead}</p>
          <div className="mt-8 grid gap-3">
            <Button
              type="button"
              variant="outline"
              disabled={busy}
              onClick={() => signIn("google")}
              className={`${providerClass} border-google-border bg-google-surface text-google-text hover:bg-google-surface hover:text-google-text`}
            >
              <GoogleLogo />
              {a.google}
            </Button>
            <Button
              type="button"
              variant="outline"
              disabled={busy}
              onClick={() => signIn("lovable")}
              className={providerClass}
            >
              <LovableMark className="!size-[18px]" />
              {a.lovable}
            </Button>
          </div>
          {failed && (
            <p role="alert" className="mt-5 text-sm text-destructive">
              {a.error}
            </p>
          )}
          <Link
            to="/$lang/blog"
            params={{ lang }}
            className="mt-8 inline-block text-sm text-primary underline-offset-4 hover:underline"
          >
            {a.back}
          </Link>
        </div>
      </div>
    </section>
  );
}
