import { asLang, getDict, SITE_ORIGIN, type Lang } from "./i18n";

/** The text of a post in both languages, as stored. */
export type PostTexts = {
  title_bg: string;
  title_en: string;
  excerpt_bg: string;
  excerpt_en: string;
  body_bg: string;
  body_en: string;
};

/** A published post as a visitor reads it in one language. */
export type PublicPost = {
  slug: string;
  title: string;
  excerpt: string;
  body: string;
  publishedAt: string | null;
};

export type PublicPostSummary = Omit<PublicPost, "body">;

/** A post shows in a language only when it has both a title and text in that language. */
export function hasLanguage(post: Pick<PostTexts, "title_bg" | "title_en" | "body_bg" | "body_en">, lang: Lang) {
  const title = lang === "bg" ? post.title_bg : post.title_en;
  const body = lang === "bg" ? post.body_bg : post.body_en;
  return title.trim() !== "" && body.trim() !== "";
}

const CYRILLIC: Record<string, string> = {
  а: "a", б: "b", в: "v", г: "g", д: "d", е: "e", ж: "zh", з: "z", и: "i", й: "y", к: "k", л: "l", м: "m",
  н: "n", о: "o", п: "p", р: "r", с: "s", т: "t", у: "u", ф: "f", х: "h", ц: "ts", ч: "ch", ш: "sh", щ: "sht",
  ъ: "a", ь: "y", ю: "yu", я: "ya",
};

/** Turns a title, Bulgarian included, into a short web address name. */
export function slugify(text: string) {
  const latin = Array.from(text.toLowerCase())
    .map((ch) => CYRILLIC[ch] ?? ch)
    .join("");
  return latin
    .normalize("NFKD")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80)
    .replace(/-+$/g, "");
}

export type BodyBlock = { kind: "heading" | "paragraph"; text: string };

/** Splits post text into paragraphs on empty lines; a block starting with "## " is a subheading. */
export function parseBody(body: string): BodyBlock[] {
  return body
    .replace(/\r\n/g, "\n")
    .split(/\n\s*\n/)
    .map((block) => block.trim())
    .filter((block) => block !== "")
    .map((block) =>
      block.startsWith("## ")
        ? { kind: "heading" as const, text: block.slice(3).trim() }
        : { kind: "paragraph" as const, text: block },
    );
}

export function formatPostDate(iso: string | null, lang: Lang) {
  if (!iso) return "";
  return new Intl.DateTimeFormat(lang === "bg" ? "bg-BG" : "en-GB", {
    dateStyle: "long",
    timeZone: "Europe/Sofia",
  }).format(new Date(iso));
}

export function postUrl(lang: Lang, slug: string) {
  return `${SITE_ORIGIN}/${lang}/blog/${slug}`;
}

/** head() metadata for one post; a missing post gets a generic, non-indexed title. */
export function postHead(langParam: string | undefined, post: PublicPost | null | undefined) {
  const lang = asLang(langParam);
  const d = getDict(lang);
  if (!post) {
    return {
      meta: [{ title: `${d.blog.notFoundTitle} — ${d.siteName}` }, { name: "robots", content: "noindex" }],
    };
  }
  const title = `${post.title} — ${d.siteName}`;
  const description = (post.excerpt || post.body).replace(/\s+/g, " ").trim().slice(0, 160);
  const url = postUrl(lang, post.slug);
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "article" },
      { property: "og:locale", content: d.locale },
      { property: "og:site_name", content: d.siteName },
      { property: "og:url", content: url },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
    ],
    links: [{ rel: "canonical", href: url }],
  };
}
