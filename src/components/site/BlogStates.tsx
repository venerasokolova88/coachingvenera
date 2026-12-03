import { Link, useParams, useRouter, type ErrorComponentProps } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";
import { asLang, getDict } from "@/lib/i18n";

export function BlogError({ reset }: ErrorComponentProps) {
  const router = useRouter();
  const lang = asLang(useParams({ strict: false }).lang);
  const b = getDict(lang).blog;
  return (
    <section className="container-site py-20 text-center">
      <h1 className="text-3xl font-normal text-foreground">{b.errorTitle}</h1>
      <p className="mt-4 text-muted-foreground">{b.errorText}</p>
      <Button
        variant="hero"
        size="lg"
        className="mt-8"
        onClick={() => {
          void router.invalidate();
          reset();
        }}
      >
        {b.retry}
      </Button>
    </section>
  );
}

export function BlogNotFound() {
  const lang = asLang(useParams({ strict: false }).lang);
  const b = getDict(lang).blog;
  return (
    <section className="container-site py-20 text-center">
      <h1 className="text-3xl font-normal text-foreground">{b.notFoundTitle}</h1>
      <p className="mt-4 text-muted-foreground">{b.notFoundText}</p>
      <Button asChild variant="hero" size="lg" className="mt-8">
        <Link to="/$lang/blog" params={{ lang }}>
          {b.back}
        </Link>
      </Button>
    </section>
  );
}
