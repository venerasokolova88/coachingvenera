import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { CV_COURSE_PRICE_EUR, dictionaries, pageHead, pageUrl, SERVICE_IDS } from "@/lib/i18n";
import { routeTree } from "@/routeTree.gen";

describe("Bilingual site (Bulgarian + English)", () => {
  it("prices the CV course at 40 euros", () => {
    expect(CV_COURSE_PRICE_EUR).toBe(40);
  });

  it("shows each course detail on its own line in both languages", () => {
    const expected = {
      bg: [
        "Времетраене - 90 минути (може и малко повече)",
        "Групи до 5 човека",
        "Онлайн събитие",
        "Получавате презентация с примери за ползване",
      ],
      en: [
        "Duration – 90 minutes (a little more is possible)",
        "Groups of up to 5 people",
        "Online event",
        "You receive a presentation with examples to use",
      ],
    } as const;
    for (const lang of ["bg", "en"] as const) {
      const lines = (dictionaries[lang].courses.topics.at(-1) ?? "").split("\n");
      for (const detail of expected[lang]) {
        expect(lines).toContain(detail);
      }
      expect(dictionaries[lang].courses.imageAlt.length).toBeGreaterThan(10);
    }
  });

  it("points each language version of a page at its own address", () => {
    const head = pageHead("bg", "courses");
    expect(head.links?.find((l) => l.rel === "canonical")?.href).toBe(
      "https://coachingvenera.lovable.app/bg/courses",
    );
    expect(head.links?.find((l) => l.hrefLang === "en")?.href).toBe(
      "https://coachingvenera.lovable.app/en/courses",
    );
    expect(head.links?.find((l) => l.hrefLang === "x-default")?.href).toBe(
      "https://coachingvenera.lovable.app/bg/courses",
    );
    expect(pageUrl("en", "courses")).toBe("https://coachingvenera.lovable.app/en/courses");
    expect(pageUrl("bg", "home")).toBe("https://coachingvenera.lovable.app/bg");
  });

  it("shows a preview picture when the courses page is shared", () => {
    for (const lang of ["bg", "en"] as const) {
      const meta = pageHead(lang, "courses", "/__l5e/assets-v1/abc/share-cv-course.jpg").meta ?? [];
      const image = meta.find((m) => m.property === "og:image")?.content;
      expect(image).toBe("https://coachingvenera.lovable.app/__l5e/assets-v1/abc/share-cv-course.jpg");
      expect(meta.find((m) => m.name === "twitter:image")?.content).toBe(image);
    }
  });

  it("leaves out a preview picture for pages that have none", () => {
    const meta = pageHead("bg", "contact").meta ?? [];
    expect(meta.find((m) => m.property === "og:image")).toBeUndefined();
  });
  it("offers every service in both Bulgarian and English", () => {
    for (const lang of ["bg", "en"] as const) {
      const ids = dictionaries[lang].services.items.map((s) => s.id).sort();
      expect(ids).toEqual([...SERVICE_IDS].sort());
    }
  });

  it("lists CV, LinkedIn, the CV+LinkedIn bundle, confidence, interview and salary services", () => {
    for (const id of ["cv", "linkedin", "cv-linkedin-bundle", "confidence", "interview", "salary"]) {
      expect(SERVICE_IDS).toContain(id);
    }
  });

  it("covers the three audiences: first step in IT, senior next step, own business", () => {
    for (const lang of ["bg", "en"] as const) {
      const pathIds = dictionaries[lang].home.paths.items.map((p) => p.serviceId);
      expect(pathIds).toEqual(["career-start", "senior-next-step", "own-business"]);
    }
  });

  it("serves every page in both languages", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    for (const lang of ["bg", "en"]) {
      for (const page of ["", "/about", "/services", "/courses", "/contact"]) {
        const matches = router.matchRoutes(`/${lang}${page}`);
        expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
      }
    }
  });
});
