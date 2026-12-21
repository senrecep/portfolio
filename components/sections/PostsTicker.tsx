import { resolveCanonicalBlogUrl } from "@/lib/blog";
import type { BlogPost } from "@/lib/i18n/content-loader";
import { cn } from "@/lib/utils";

interface PostsTickerProps {
  posts: BlogPost[];
  lang: string;
  title: string;
}

export function postHref(post: BlogPost, lang: string): string {
  return post.slug ? resolveCanonicalBlogUrl(post.slug, lang) : post.blogUrl;
}

export function formatPostDate(date: string, lang: string): string {
  return new Intl.DateTimeFormat(lang, {
    year: "numeric",
    month: "short",
    timeZone: "UTC",
  }).format(new Date(`${date}T00:00:00Z`));
}

function TickerList({
  posts,
  lang,
  copy,
}: PostsTickerProps & { copy: boolean }) {
  return (
    <ul
      aria-hidden={copy || undefined}
      className={cn(
        "flex shrink-0 items-center gap-10 pr-10",
        copy && "motion-reduce:hidden",
      )}
    >
      {posts.map((post) => (
        <li key={post.title} className="shrink-0">
          <a
            href={postHref(post, lang)}
            tabIndex={copy ? -1 : undefined}
            className="flex items-baseline gap-2.5 text-[13px] text-muted-foreground transition-colors hover:text-foreground"
          >
            <time
              dateTime={post.date}
              className="font-mono text-[10.5px] tabular-nums text-dim"
            >
              {formatPostDate(post.date, lang)}
            </time>
            {post.title}
          </a>
        </li>
      ))}
    </ul>
  );
}

// CSS marquee: the list is rendered twice and shifted -50%; reduced motion gets one static, scrollable list.
export function PostsTicker({ posts, lang, title }: PostsTickerProps) {
  if (posts.length === 0) return null;

  return (
    <section
      aria-labelledby="ticker-title"
      className="border-b border-line bg-panel"
    >
      <div className="container flex h-11 items-center">
        <h2
          id="ticker-title"
          className="label-mono flex h-full shrink-0 items-center gap-2 border-r border-line pr-4 text-foreground"
        >
          <span className="live-dot" aria-hidden="true" />
          {title}
        </h2>
        <div className="group relative h-full min-w-0 flex-1 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_24px,#000_calc(100%-48px),transparent)] motion-reduce:overflow-x-auto">
          <div className="flex h-full w-max animate-ticker items-center group-focus-within:[animation-play-state:paused] group-hover:[animation-play-state:paused] motion-reduce:animate-none">
            <TickerList posts={posts} lang={lang} title={title} copy={false} />
            <TickerList posts={posts} lang={lang} title={title} copy />
          </div>
        </div>
      </div>
    </section>
  );
}
