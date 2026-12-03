import { Link } from "@tanstack/react-router";
import { Menu } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { CALENDLY_URL, getDict, type Lang } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { Logo } from "./Logo";

export function SiteHeader({ lang }: { lang: Lang }) {
  const d = getDict(lang);
  const [open, setOpen] = useState(false);

  const links = [
    { to: "/$lang", label: d.nav.home, exact: true },
    { to: "/$lang/about", label: d.nav.about, exact: false },
    { to: "/$lang/services", label: d.nav.services, exact: false },
    { to: "/$lang/courses", label: d.nav.courses, exact: false },
    { to: "/$lang/blog", label: d.nav.blog, exact: false },
    { to: "/$lang/contact", label: d.nav.contact, exact: false },
  ] as const;

  const linkClass =
    "relative font-mono text-[0.72rem] uppercase tracking-[0.16em] text-muted-foreground transition-colors hover:text-foreground";
  const activeClass =
    "text-foreground after:absolute after:-bottom-1.5 after:left-0 after:h-px after:w-full after:bg-accent";

  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/80 backdrop-blur-md">
      <div className="container-site flex h-16 items-center justify-between gap-3 sm:gap-6 md:h-20">
        <Logo lang={lang} />

        <nav className="hidden items-center gap-5 xl:gap-8 lg:flex">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              params={{ lang }}
              activeOptions={{ exact: l.exact }}
              className={linkClass}
              activeProps={{ className: cn(linkClass, activeClass) }}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-5 lg:flex">
          <LanguageSwitcher lang={lang} />
          <Button asChild variant="hero" size="default" className="px-5">
            <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer">
              {d.nav.book}
            </a>
          </Button>
        </div>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3 lg:hidden">
          <LanguageSwitcher lang={lang} />
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="heroOutline" size="icon" className="size-11" aria-label={d.nav.menu}>
                <Menu />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[85vw] max-w-sm bg-background">
              <SheetTitle className="sr-only">{d.nav.menu}</SheetTitle>
              <div className="mt-10 flex flex-col gap-6 px-2">
                {links.map((l) => (
                  <Link
                    key={l.to}
                    to={l.to}
                    params={{ lang }}
                    activeOptions={{ exact: l.exact }}
                    onClick={() => setOpen(false)}
                    className="font-display text-2xl text-foreground/70 transition-colors hover:text-foreground"
                    activeProps={{ className: "font-display text-2xl text-primary" }}
                  >
                    {l.label}
                  </Link>
                ))}
                <Button asChild variant="hero" size="xl" className="mt-4">
                  <a
                    href={CALENDLY_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setOpen(false)}
                  >
                    {d.nav.book}
                  </a>
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
