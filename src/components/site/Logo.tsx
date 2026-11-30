import { Link } from "@tanstack/react-router";

import logoAsset from "@/assets/coaching-venera-logo.png.asset.json";
import symbolAsset from "@/assets/coaching-venera-symbol.png.asset.json";
import { getDict, type Lang } from "@/lib/i18n";

export function Logo({ lang, inverted = false }: { lang: Lang; inverted?: boolean }) {
  const d = getDict(lang);
  if (inverted) {
    return (
      <Link to="/$lang" params={{ lang }} aria-label={d.siteName} className="inline-flex rounded-lg bg-card p-4">
        <img src={new URL(logoAsset.url, "https://coachingvenera.lovable.app").href} alt={d.siteName} width={838} height={811} loading="lazy" className="h-auto w-40" />
      </Link>
    );
  }
  return (
    <Link to="/$lang" params={{ lang }} className="group flex min-w-0 items-center gap-2.5 sm:gap-3">
      <img src={new URL(symbolAsset.url, "https://coachingvenera.lovable.app").href} alt="" width={535} height={535} className="size-10 shrink-0 object-contain sm:size-12" />
      <span className="flex min-w-0 flex-col leading-none">
        <span
          className={
            inverted
              ? "whitespace-nowrap font-display text-base font-medium tracking-tight text-ink-foreground sm:text-lg"
              : "whitespace-nowrap font-display text-sm font-medium text-foreground sm:text-lg"
          }
        >
          {d.siteName}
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
