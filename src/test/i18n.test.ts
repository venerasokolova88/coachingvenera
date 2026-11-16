import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { CV_COURSE_PRICE_EUR, dictionaries, SERVICE_IDS } from "@/lib/i18n";
import { routeTree } from "@/routeTree.gen";

describe("Bilingual site (Bulgarian + English)", () => {
  it("prices the CV course at 35 euros", () => {
    expect(CV_COURSE_PRICE_EUR).toBe(35);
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
