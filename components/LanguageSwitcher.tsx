"use client";

import { ChevronDown } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { languages } from "@/lib/i18n/config";

interface LanguageSwitcherProps {
  lang: string;
  label: string;
}

export function LanguageSwitcher({ lang, label }: LanguageSwitcherProps) {
  const pathname = usePathname();

  // Swap only the leading locale segment; slugs may contain other locale-like strings.
  const targetPath = (code: string): string =>
    pathname.replace(/^\/[^/]+/, `/${code}`);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          className="inline-flex h-8 items-center gap-1 rounded-md border border-line px-2 font-mono text-xs uppercase text-muted-foreground transition-colors hover:border-line-strong hover:text-foreground"
        >
          {lang}
          {/* Accessible name starts with the visible code (WCAG 2.5.3). */}
          <span className="sr-only"> {label}</span>
          <ChevronDown className="h-3 w-3" aria-hidden="true" />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="end"
        className="max-h-[320px] overflow-y-auto"
      >
        {languages
          .filter((l) => l.code !== lang)
          .map((l) => (
            <DropdownMenuItem key={l.code} asChild>
              <Link href={targetPath(l.code)} hrefLang={l.code} lang={l.code}>
                {l.nativeName}
              </Link>
            </DropdownMenuItem>
          ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
