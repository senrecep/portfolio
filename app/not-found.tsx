import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { defaultLanguage } from "@/lib/i18n/config";
import { translations } from "@/lib/i18n/translations";

// Rendered outside the [lang] layout (unknown locale or path), so there is no lang to read: default locale.
export default function NotFound() {
  const { ui } = translations[defaultLanguage];

  return (
    <main className="bg-dot-grid flex min-h-dvh flex-col items-center justify-center px-5 py-24 text-center">
      <p className="font-mono text-sm tabular-nums text-muted-foreground">
        404
      </p>
      <h1 className="mt-4 text-[clamp(2.25rem,1.5rem+3vw,3.5rem)] font-semibold leading-none tracking-[-0.04em]">
        {ui.notFoundTitle}
      </h1>
      <p className="mt-4 max-w-md text-lg text-muted-foreground">
        {ui.notFoundBody}
      </p>
      <Link
        href={`/${defaultLanguage}`}
        className="mt-8 inline-flex h-11 items-center gap-2 rounded-lg bg-accent px-5 text-sm font-semibold text-accent-foreground transition-colors hover:bg-accent/90"
      >
        <ArrowLeft className="size-4" aria-hidden="true" />
        {ui.backHome}
      </Link>
    </main>
  );
}
