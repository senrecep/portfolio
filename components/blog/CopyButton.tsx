"use client";

import { Check, Copy, Link as LinkIcon } from "lucide-react";
import { useState } from "react";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";

interface CopyButtonProps {
  label: string;
  copiedLabel: string;
  /** Text to copy. Omit and pass `anchorId` to copy a link to that heading. */
  value?: string;
  anchorId?: string;
  className?: string;
}

export function CopyButton({
  label,
  copiedLabel,
  value,
  anchorId,
  className,
}: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    let text = value ?? "";
    if (anchorId) {
      text = `${window.location.origin}${window.location.pathname}#${anchorId}`;
      history.replaceState(null, "", `#${anchorId}`);
    }
    navigator.clipboard?.writeText(text).catch(() => {});
    trackEvent("content_copy", { method: anchorId ? "link" : "code" });
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const Glyph = copied ? Check : anchorId ? LinkIcon : Copy;

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={copied ? copiedLabel : label}
      title={label}
      className={cn(
        "inline-flex size-8 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-panel-2 hover:text-foreground",
        copied && "text-primary hover:text-primary",
        className,
      )}
    >
      <Glyph className="size-4" aria-hidden="true" />
    </button>
  );
}
