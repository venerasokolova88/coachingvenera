import { createFileRoute, notFound, Outlet } from "@tanstack/react-router";

import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";
import { asLang, isLang } from "@/lib/i18n";

export const Route = createFileRoute("/$lang")({
  beforeLoad: ({ params }) => {
    if (!isLang(params.lang)) throw notFound();
  },
  head: ({ params }) => ({
    links: [
      { rel: "alternate", hrefLang: "bg", href: "/bg" },
      { rel: "alternate", hrefLang: "en", href: "/en" },
    ],
    meta: [{ name: "content-language", content: asLang(params.lang) }],
  }),
  component: LangLayout,
});

function LangLayout() {
  const lang = asLang(Route.useParams().lang);
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader lang={lang} />
      <main className="flex-1">
        <Outlet />
      </main>
      <SiteFooter lang={lang} />
    </div>
  );
}
