import { createFileRoute, redirect } from "@tanstack/react-router";

import { DEFAULT_LANG, pageHead } from "@/lib/i18n";

// "/" sends visitors to the default (Bulgarian) version of the site.
export const Route = createFileRoute("/")({
  beforeLoad: () => {
    throw redirect({ to: "/$lang", params: { lang: DEFAULT_LANG } });
  },
  head: () => pageHead(DEFAULT_LANG, "home"),
});
