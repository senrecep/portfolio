"use client";

import { useEffect, useState } from "react";
import type { TocItem } from "@/lib/toc";
import { cn } from "@/lib/utils";

interface BlogTableOfContentsProps {
  items: TocItem[];
  title?: string;
}

export function BlogTableOfContents({
  items,
  title = "In this article",
}: BlogTableOfContentsProps) {
  const [activeId, setActiveId] = useState<string>("");

  useEffect(() => {
    const headings = document.querySelectorAll("h2[id]");
    if (!headings.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible) setActiveId(visible.target.id);
      },
      {
        rootMargin: "-112px 0px -70% 0px",
        threshold: 0,
      },
    );

    for (const h of headings) observer.observe(h);
    return () => observer.disconnect();
  }, []);

  if (items.length < 3) return null;

  return (
    <nav aria-label={title} className="text-sm">
      <p className="label-mono mb-3">{title}</p>
      {/* biome-ignore lint/a11y/noRedundantRoles: role="list" needed for VoiceOver/Safari when list-style:none is applied */}
      <ol role="list" className="m-0 list-none space-y-0.5 p-0">
        {items.map((item) => {
          const active = activeId === item.id;
          return (
            <li key={item.id} className="m-0">
              <a
                href={`#${item.id}`}
                aria-current={active ? "true" : undefined}
                className={cn(
                  "flex items-start gap-2.5 rounded-md py-1.5 leading-snug no-underline transition-colors",
                  active
                    ? "text-foreground"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "mt-[0.45em] size-1.5 shrink-0 rounded-full transition-colors",
                    active ? "bg-accent" : "bg-line-strong",
                  )}
                />
                {item.text}
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
