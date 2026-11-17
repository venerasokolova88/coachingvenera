import { Check, Share2 } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { getDict, type Lang } from "@/lib/i18n";

/** Shares the page with the native share sheet, or copies the link where that is unavailable. */
export function ShareButton({ lang, url, title }: { lang: Lang; url: string; title: string }) {
  const d = getDict(lang);
  const [copied, setCopied] = useState(false);

  async function onShare() {
    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({ title, url });
        return;
      } catch {
        // The visitor closed the share sheet — fall back to copying the link.
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard access was refused; the address bar still holds the page URL.
    }
  }

  return (
    <Button variant="outline" size="lg" onClick={onShare}>
      {copied ? <Check aria-hidden="true" /> : <Share2 aria-hidden="true" />}
      {copied ? d.share.copied : d.share.button}
    </Button>
  );
}
