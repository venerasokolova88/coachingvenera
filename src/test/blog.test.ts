import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { hasLanguage, parseBody, slugify } from "@/lib/blog";
import { dictionaries } from "@/lib/i18n";
import { routeTree } from "@/routeTree.gen";

const texts = { title_bg: "", title_en: "", body_bg: "", body_en: "" };

describe("Blog", () => {
  it("shows a post in a language only when it has a title and text in that language", () => {
    const bgOnly = { ...texts, title_bg: "Първа стъпка", body_bg: "Текст" };
    expect(hasLanguage(bgOnly, "bg")).toBe(true);
    expect(hasLanguage(bgOnly, "en")).toBe(false);
    expect(hasLanguage({ ...texts, title_en: "Title only", body_en: "   " }, "en")).toBe(false);
  });

  it("builds a readable web address name from Bulgarian and English titles", () => {
    expect(slugify("Как да сменя кариерата си?")).toBe("kak-da-smenya-karierata-si");
    expect(slugify("  My First Post!  ")).toBe("my-first-post");
    expect(slugify("???")).toBe("");
  });

  it("splits post text into paragraphs and subheadings", () => {
    expect(parseBody("First line\nsame paragraph\n\n## A heading\n\n\nLast")).toEqual([
      { kind: "paragraph", text: "First line\nsame paragraph" },
      { kind: "heading", text: "A heading" },
      { kind: "paragraph", text: "Last" },
    ]);
  });

  it("has a Blog page and a post page in both languages", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    for (const lang of ["bg", "en"] as const) {
      expect(dictionaries[lang].nav.blog).not.toBe("");
      expect(router.matchRoutes(`/${lang}/blog`).at(-1)?.routeId).toBe("/$lang/blog/");
      expect(router.matchRoutes(`/${lang}/blog/some-post`).at(-1)?.routeId).toBe("/$lang/blog/$slug");
    }
  });
});
