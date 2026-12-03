import { useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";

import { BlogError, BlogNotFound } from "@/components/site/BlogStates";
import { CtaBand } from "@/components/site/Section";
import { ShareButton } from "@/components/site/ShareButton";
import { formatPostDate, parseBody, postHead, postUrl } from "@/lib/blog";
import { postQuery } from "@/lib/blog.queries";
import { asLang, getDict } from "@/lib/i18n";

export const Route = createFileRoute("/$lang/blog/$slug")({
  loader: async ({ context, params }) => {
    const post = await context.queryClient.ensureQueryData(postQuery(asLang(params.lang), params.slug));
    if (!post) throw notFound();
    return post;
  },
  head: ({ params, loaderData }) => postHead(params.lang, loaderData),
  component: PostPage,
  errorComponent: BlogError,
  notFoundComponent: BlogNotFound,
});

function PostPage() {
  const params = Route.useParams();
  const lang = asLang(params.lang);
  const b = getDict(lang).blog;
  const { data: post } = useSuspenseQuery(postQuery(lang, params.slug));
  if (!post) return <BlogNotFound />;

  return (
    <>
      <article className="container-site py-10 md:py-16">
        <div className="mx-auto max-w-2xl">
          <Link
            to="/$lang/blog"
            params={{ lang }}
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            {b.back}
          </Link>
          <p className="mt-8 font-mono text-xs uppercase tracking-[0.14em] text-accent">
            {formatPostDate(post.publishedAt, lang)}
          </p>
          <h1 className="mt-4 text-3xl font-normal leading-[1.12] text-foreground sm:text-4xl md:text-5xl">{post.title}</h1>
          {post.excerpt && (
            <p className="mt-6 border-l-2 border-accent pl-4 text-lg leading-relaxed text-muted-foreground">
              {post.excerpt}
            </p>
          )}
          <div className="mt-10 space-y-6 text-lg leading-relaxed text-foreground">
            {parseBody(post.body).map((block, i) =>
              block.kind === "heading" ? (
                <h2 key={i} className="pt-4 text-2xl font-normal leading-snug text-foreground">
                  {block.text}
                </h2>
              ) : (
                <p key={i} className="whitespace-pre-line">
                  {block.text}
                </p>
              ),
            )}
          </div>
          <div className="mt-12 border-t border-border pt-6">
            <ShareButton lang={lang} url={postUrl(lang, post.slug)} title={post.title} />
          </div>
        </div>
      </article>
      <CtaBand lang={lang} />
    </>
  );
}
