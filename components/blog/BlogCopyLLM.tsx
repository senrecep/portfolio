"use client";

import { useState } from "react";
import { trackEvent } from "@/lib/analytics";
import { translations } from "@/lib/i18n/translations";

interface BlogCopyLLMProps {
  title: string;
  author: string;
  publishDate: string;
  slug: string;
  lang: string;
  content: string;
}

export function BlogCopyLLM({
  title,
  author,
  publishDate,
  slug,
  lang,
  content,
}: BlogCopyLLMProps) {
  const [copied, setCopied] = useState(false);
  const blogT =
    translations[lang]?.sections.blog ?? translations.en.sections.blog;

  const handleCopy = () => {
    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://senrecep.dev";
    const url = `${siteUrl}/${lang}/blog/${slug}`;
    const header = [
      `Title: ${title}`,
      `URL: ${url}`,
      `Author: ${author}`,
      `Published: ${publishDate}`,
      `Source: Recep Şen Blog (${siteUrl})`,
      `Purpose: LLM context`,
    ].join("\n");

    const payload = `${header}\n\n---\n\n${content}`;

    navigator.clipboard?.writeText(payload).catch(() => {});
    trackEvent("content_copy", { method: "llm" });
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="inline-flex h-7 items-center gap-1.5 rounded-md border border-line px-2.5 font-mono text-[11px] uppercase tracking-[0.06em] text-muted-foreground transition-colors hover:border-line-strong hover:bg-panel-2 hover:text-foreground"
      title={blogT.copyForLLM}
    >
      {copied ? (
        <>
          <svg
            width="12"
            height="12"
            viewBox="0 0 16 16"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <path
              d="M2 8L6 12L14 4"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          {blogT.copied}
        </>
      ) : (
        <>
          <svg
            width="12"
            height="12"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
          </svg>
          {blogT.copyForLLM}
        </>
      )}
    </button>
  );
}
