import { useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

import { BlogError, BlogNotFound } from "@/components/site/BlogStates";
import { formatPostDate } from "@/lib/blog";
import { postsQuery } from "@/lib/blog.queries";
import { asLang, getDict, pageHead } from "@/lib/i18n";

export const Route = createFileRoute("/$lang/blog/")({
  head: ({ params }) => pageHead(params.lang, "blog"),
  loader: ({ context, params }) => context.queryClient.ensureQueryData(postsQuery(asLang(params.lang))),
  component: BlogPage,
  errorComponent: BlogError,
  notFoundComponent: BlogNotFound,
});

function BlogPage() {
  const lang = asLang(Route.useParams().lang);
  const b = getDict(lang).blog;
  const { data: posts } = useSuspenseQuery(postsQuery(lang));

  return (
    <>
      <section className="relative overflow-hidden bg-hero">
        <div className="grid-lines pointer-events-none absolute inset-0" />
        <div className="container-site relative py-12 md:py-20">
          <p className="eyebrow text-primary">{b.eyebrow}</p>
          <h1 className="mt-5 text-3xl font-normal leading-tight text-foreground sm:text-4xl md:text-5xl">{b.title}</h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">{b.lead}</p>
        </div>
      </section>
      <section className="container-site py-12 md:py-20">
        {posts.length === 0 ? (
          <p className="max-w-xl rounded-3xl border border-dashed border-border bg-card/60 p-8 text-lg text-muted-foreground">
            {b.empty}
          </p>
        ) : (
          <ul className="grid max-w-3xl gap-5">
            {posts.map((post) => (
              <li key={post.slug}>
                <Link
                  to="/$lang/blog/$slug"
                  params={{ lang, slug: post.slug }}
                  className="group block rounded-3xl border border-border bg-card p-6 shadow-soft transition-all hover:-translate-y-1 hover:border-primary/40 sm:p-8"
                >
                  <p className="font-mono text-xs uppercase tracking-[0.14em] text-accent">
                    {formatPostDate(post.publishedAt, lang)}
                  </p>
                  <h2 className="mt-3 text-2xl font-normal leading-snug text-card-foreground">{post.title}</h2>
                  {post.excerpt && <p className="mt-3 leading-relaxed text-muted-foreground">{post.excerpt}</p>}
                  <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-primary">
                    {b.readMore}
                    <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  );
}
