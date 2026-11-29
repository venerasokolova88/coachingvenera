import { Link } from "@tanstack/react-router";

import { getDict, type Lang } from "@/lib/i18n";

export function Logo({ lang, inverted = false }: { lang: Lang; inverted?: boolean }) {
  const d = getDict(lang);
  return (
    <Link to="/$lang" params={{ lang }} className="group flex min-w-0 items-center gap-2.5 sm:gap-3">
      <span
        className={
          inverted
            ? "grid size-9 place-items-center rounded-full bg-accent font-display text-sm font-semibold text-accent-foreground"
            : "grid size-9 place-items-center rounded-full bg-primary font-display text-sm font-semibold text-primary-foreground transition-transform group-hover:rotate-12"
        }
      >
        V
      </span>
      <span className="flex min-w-0 flex-col leading-none">
        <span
          className={
            inverted
              ? "whitespace-nowrap font-display text-base font-medium tracking-tight text-ink-foreground sm:text-lg"
              : "whitespace-nowrap font-display text-base font-medium tracking-tight text-foreground sm:text-lg"
          }
        >
          {lang === "bg" ? "Кариери с Венера" : "Venera"}
        </span>
        <span
          className={
            inverted
              ? "mt-1 whitespace-nowrap font-mono text-[0.55rem] uppercase tracking-[0.12em] text-ink-muted sm:text-[0.6rem] sm:tracking-[0.18em]"
              : "mt-1 whitespace-nowrap font-mono text-[0.55rem] uppercase tracking-[0.12em] text-muted-foreground sm:text-[0.6rem] sm:tracking-[0.18em]"
          }
        >
          {d.brandTag}
        </span>
      </span>
    </Link>
  );
}
