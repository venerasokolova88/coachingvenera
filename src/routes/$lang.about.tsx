import { createFileRoute } from "@tanstack/react-router";
import { Compass, Sparkles, Wrench } from "lucide-react";

import aboutImg from "@/assets/venera-consultation.png";
import { CtaBand, SectionHeading } from "@/components/site/Section";
import { asLang, getDict, pageHead } from "@/lib/i18n";

export const Route = createFileRoute("/$lang/about")({
  head: ({ params }) => pageHead(params.lang, "about", aboutImg),
  component: AboutPage,
});

const valueIcons = [Compass, Sparkles, Wrench];

function AboutPage() {
  const lang = asLang(Route.useParams().lang);
  const a = getDict(lang).about;

  return (
    <>
      <section className="relative overflow-hidden bg-hero">
        <div className="grid-lines pointer-events-none absolute inset-0" />
        <div className="container-site relative grid items-center gap-9 py-12 sm:gap-12 sm:py-16 md:py-24 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
          <div className="animate-fade-up">
            <p className="eyebrow text-primary">{a.eyebrow}</p>
            <h1 className="mt-6 text-3xl font-normal leading-[1.08] text-foreground sm:text-4xl md:text-[3.2rem]">
              {a.greeting}
            </h1>
            <div className="mt-8 space-y-5 text-lg leading-relaxed text-muted-foreground">
              {a.bio.map((p, i) => (
                <p key={i} className={i === 0 ? "border-l-2 border-accent pl-5 text-foreground" : undefined}>
                  {p}
                </p>
              ))}
            </div>
          </div>
          <div className="relative animate-fade-up [animation-delay:150ms]">
            <img
              src={aboutImg}
              alt={
                lang === "bg"
                  ? "Маса за кариерна консултация с отворен бележник, разпечатани автобиографии и две кафе"
                  : "A career consultation table with an open notebook, printed CVs and two coffees"
              }
              width={1024}
              height={1024}
              className="aspect-square w-full rounded-t-[999px] rounded-b-[2rem] object-cover shadow-lift"
            />
          </div>
        </div>
      </section>

      <section className="company-band overflow-hidden border-y border-ink-border bg-ink py-9 text-ink-foreground sm:py-12" aria-labelledby="recruitment-companies-title">
        <div className="container-site">
          <h2 id="recruitment-companies-title" className="text-center font-sans text-lg font-normal leading-relaxed text-ink-muted sm:text-xl">
            {a.recruitmentCompanies.title}
          </h2>
        </div>
        <div className="company-marquee mt-7">
          <div className="company-track">
            {[0, 1, 2, 3].map((copy) => (
              <ul key={copy} className="company-group" aria-hidden={copy !== 0 ? true : undefined}>
                {a.recruitmentCompanies.names.map((name) => (
                  <li key={name} className="flex items-center gap-10 font-sans text-sm font-medium uppercase sm:gap-14 sm:text-base">
                    <span>{name}</span>
                    <span className="size-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-reflection py-14 sm:py-20 md:py-24" aria-labelledby="mission-title">
        <div className="container-site max-w-4xl text-center">
          <h2 id="mission-title" className="text-3xl font-normal leading-tight text-foreground md:text-[2.6rem]">
            {a.mission.title}
          </h2>
          <p className="mt-7 text-lg leading-relaxed text-muted-foreground">{a.mission.text}</p>
          <p className="mt-8 border-t border-accent/50 pt-7 font-display text-2xl leading-relaxed text-primary">
            {a.mission.closing}
          </p>
        </div>
      </section>

      <section className="bg-secondary/60 py-14 sm:py-20 md:py-24">
        <div className="container-site">
          <SectionHeading eyebrow="—" title={a.valuesTitle} />
          <div className="mt-8 grid gap-4 sm:mt-12 sm:gap-5 md:grid-cols-3">
            {a.values.map((v, i) => {
              const Icon = valueIcons[i] ?? Sparkles;
              return (
                <div key={v.title} className="rounded-3xl border border-border bg-card p-6 shadow-soft sm:p-8">
                  <span className="grid size-11 place-items-center rounded-full bg-primary-soft text-primary">
                    <Icon className="size-5" />
                  </span>
                  <h3 className="mt-8 text-2xl font-normal text-card-foreground">{v.title}</h3>
                  <p className="mt-2 text-muted-foreground">{v.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-ink-glow py-14 text-ink-foreground sm:py-20 md:py-28">
        <div className="container-site max-w-4xl">
          <span className="font-mono text-xs text-accent">// recruiter.perspective</span>
          <h2 className="mt-5 text-3xl font-normal leading-[1.12] text-ink-foreground md:text-[2.6rem]">
            {a.approachTitle}
          </h2>
          <p className="mt-6 text-xl leading-relaxed text-ink-muted">{a.approach}</p>
        </div>
      </section>

      <CtaBand lang={lang} />
    </>
  );
}
