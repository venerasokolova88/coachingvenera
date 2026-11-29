import { Link } from "@tanstack/react-router";

import { LANGS, type Lang } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export function LanguageSwitcher({ lang, inverted = false }: { lang: Lang; inverted?: boolean }) {
  return (
    <div
      className={cn(
        "inline-flex w-fit items-center gap-1 rounded-full border p-0.5 font-mono text-[0.68rem] uppercase tracking-[0.14em]",
        inverted ? "border-ink-border" : "border-border",
      )}
      aria-label="Language"
    >
      {LANGS.map((l) => {
        const active = l === lang;
        return (
          <Link
            key={l}
            to="."
            params={(prev) => ({ ...prev, lang: l })}
            hrefLang={l}
            aria-current={active ? "true" : undefined}
            className={cn(
              "grid min-h-10 min-w-10 place-items-center rounded-full px-2.5 py-1 transition-colors",
              active
                ? inverted
                  ? "bg-ink-foreground text-ink"
                  : "bg-foreground text-background"
                : inverted
                  ? "text-ink-muted hover:text-ink-foreground"
                  : "text-muted-foreground hover:text-foreground",
            )}
          >
            {l}
          </Link>
        );
      })}
    </div>
  );
}
