import { createFileRoute } from "@tanstack/react-router";
import { CalendarCheck, Globe, Languages, Mail } from "lucide-react";

import { Button } from "@/components/ui/button";
import { asLang, CALENDLY_URL, CONTACT_EMAIL, getDict, pageHead } from "@/lib/i18n";

export const Route = createFileRoute("/$lang/contact")({
  head: ({ params }) => pageHead(params.lang, "contact"),
  component: ContactPage,
});

function ContactPage() {
  const lang = asLang(Route.useParams().lang);
  const d = getDict(lang);
  const c = d.contact;

  return (
    <section className="relative overflow-hidden bg-hero">
      <div className="grid-lines pointer-events-none absolute inset-0" />
      <div className="container-site relative py-16 md:py-24">
        <div className="max-w-2xl">
          <p className="eyebrow text-primary">{c.eyebrow}</p>
          <h1 className="mt-6 text-4xl font-normal leading-[1.08] text-foreground md:text-[3.2rem]">{c.title}</h1>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">{c.lead}</p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl border border-border bg-card p-7 shadow-lift md:p-9">
            <div className="flex items-center gap-3">
              <span className="grid size-10 place-items-center rounded-full bg-accent text-accent-foreground">
                <Mail className="size-5" />
              </span>
              <h2 className="text-lg font-normal text-foreground">{c.emailCard.title}</h2>
            </div>
            <p className="mt-4 leading-relaxed text-muted-foreground">{c.emailCard.text}</p>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="mt-5 inline-block text-lg text-foreground underline-offset-4 hover:underline"
            >
              {CONTACT_EMAIL}
            </a>
            <div>
              <Button asChild variant="hero" size="lg" className="mt-6 rounded-full">
                <a href={`mailto:${CONTACT_EMAIL}`}>{c.emailCard.button}</a>
              </Button>
            </div>
          </div>

          <div className="rounded-3xl bg-primary p-7 text-primary-foreground shadow-lift md:p-9">
            <div className="flex items-center gap-3">
              <span className="grid size-10 place-items-center rounded-full bg-accent text-accent-foreground">
                <CalendarCheck className="size-5" />
              </span>
              <h2 className="text-lg font-normal">{c.discovery.title}</h2>
            </div>
            <p className="mt-4 leading-relaxed text-primary-foreground/80">{c.discovery.text}</p>
            <Button asChild variant="signal" size="lg" className="mt-6 rounded-full">
              <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer">
                {c.discovery.button}
              </a>
            </Button>
          </div>
        </div>

        <dl className="mt-10 grid gap-5 sm:grid-cols-3">
          <InfoRow icon={<Mail className="size-4" />} label={c.info.emailLabel}>
            <a href={`mailto:${CONTACT_EMAIL}`} className="text-foreground underline-offset-4 hover:underline">
              {CONTACT_EMAIL}
            </a>
          </InfoRow>
          <InfoRow icon={<Globe className="size-4" />} label={c.info.sessionsLabel}>
            {c.info.sessionsValue}
          </InfoRow>
          <InfoRow icon={<Languages className="size-4" />} label={c.info.languagesLabel}>
            {c.info.languagesValue}
          </InfoRow>
        </dl>
      </div>
    </section>
  );
}

function InfoRow({ icon, label, children }: { icon: React.ReactNode; label: string; children: React.ReactNode }) {
  return (
    <div className="flex items-start gap-4">
      <span className="grid size-9 shrink-0 place-items-center rounded-full border border-border bg-card text-primary">
        {icon}
      </span>
      <div>
        <dt className="font-mono text-[0.65rem] uppercase tracking-[0.14em] text-muted-foreground">{label}</dt>
        <dd className="mt-1 text-foreground">{children}</dd>
      </div>
    </div>
  );
}
