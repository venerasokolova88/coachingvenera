import { Link } from "@tanstack/react-router";

import { getDict, type Lang } from "@/lib/i18n";

export function Logo({ lang, inverted = false }: { lang: Lang; inverted?: boolean }) {
  const d = getDict(lang);
  return (
    <Link to="/$lang" params={{ lang }} className="group flex items-center gap-3">
      <span
        className={
          inverted
            ? "grid size-9 place-items-center rounded-full bg-accent font-display text-sm font-semibold text-accent-foreground"
            : "grid size-9 place-items-center rounded-full bg-primary font-display text-sm font-semibold text-primary-foreground transition-transform group-hover:rotate-12"
        }
      >
        V
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={
            inverted
              ? "font-display text-lg font-medium tracking-tight text-ink-foreground"
              : "font-display text-lg font-medium tracking-tight text-foreground"
          }
        >
          {lang === "bg" ? "Кариера с Венера" : "Venera"}
        </span>
        <span
          className={
            inverted
              ? "mt-1 font-mono text-[0.6rem] uppercase tracking-[0.18em] text-ink-muted"
              : "mt-1 font-mono text-[0.6rem] uppercase tracking-[0.18em] text-muted-foreground"
          }
        >
          {d.brandTag}
        </span>
      </span>
    </Link>
  );
}
