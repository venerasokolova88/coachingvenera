import { useQuery } from "@tanstack/react-query";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Plus } from "lucide-react";

import { AuthorArea } from "@/components/site/AuthorArea";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { hasLanguage } from "@/lib/blog";
import { asLang, getDict, type Lang } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/$lang/_authenticated/write/")({
  head: ({ params }) => {
    const d = getDict(params.lang);
    return { meta: [{ title: `${d.write.title} — ${d.siteName}` }, { name: "robots", content: "noindex" }] };
  },
  component: WritePage,
});

function WritePage() {
  const lang = asLang(Route.useParams().lang);
  return (
    <AuthorArea lang={lang}>
      <PostList lang={lang} />
    </AuthorArea>
  );
}

function PostList({ lang }: { lang: Lang }) {
  const w = getDict(lang).write;
  const posts = useQuery({
    queryKey: ["write", "posts"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("blog_posts")
        .select("id, slug, title_bg, title_en, body_bg, body_en, published, updated_at")
        .order("created_at", { ascending: false })
        .limit(200);
      if (error) throw error;
      return data;
    },
  });

  return (
    <>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-3xl font-normal text-foreground sm:text-4xl">{w.title}</h1>
          <p className="mt-3 max-w-xl text-muted-foreground">{w.lead}</p>
        </div>
        <Button asChild variant="hero" size="lg">
          <Link to="/$lang/write/$postId" params={{ lang, postId: "new" }}>
            <Plus aria-hidden="true" />
            {w.newPost}
          </Link>
        </Button>
      </div>

      <div className="mt-8">
        {posts.isPending ? (
          <p className="text-muted-foreground">{w.loading}</p>
        ) : posts.isError ? (
          <p role="alert" className="text-destructive">
            {w.loadError}
          </p>
        ) : posts.data.length === 0 ? (
          <p className="max-w-xl rounded-3xl border border-dashed border-border bg-card/60 p-8 text-muted-foreground">
            {w.empty}
          </p>
        ) : (
          <ul className="grid gap-3">
            {posts.data.map((post) => {
              const title =
                (lang === "bg" ? post.title_bg || post.title_en : post.title_en || post.title_bg) || w.untitled;
              const viewLang: Lang | null = hasLanguage(post, lang)
                ? lang
                : hasLanguage(post, lang === "bg" ? "en" : "bg")
                  ? lang === "bg"
                    ? "en"
                    : "bg"
                  : null;
              return (
                <li
                  key={post.id}
                  className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 rounded-2xl border border-border bg-card p-5 shadow-soft"
                >
                  <div className="min-w-0">
                    <p className="truncate text-lg text-card-foreground">{title}</p>
                    <p className="mt-2 flex flex-wrap items-center gap-2 font-mono text-[0.65rem] uppercase tracking-[0.12em]">
                      <span
                        className={cn(
                          "rounded-full px-2.5 py-1",
                          post.published ? "bg-primary text-primary-foreground" : "bg-accent-soft text-foreground",
                        )}
                      >
                        {post.published ? w.published : w.draft}
                      </span>
                      {hasLanguage(post, "bg") && <span className="text-muted-foreground">BG</span>}
                      {hasLanguage(post, "en") && <span className="text-muted-foreground">EN</span>}
                    </p>
                  </div>
                  <div className="flex shrink-0 flex-col gap-2 sm:flex-row">
                    {post.published && viewLang && (
                      <Button asChild variant="ghost" size="sm">
                        <Link to="/$lang/blog/$slug" params={{ lang: viewLang, slug: post.slug }}>
                          {w.view}
                        </Link>
                      </Button>
                    )}
                    <Button asChild variant="outline" size="sm">
                      <Link to="/$lang/write/$postId" params={{ lang, postId: post.id }}>
                        {w.edit}
                      </Link>
                    </Button>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </>
  );
}
