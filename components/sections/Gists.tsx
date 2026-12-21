import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/lib/i18n/content-loader";

interface GistsProps {
  gists: Project[];
  title: string;
}

export function Gists({ gists, title }: GistsProps) {
  if (gists.length === 0) return null;

  return (
    <section
      id="gists"
      aria-labelledby="gists-title"
      className="reveal container py-16 md:py-24"
    >
      <div className="flex items-baseline justify-between gap-6 border-b border-line pb-6">
        <h2
          id="gists-title"
          className="text-[2rem] font-semibold leading-tight tracking-display md:text-5xl"
        >
          {title}
        </h2>
        <span className="font-mono text-sm tabular-nums text-dim">
          {gists.length}
        </span>
      </div>
      <ol className="divide-y divide-line">
        {gists.map((gist) => (
          <li key={gist.title}>
            <a
              href={gist.projectUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-track={`Gist: ${gist.title}`}
              className="group grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-4 py-4 transition-colors hover:bg-panel sm:grid-cols-[4rem_minmax(0,1fr)_minmax(0,16rem)_auto] sm:gap-x-6 sm:px-3"
            >
              <span className="hidden font-mono text-xs tabular-nums text-dim sm:block">
                {gist.year}
              </span>
              <span className="min-w-0">
                <span className="block font-medium tracking-tight group-hover:text-primary">
                  {gist.title}
                </span>
                <span className="mt-1 line-clamp-2 max-w-[68ch] text-sm leading-relaxed text-muted-foreground md:line-clamp-1">
                  {gist.description}
                </span>
                <span className="mt-2 block font-mono text-[11px] text-dim sm:hidden">
                  {[gist.year, ...gist.tags.slice(0, 3)].join(" · ")}
                </span>
              </span>
              <span className="hidden truncate font-mono text-[11px] text-dim sm:block">
                {gist.tags.slice(0, 3).join(" · ")}
              </span>
              <ArrowUpRight
                className="h-4 w-4 self-center text-dim transition-colors group-hover:text-primary"
                aria-hidden="true"
              />
            </a>
          </li>
        ))}
      </ol>
    </section>
  );
}
