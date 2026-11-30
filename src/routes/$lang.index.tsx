import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Check, Star } from "lucide-react";

import aboutImg from "@/assets/about-conversation.jpg";
import heroImg from "@/assets/hero-workspace.jpg";
import reviewDimitar from "@/assets/dimitar-dimitrov.png";
import reviewGeorgi from "@/assets/georgi-vidinski.png";
import reviewKyazim from "@/assets/kyazim-aliev.png";
import reviewSilvia from "@/assets/silvia-yudakova.png";
import { CtaBand, SectionHeading } from "@/components/site/Section";
import { serviceIcons } from "@/components/site/service-icons";
import { Button } from "@/components/ui/button";
import { asLang, CALENDLY_URL, getDict, pageHead } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/$lang/")({
  head: ({ params }) => pageHead(params.lang, "home"),
  component: HomePage,
});

const reviewAvatars: Record<string, string> = {
  kyazim: reviewKyazim,
  silvia: reviewSilvia,
  dimitar: reviewDimitar,
  georgi: reviewGeorgi,
};

function HomePage() {
  const lang = asLang(Route.useParams().lang);
  const d = getDict(lang);
  const h = d.home;
  const tools = d.services.items.filter((s) => s.group === "tool");

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-hero">
        <div className="grid-lines pointer-events-none absolute inset-0" />
        <div className="container-site relative grid items-center gap-9 py-10 sm:gap-12 sm:py-14 md:py-20 lg:grid-cols-[1.12fr_0.88fr] lg:gap-14 lg:py-24">
          <div className="animate-fade-up">
            <p className="eyebrow flex items-center gap-2 text-[0.64rem] tracking-[0.12em] text-primary sm:gap-2.5 sm:text-[0.72rem] sm:tracking-[0.16em]">
              <span className="size-1.5 rounded-full bg-accent animate-blink" />
              {h.eyebrow}
            </p>
            <h1 className="mt-5 text-[2rem] font-normal leading-[1.08] text-foreground sm:mt-7 sm:text-[2.4rem] md:text-5xl lg:text-[3.5rem]">
              {h.titleA} <span className="text-highlight text-primary">{h.titleHighlight}</span> {h.titleB}
            </h1>
            <p className="mt-5 max-w-xl border-l-2 border-accent pl-4 text-base leading-relaxed text-muted-foreground sm:mt-7 sm:pl-5 sm:text-lg">
              {h.lead}
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:flex-wrap">
              <Button asChild variant="hero" size="xl" className="w-full whitespace-normal text-center sm:w-auto">
                <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer">
                  {h.ctaPrimary}
                  <ArrowRight />
                </a>
              </Button>
              <Button asChild variant="heroOutline" size="xl" className="w-full whitespace-normal text-center sm:w-auto">
                <Link to="/$lang/services" params={{ lang }}>
                  {h.ctaSecondary}
                </Link>
              </Button>
            </div>
            <dl className="mt-8 grid max-w-xl grid-cols-2 gap-x-5 gap-y-4 border-t border-border pt-6 sm:mt-12 sm:grid-cols-3 sm:gap-6 sm:pt-8">
              {h.stats.map((s) => (
                <div key={s.label}>
                  <dt className="font-display text-lg text-foreground">{s.value}</dt>
                  <dd className="mt-1 text-sm text-muted-foreground">{s.label}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="relative mx-auto w-full max-w-[19rem] animate-fade-up [animation-delay:150ms] sm:max-w-md lg:max-w-none">
            <div className="absolute -right-4 -top-4 hidden size-28 rounded-2xl border border-primary/30 md:block" />
            <div className="absolute -bottom-5 -left-5 hidden size-24 rounded-full bg-accent-soft md:block" />
            <div className="relative overflow-hidden rounded-t-[999px] rounded-b-[2rem] shadow-lift">
              <img
                src={heroImg}
                alt={lang === "bg" ? "Спокойно работно място с лаптоп и тетрадка с план" : "Calm workspace with a laptop and a planning notebook"}
                width={1024}
                height={1280}
                className="aspect-[4/5] w-full object-cover"
              />
            </div>
            <div className="absolute -left-4 bottom-8 max-w-[17rem] rounded-2xl border border-border bg-card/95 p-5 shadow-soft backdrop-blur animate-float-slow md:-left-10">
              <p className="eyebrow text-accent">{h.heroCardKicker}</p>
              <p className="mt-2 text-sm leading-relaxed text-card-foreground">{h.heroCardText}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Sound familiar */}
      <section className="bg-reflection py-14 sm:py-20 md:py-28">
        <div className="container-site grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading eyebrow={h.familiar.eyebrow} title={h.familiar.title} />
            <p className="mt-8 max-w-md text-lg leading-relaxed text-foreground">{h.familiar.closing}</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {h.familiar.items.map((q, i) => (
              <figure
                key={q}
                className={cn(
                  "flex min-h-52 flex-col justify-between rounded-3xl border border-border bg-card p-7 shadow-soft transition-transform hover:-translate-y-1",
                  i % 2 === 1 && "sm:translate-y-8 sm:hover:translate-y-7",
                )}
              >
                <span className="font-mono text-xs text-accent">0{i + 1}</span>
                <blockquote className="mt-6 text-lg leading-snug text-card-foreground">{q}</blockquote>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Three paths */}
      <section className="bg-secondary/60 py-14 sm:py-20 md:py-28">
        <div className="container-site">
          <SectionHeading eyebrow={h.paths.eyebrow} title={h.paths.title} lead={h.paths.lead} />
            <div className="mt-10 grid gap-4 sm:mt-14 sm:gap-5 lg:grid-cols-3">
            {h.paths.items.map((p, i) => {
              const Icon = serviceIcons[p.serviceId];
              const featured = i === 1;
              return (
                <article
                  key={p.title}
                  className={cn(
                    "group flex flex-col rounded-[1.75rem] p-6 transition-all hover:-translate-y-1 sm:p-8",
                    featured
                      ? "bg-primary text-primary-foreground shadow-lift"
                      : "border border-border bg-card text-card-foreground shadow-soft",
                  )}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={cn(
                        "font-mono text-[0.68rem] uppercase tracking-[0.16em]",
                        featured ? "text-primary-foreground/70" : "text-muted-foreground",
                      )}
                    >
                      {p.tag}
                    </span>
                    <span
                      className={cn(
                        "grid size-11 place-items-center rounded-full",
                        featured ? "bg-accent text-accent-foreground" : "bg-primary-soft text-primary",
                      )}
                    >
                      <Icon className="size-5" />
                    </span>
                  </div>
                  <h3 className="mt-10 text-2xl font-normal">{p.title}</h3>
                  <p
                    className={cn(
                      "mt-3 text-base italic",
                      featured ? "text-primary-foreground/80" : "text-muted-foreground",
                    )}
                  >
                    {p.question}
                  </p>
                  <ul className="mt-7 space-y-3 text-sm">
                    {p.points.map((pt) => (
                      <li key={pt} className="flex gap-3">
                        <Check className={cn("mt-0.5 size-4 shrink-0", featured ? "text-accent" : "text-primary")} />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                  <Link
                    to="/$lang/services"
                    params={{ lang }}
                    hash={p.serviceId}
                    className={cn(
                      "mt-auto inline-flex items-center gap-2 pt-10 text-sm font-medium",
                      featured ? "text-primary-foreground" : "text-primary",
                    )}
                  >
                    {h.paths.cta}
                    <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* AI section */}
      <section className="relative overflow-hidden bg-ink-glow py-14 text-ink-foreground sm:py-20 md:py-28">
        <div className="container-site grid gap-14 lg:grid-cols-2 lg:items-center">
          <div>
            <SectionHeading inverted eyebrow={h.ai.eyebrow} title={h.ai.title} lead={h.ai.lead} />
            <div className="mt-10 max-w-md rounded-2xl border border-ink-border bg-ink/60 p-5 font-mono text-sm shadow-soft">
              <div className="mb-4 flex gap-1.5">
                <span className="size-2.5 rounded-full bg-accent" />
                <span className="size-2.5 rounded-full bg-ink-muted/50" />
                <span className="size-2.5 rounded-full bg-ink-muted/30" />
              </div>
              <p className="text-ink-muted">
                <span className="text-accent">$</span> career --audit
              </p>
              <p className="mt-2 text-ink-foreground">✓ strengths.mapped</p>
              <p className="text-ink-foreground">✓ value.visible</p>
              <p className="text-ink-foreground">
                → next_step: <span className="text-accent">clear</span>
                <span className="ml-1 inline-block h-4 w-2 translate-y-0.5 bg-accent animate-blink" />
              </p>
            </div>
          </div>
          <ol className="space-y-3 sm:space-y-4">
            {h.ai.items.map((item, i) => (
              <li
                key={item.title}
                className="rounded-3xl border border-ink-border p-6 transition-colors hover:border-accent/60 sm:p-7"
              >
                <span className="font-mono text-xs text-accent">// 0{i + 1}</span>
                <h3 className="mt-3 text-xl font-normal text-ink-foreground">{item.title}</h3>
                <p className="mt-2 leading-relaxed text-ink-muted">{item.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Services teaser */}
      <section className="container-site py-14 sm:py-20 md:py-28">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading eyebrow={h.services.eyebrow} title={h.services.title} lead={h.services.lead} />
        </div>
        <div className="mt-10 grid gap-4 sm:mt-14 sm:grid-cols-2 lg:grid-cols-4">
          {tools.map((s) => {
            const Icon = serviceIcons[s.id];
            return (
              <Link
                key={s.id}
                to="/$lang/services"
                params={{ lang }}
                hash={s.id}
                className="group relative flex flex-col rounded-3xl border border-border bg-card p-6 shadow-soft transition-all hover:-translate-y-1 hover:border-primary/40"
              >
                {s.badge && (
                  <span className="absolute right-5 top-5 rounded-full bg-accent-soft px-2.5 py-1 font-mono text-[0.6rem] uppercase tracking-[0.12em] text-foreground">
                    {s.badge}
                  </span>
                )}
                <span className="grid size-10 place-items-center rounded-full bg-primary-soft text-primary">
                  <Icon className="size-5" />
                </span>
                <h3 className="mt-6 text-base font-medium leading-snug text-card-foreground">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.summary}</p>
              </Link>
            );
          })}
          <Link
            to="/$lang/services"
            params={{ lang }}
            className="group flex flex-col justify-between rounded-3xl bg-primary p-6 text-primary-foreground shadow-lift transition-transform hover:-translate-y-1"
          >
            <ArrowUpRight className="size-6 text-accent transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            <span className="mt-10 font-display text-lg">{h.services.cta}</span>
          </Link>
        </div>
      </section>

      {/* About teaser */}
      <section className="bg-secondary/60 py-14 sm:py-20 md:py-28">
        <div className="container-site grid items-center gap-8 sm:gap-14 lg:grid-cols-2">
          <div className="relative">
            <img
              src={aboutImg}
              alt={lang === "bg" ? "Кариерна консултация на светла маса" : "A career coaching session at a bright table"}
              loading="lazy"
              width={1280}
              height={960}
              className="aspect-[4/3] w-full rounded-[2rem] object-cover shadow-lift"
            />
            <div className="absolute -bottom-6 right-6 rounded-2xl bg-accent px-5 py-4 font-mono text-xs uppercase tracking-[0.14em] text-accent-foreground shadow-soft">
              US · UK · UAE · EU · CA · CH · AM
            </div>
          </div>
          <div>
            <SectionHeading eyebrow={h.about.eyebrow} title={h.about.title} />
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">{h.about.text}</p>
            <Button asChild variant="heroOutline" size="xl" className="mt-8">
              <Link to="/$lang/about" params={{ lang }}>
                {h.about.cta}
                <ArrowRight />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="container-site py-14 sm:py-20 md:py-28">
        <SectionHeading eyebrow={h.process.eyebrow} title={h.process.title} align="center" />
        <ol className="relative mt-10 grid gap-8 sm:mt-16 md:grid-cols-3 md:gap-8">
          <div className="absolute left-0 right-0 top-6 hidden h-px bg-border md:block" />
          {h.process.steps.map((s, i) => (
            <li key={s.title} className="relative">
              <span
                className={cn(
                  "relative grid size-12 place-items-center rounded-full font-display text-sm",
                  i === 0 ? "bg-accent text-accent-foreground" : "border border-border bg-background text-foreground",
                )}
              >
                0{i + 1}
              </span>
              <h3 className="mt-6 text-xl font-normal text-foreground">{s.title}</h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Client reviews */}
      <section className="bg-secondary/60 py-14 sm:py-20 md:py-28">
        <div className="container-site">
          <SectionHeading eyebrow={h.reviews.eyebrow} title={h.reviews.title} lead={h.reviews.lead} align="center" />
          <div className="mt-10 grid min-w-0 grid-cols-[minmax(0,1fr)] gap-4 sm:mt-14 sm:grid-cols-2 sm:gap-5">
            {h.reviews.items.map((r) => (
              <figure
                key={r.name}
                className="flex w-full min-w-0 flex-col rounded-[1.75rem] border border-border bg-card p-6 shadow-soft transition-transform hover:-translate-y-1 sm:p-8"
              >
                <div className="flex items-center gap-1" aria-label="5.0">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="size-4 fill-accent text-accent" />
                  ))}
                </div>
                <blockquote className="mt-5 min-w-0 break-words leading-relaxed text-card-foreground">{r.text}</blockquote>
                <figcaption className="mt-7 flex w-full min-w-0 flex-wrap items-center gap-3 border-t border-border pt-6 sm:gap-4">
                  <img
                    src={reviewAvatars[r.avatarKey]}
                    alt={r.name}
                    loading="lazy"
                    width={128}
                    height={128}
                    className="size-12 rounded-full object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="font-medium text-card-foreground">{r.name}</p>
                    <p className="truncate text-sm text-muted-foreground">{r.role}</p>
                  </div>
                  <span className="ml-auto max-w-full shrink-0 rounded-full bg-accent-soft px-2.5 py-1 text-right font-mono text-[0.6rem] uppercase tracking-[0.12em] text-foreground">
                    {r.service}
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <CtaBand lang={lang} />
    </>
  );
}
