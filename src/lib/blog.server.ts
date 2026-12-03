import { createClient } from "@supabase/supabase-js";

import type { Database } from "@/integrations/supabase/types";
import { hasLanguage, type PublicPost, type PublicPostSummary } from "./blog";
import type { Lang } from "./i18n";

// Visitors read published posts with the public key; the database only returns published rows to it.
function publicClient() {
  const url = process.env["SUPABASE_URL"] ?? (import.meta.env["VITE_SUPABASE_URL"] as string | undefined);
  const key =
    process.env["SUPABASE_PUBLISHABLE_KEY"] ??
    (import.meta.env["VITE_SUPABASE_PUBLISHABLE_KEY"] as string | undefined);
  if (!url || !key) throw new Error("Blog storage is not configured");
  return createClient<Database>(url, key, {
    auth: { storage: undefined, persistSession: false, autoRefreshToken: false },
    global: {
      fetch: (input, init) => {
        const h = new Headers(init?.headers);
        if (key.startsWith("sb_") && h.get("Authorization") === `Bearer ${key}`) h.delete("Authorization");
        h.set("apikey", key);
        return fetch(input, { ...init, headers: h });
      },
    },
  });
}

export async function fetchPublishedPosts(lang: Lang): Promise<PublicPostSummary[]> {
  const { data, error } = await publicClient()
    .from("blog_posts")
    .select("slug, title_bg, title_en, excerpt_bg, excerpt_en, published_at")
    .eq("published", true)
    .neq(lang === "bg" ? "title_bg" : "title_en", "")
    .neq(lang === "bg" ? "body_bg" : "body_en", "")
    .order("published_at", { ascending: false })
    .limit(100);
  if (error) {
    console.error("blog list failed", error.message);
    throw new Error("Blog list unavailable");
  }
  return data.map((row) => ({
    slug: row.slug,
    title: lang === "bg" ? row.title_bg : row.title_en,
    excerpt: lang === "bg" ? row.excerpt_bg : row.excerpt_en,
    publishedAt: row.published_at,
  }));
}

export async function fetchPublishedPost(lang: Lang, slug: string): Promise<PublicPost | null> {
  const { data, error } = await publicClient()
    .from("blog_posts")
    .select("slug, title_bg, title_en, excerpt_bg, excerpt_en, body_bg, body_en, published_at")
    .eq("published", true)
    .eq("slug", slug)
    .maybeSingle();
  if (error) {
    console.error("blog post failed", error.message);
    throw new Error("Blog post unavailable");
  }
  if (!data || !hasLanguage(data, lang)) return null;
  return {
    slug: data.slug,
    title: lang === "bg" ? data.title_bg : data.title_en,
    excerpt: lang === "bg" ? data.excerpt_bg : data.excerpt_en,
    body: lang === "bg" ? data.body_bg : data.body_en,
    publishedAt: data.published_at,
  };
}
