import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";

import { CtaBand } from "@/components/site/Section";
import { serviceIcons } from "@/components/site/service-icons";
import { Button } from "@/components/ui/button";
import { asLang, getDict, pageHead, type Lang, type Service } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/$lang/services")({
  head: ({ params }) => pageHead(params.lang, "services"),
  component: ServicesPage,
});

function ServicesPage() {
  const lang = asLang(Route.useParams().lang);
  const d = getDict(lang);
  const s = d.services;
  const paths = s.items.filter((i) => i.group === "path");
  const tools = s.items.filter((i) => i.group === "tool");

  return (
    <>
      <section className="relative overflow-hidden bg-hero">
        <div className="grid-lines pointer-events-none absolute inset-0" />
        <div className="container-site relative py-12 sm:py-16 md:py-24">
          <p className="eyebrow text-primary">{s.eyebrow}</p>
          <h1 className="mt-6 max-w-3xl text-3xl font-normal leading-[1.08] text-foreground sm:text-4xl md:text-[3.2rem]">
            {s.title}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:mt-6 sm:text-lg">{s.lead}</p>
        </div>
      </section>

      <section className="container-site py-12 sm:py-16 md:py-20">
        <GroupHeader title={s.pathsTitle} lead={s.pathsLead} />
        <div className="mt-8 grid gap-4 sm:mt-10 sm:gap-5 lg:grid-cols-3">
          {paths.map((item, i) => (
            <ServiceCard key={item.id} item={item} lang={lang} featured={i === 1} />
          ))}
        </div>
      </section>

      <section className="bg-secondary/60 py-12 sm:py-16 md:py-20">
        <div className="container-site">
          <GroupHeader title={s.toolsTitle} lead={s.toolsLead} />
          <div className="mt-8 grid gap-4 sm:mt-10 sm:gap-5 md:grid-cols-2 lg:grid-cols-3">
            {tools.map((item) => (
              <ServiceCard key={item.id} item={item} lang={lang} />
            ))}
          </div>
          <p className="mt-10 font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
            * {s.pricingNote}
          </p>
        </div>
      </section>

      <CtaBand lang={lang} />
    </>
  );
}

function GroupHeader({ title, lead }: { title: string; lead: string }) {
  return (
    <div className="flex flex-col gap-2 border-b border-border pb-6 md:flex-row md:items-end md:justify-between">
      <h2 className="text-2xl font-normal text-foreground md:text-3xl">{title}</h2>
      <p className="text-muted-foreground">{lead}</p>
    </div>
  );
}

function ServiceCard({ item, lang, featured = false }: { item: Service; lang: Lang; featured?: boolean }) {
  const d = getDict(lang).services;
  const Icon = serviceIcons[item.id];
  return (
    <article
      id={item.id}
      className={cn(
        "flex scroll-mt-28 flex-col rounded-[1.75rem] p-6 sm:p-7 md:p-8",
        featured
          ? "bg-primary text-primary-foreground shadow-lift"
          : "border border-border bg-card text-card-foreground shadow-soft",
      )}
    >
      <div className="flex items-start justify-between gap-4">
        <span
          className={cn(
            "grid size-11 place-items-center rounded-full",
            featured ? "bg-accent text-accent-foreground" : "bg-primary-soft text-primary",
          )}
        >
          <Icon className="size-5" />
        </span>
        {item.badge && (
          <span className="rounded-full bg-accent px-3 py-1 font-mono text-[0.62rem] uppercase tracking-[0.12em] text-accent-foreground">
            {item.badge}
          </span>
        )}
      </div>
      <h3 className="mt-7 text-xl font-normal leading-snug">{item.title}</h3>
      <p className={cn("mt-3 leading-relaxed", featured ? "text-primary-foreground/80" : "text-muted-foreground")}>
        {item.summary}
      </p>
      <p
        className={cn(
          "mt-7 font-mono text-[0.65rem] uppercase tracking-[0.16em]",
          featured ? "text-primary-foreground/60" : "text-muted-foreground",
        )}
      >
        {d.included}
      </p>
      <ul className="mt-3 space-y-2.5 text-sm">
        {item.includes.map((inc) => (
          <li key={inc} className="flex gap-3">
            <Check className={cn("mt-0.5 size-4 shrink-0", featured ? "text-accent" : "text-primary")} />
            <span>{inc}</span>
          </li>
        ))}
      </ul>
      <div className="mt-auto pt-8">
        <div
          className={cn(
            "flex flex-col gap-4 border-t pt-6",
            featured ? "border-primary-foreground/15" : "border-border",
          )}
        >
          <span
            className={cn(
              "font-mono text-[0.65rem] uppercase tracking-[0.14em]",
              featured ? "text-primary-foreground/70" : "text-muted-foreground",
            )}
          >
            {item.format}
          </span>
          <Button asChild variant={featured ? "signal" : "heroOutline"} size="lg" className="w-full rounded-full">
            <Link to="/$lang/contact" params={{ lang }}>
              {d.ask}
              <ArrowRight />
            </Link>
          </Button>
        </div>
      </div>
    </article>
  );
}
