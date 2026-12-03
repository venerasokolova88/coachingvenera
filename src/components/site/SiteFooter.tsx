import { Link } from "@tanstack/react-router";
import { Mail } from "lucide-react";

import { CONTACT_EMAIL, getDict, type Lang } from "@/lib/i18n";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { Logo } from "./Logo";

export function SiteFooter({ lang }: { lang: Lang }) {
  const d = getDict(lang);
  const linkClass = "text-ink-muted transition-colors hover:text-ink-foreground";

  return (
    <footer className="bg-ink text-ink-foreground">
      <div className="container-site grid gap-8 py-12 sm:gap-12 sm:py-16 md:grid-cols-[1.4fr_1fr_1fr]">
        <div className="max-w-sm">
          <Logo lang={lang} inverted />
          <p className="mt-6 text-sm leading-relaxed text-ink-muted">{d.footer.tagline}</p>
        </div>

        <div>
          <p className="eyebrow text-accent">{d.footer.explore}</p>
          <ul className="mt-5 space-y-3 text-sm">
            <li>
              <Link to="/$lang" params={{ lang }} className={linkClass}>
                {d.nav.home}
              </Link>
            </li>
            <li>
              <Link to="/$lang/about" params={{ lang }} className={linkClass}>
                {d.nav.about}
              </Link>
            </li>
            <li>
              <Link to="/$lang/services" params={{ lang }} className={linkClass}>
                {d.nav.services}
              </Link>
            </li>
            <li>
              <Link to="/$lang/courses" params={{ lang }} className={linkClass}>
                {d.nav.courses}
              </Link>
            </li>
            <li>
              <Link to="/$lang/blog" params={{ lang }} className={linkClass}>
                {d.nav.blog}
              </Link>
            </li>
            <li>
              <Link to="/$lang/contact" params={{ lang }} className={linkClass}>
                {d.nav.contact}
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="eyebrow text-accent">{d.footer.connect}</p>
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="mt-5 flex items-center gap-2 text-sm text-ink-muted transition-colors hover:text-ink-foreground"
          >
            <Mail className="size-4" />
            {CONTACT_EMAIL}{"\u00a0"}
          </a>
          <div className="mt-6">
            <LanguageSwitcher lang={lang} inverted />
          </div>
        </div>
      </div>
      <div className="border-t border-ink-border">
        <div className="container-site flex flex-col gap-2 py-6 font-mono text-[0.68rem] uppercase tracking-[0.14em] text-ink-muted md:flex-row md:justify-between">
          <span>
            © {new Date().getFullYear()} {lang === "bg" ? "Венера" : "Venera"} · {d.brandTag}
          </span>
          <span className="flex flex-wrap gap-x-5 gap-y-2">
            <span>{d.footer.rights}</span>
            <Link to="/$lang/write" params={{ lang }} className="transition-colors hover:text-ink-foreground">
              {d.blog.authorLink}
            </Link>
          </span>
        </div>
      </div>
    </footer>
  );
}
