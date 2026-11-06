import { createFileRoute } from "@tanstack/react-router";
import { CalendarCheck, Globe, Languages, Mail } from "lucide-react";
import { useState, type FormEvent } from "react";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { asLang, CALENDLY_URL, CONTACT_EMAIL, getDict, pageHead, SERVICE_IDS, type ServiceId } from "@/lib/i18n";

const searchSchema = z.object({
  service: z
    .string()
    .optional()
    .transform((v) => (v && (SERVICE_IDS as string[]).includes(v) ? (v as ServiceId) : undefined)),
});

export const Route = createFileRoute("/$lang/contact")({
  validateSearch: (search) => searchSchema.parse(search),
  head: ({ params }) => pageHead(params.lang, "contact"),
  component: ContactPage,
});

const emailSchema = z.string().trim().email().max(255);

function ContactPage() {
  const lang = asLang(Route.useParams().lang);
  const { service } = Route.useSearch();
  const d = getDict(lang);
  const c = d.contact;

  const [interest, setInterest] = useState<string>(service ?? "discovery");
  const [error, setError] = useState<string | null>(null);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "").trim().slice(0, 100);
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim().slice(0, 2000);

    if (!name || !email || !message) return setError(c.form.errorRequired);
    if (!emailSchema.safeParse(email).success) return setError(c.form.errorEmail);
    setError(null);

    const interestLabel =
      interest === "discovery"
        ? c.form.discoveryOption
        : (d.services.items.find((s) => s.id === interest)?.title ?? c.form.discoveryOption);

    const subject = `${c.form.subject}: ${interestLabel}`;
    const body = `${c.form.name}: ${name}\n${c.form.email}: ${email}\n${c.form.interest}: ${interestLabel}\n\n${message}`;
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <section className="relative overflow-hidden bg-hero">
      <div className="grid-lines pointer-events-none absolute inset-0" />
      <div className="container-site relative grid gap-12 py-16 md:py-24 lg:grid-cols-[1fr_1.1fr]">
        <div>
          <p className="eyebrow text-primary">{c.eyebrow}</p>
          <h1 className="mt-6 text-4xl font-normal leading-[1.08] text-foreground md:text-[3.2rem]">{c.title}</h1>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted-foreground">{c.lead}</p>

          <div className="mt-10 rounded-3xl bg-primary p-7 text-primary-foreground shadow-lift">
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

          <dl className="mt-8 space-y-5">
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

        <form
          onSubmit={onSubmit}
          noValidate
          className="h-fit rounded-[2rem] border border-border bg-card p-7 shadow-lift md:p-10"
        >
          <div className="grid gap-6">
            <div className="grid gap-6 sm:grid-cols-2">
              <Field label={c.form.name} htmlFor="name">
                <Input id="name" name="name" autoComplete="name" maxLength={100} required className="h-11 rounded-xl" />
              </Field>
              <Field label={c.form.email} htmlFor="email">
                <Input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  maxLength={255}
                  required
                  className="h-11 rounded-xl"
                />
              </Field>
            </div>
            <Field label={c.form.interest} htmlFor="interest">
              <select
                id="interest"
                name="interest"
                value={interest}
                onChange={(e) => setInterest(e.target.value)}
                className="h-11 w-full rounded-xl border border-input bg-transparent px-3 text-sm text-foreground shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
              >
                <option value="discovery">{c.form.discoveryOption}</option>
                {d.services.items.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.title}
                  </option>
                ))}
              </select>
            </Field>
            <Field label={c.form.message} htmlFor="message">
              <Textarea
                id="message"
                name="message"
                rows={6}
                maxLength={2000}
                required
                placeholder={c.form.messagePlaceholder}
                className="rounded-xl"
              />
            </Field>
            {error && (
              <p role="alert" className="text-sm text-destructive">
                {error}
              </p>
            )}
            <Button type="submit" variant="hero" size="xl" className="w-full">
              {c.form.submit}
            </Button>
            <p className="text-center text-xs text-muted-foreground">{c.form.note}</p>
          </div>
        </form>
      </div>
    </section>
  );
}

function Field({ label, htmlFor, children }: { label: string; htmlFor: string; children: React.ReactNode }) {
  return (
    <div className="grid gap-2">
      <Label htmlFor={htmlFor} className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-muted-foreground">
        {label}
      </Label>
      {children}
    </div>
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
