import { createFileRoute } from "@tanstack/react-router";
import { Check, Mail } from "lucide-react";

import courseImage from "@/assets/colorful-cv-course.jpg";
import { ShareButton } from "@/components/site/ShareButton";
import { Button } from "@/components/ui/button";
import { asLang, CONTACT_EMAIL, CV_COURSE_PRICE_EUR, getDict, pageHead, pageUrl } from "@/lib/i18n";

export const Route = createFileRoute("/$lang/courses")({
  head: ({ params }) => pageHead(params.lang, "courses"),
  component: CoursesPage,
});

function CoursesPage() {
  const lang = asLang(Route.useParams().lang);
  const c = getDict(lang).courses;

  return (
    <>
      <section className="bg-hero">
        <div className="container-site py-12 md:py-16">
          <h1 className="text-3xl font-normal leading-tight text-foreground sm:text-4xl md:text-5xl">{c.title}</h1>
        </div>
      </section>
      <section className="container-site py-12 md:py-16">
        <div className="max-w-2xl">
            <p className="eyebrow text-primary">{c.format}</p>
            <h2 className="mt-4 text-2xl font-normal leading-tight text-foreground sm:text-3xl md:text-4xl">{c.courseTitle}</h2>
            <img
              src={courseImage}
              alt={c.imageAlt}
              width={1536}
              height={1024}
              loading="lazy"
              className="mt-6 aspect-[3/2] w-full rounded-lg object-cover"
            />
            <h3 className="mt-8 font-sans text-lg font-medium text-foreground">{c.included}</h3>
            <ul className="mt-5 space-y-4">
              {c.topics.map((topic) => (
                <li key={topic} className="flex gap-3 text-muted-foreground">
                  <Check className="mt-1 size-4 shrink-0 text-primary" aria-hidden="true" />
                  <span className="whitespace-pre-line">{topic}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8 border-t border-border pt-6">
              <p className="text-sm text-muted-foreground">{c.priceLabel}</p>
              <p className="mt-2 font-display text-3xl text-primary">€{CV_COURSE_PRICE_EUR}</p>
              <p className="mt-4 text-muted-foreground">{c.registration}</p>
              <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                <Button asChild variant="hero" size="lg" className="w-full whitespace-normal text-center sm:w-auto">
                  <a href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(c.emailSubject)}`}>
                    <Mail aria-hidden="true" />{c.button}
                  </a>
                </Button>
                <ShareButton lang={lang} url={pageUrl(lang, "courses")} title={c.courseTitle} />
              </div>
            </div>
        </div>
      </section>
    </>
  );
}
