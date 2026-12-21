import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { formatPostDate, postHref } from "@/components/sections/PostsTicker";
import type { BlogPost } from "@/lib/i18n/content-loader";

interface BlogProps {
  posts: BlogPost[];
  lang: string;
  title: string;
  viewAll: string;
}

export function Blog({ posts, lang, title, viewAll }: BlogProps) {
  if (posts.length === 0) return null;

  return (
    <section
      id="writing"
      aria-labelledby="writing-title"
      className="reveal container py-16 md:py-24"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-3 border-b border-line pb-6">
        <h2
          id="writing-title"
          className="text-[2rem] font-semibold leading-tight tracking-display md:text-5xl"
        >
          {title}
        </h2>
        <Link
          href={`/${lang}/blog`}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
        >
          {viewAll}
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
      <ol className="divide-y divide-line">
        {posts.map((post) => (
          <li key={post.title}>
            <article className="group relative grid grid-cols-1 gap-x-6 gap-y-1 py-6 sm:grid-cols-[7rem_minmax(0,1fr)]">
              <time
                dateTime={post.date}
                className="font-mono text-xs tabular-nums text-dim sm:pt-1.5"
              >
                {formatPostDate(post.date, lang)}
              </time>
              <div className="min-w-0">
                <h3 className="text-lg font-semibold leading-snug tracking-tight md:text-xl">
                  <a
                    href={postHref(post, lang)}
                    {...(!post.slug && {
                      target: "_blank",
                      rel: "noopener noreferrer",
                    })}
                    className="after:absolute after:inset-0 group-hover:text-primary"
                  >
                    {post.title}
                  </a>
                </h3>
                <p className="mt-2 line-clamp-2 max-w-[68ch] text-[15px] leading-relaxed text-muted-foreground">
                  {post.description}
                </p>
              </div>
            </article>
          </li>
        ))}
      </ol>
    </section>
  );
}
