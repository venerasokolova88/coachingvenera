import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";

import { Button } from "@/components/ui/button";
import stairs from "@/assets/next-step-stairs.jpg";
import { CALENDLY_URL, getDict, type Lang } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  lead,
  align = "left",
  className,
  inverted = false,
}: {
  eyebrow: string;
  title: ReactNode;
  lead?: string;
  align?: "left" | "center";
  className?: string;
  inverted?: boolean;
}) {
  return (
    <div className={cn(align === "center" && "mx-auto text-center", "max-w-2xl", className)}>
      <p className={cn("eyebrow", inverted ? "text-accent" : "text-primary")}>{eyebrow}</p>
      <h2
        className={cn(
          "mt-4 text-3xl font-normal leading-[1.12] md:text-[2.6rem]",
          inverted ? "text-ink-foreground" : "text-foreground",
        )}
      >
        {title}
      </h2>
      {lead && (
        <p className={cn("mt-5 text-lg leading-relaxed", inverted ? "text-ink-muted" : "text-muted-foreground")}>
          {lead}
        </p>
      )}
    </div>
  );
}

export function CtaBand({ lang, showPhoto = true }: { lang: Lang; showPhoto?: boolean }) {
  const d = getDict(lang).home.cta;
  return (
    <section className="container-site py-14 sm:py-20 md:py-28">
      <div className="relative overflow-hidden rounded-[2rem] bg-ink text-ink-foreground">
        {showPhoto && (
          <img
            src={stairs}
            alt=""
            loading="lazy"
            width={1600}
            height={912}
            className="absolute inset-0 h-full w-full object-cover opacity-45"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/85 to-ink/30" />
        <div className="relative grid gap-7 p-6 sm:gap-8 sm:p-8 md:p-16 lg:grid-cols-[1.4fr_1fr] lg:items-end">
          <div>
            <h2 className="text-3xl font-normal leading-[1.12] text-ink-foreground md:text-[2.6rem]">{d.title}</h2>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink-muted">{d.text}</p>
          </div>
          <div className="lg:justify-self-end">
            <Button asChild variant="signal" size="xl" className="w-full whitespace-normal text-center sm:w-auto">
              <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer">
                {d.button}
                <ArrowRight />
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
