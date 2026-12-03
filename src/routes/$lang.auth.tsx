import { createFileRoute } from "@tanstack/react-router";
import { AuthorSignIn } from "@/components/site/AuthorSignIn";
import { asLang, getDict } from "@/lib/i18n";

export const Route = createFileRoute("/$lang/auth")({
  ssr: false,
  head: ({ params }) => {
    const d = getDict(params.lang);
    return { meta: [{ title: `${d.authPage.title} — ${d.siteName}` }, { name: "description", content: d.authPage.lead }, { property: "og:title", content: d.authPage.title }, { property: "og:description", content: d.authPage.lead }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }, { name: "robots", content: "noindex" }] };
  },
  component: AuthPage,
});
function AuthPage() {
  return <AuthorSignIn lang={asLang(Route.useParams().lang)} />;
}
