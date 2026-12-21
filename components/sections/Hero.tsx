import { ArrowRight, ArrowUpRight, FileText } from "lucide-react";
import Link from "next/link";
import { projectAnchor } from "@/components/system-map/layers";
import { SystemMap } from "@/components/system-map/SystemMap";
import styles from "@/components/system-map/system-map.module.css";
import type { Profile } from "@/lib/i18n/content-loader";
import type { UiStrings } from "@/lib/i18n/translations";
import { cn } from "@/lib/utils";

interface HeroProps {
  lang: string;
  profile: Profile;
  ui: UiStrings;
}

interface Stat {
  key: string;
  label: string;
  value: number;
  href: string;
}

// The flagship product named in the bio, matched by its project URL host ("Easyapp.ai").
function flagship(profile: Profile): string | null {
  const about = profile.personalInfo.about;
  for (const project of profile.projects ?? []) {
    if (!project.projectUrl?.startsWith("http")) continue;
    const host = new URL(project.projectUrl).hostname.replace(/^www\./, "");
    const at = about.toLowerCase().indexOf(host);
    if (at >= 0) return about.slice(at, at + host.length);
  }
  return null;
}

export function Hero({ lang, profile, ui }: HeroProps) {
  const { name, position, company, about, imageUrl } = profile.personalInfo;
  const role = `${position} @ ${company}`;
  const architectOf = flagship(profile);
  const flagshipTitle = profile.projects?.find((p) => p.flagship)?.title;
  const stats: Stat[] = [
    {
      key: "projects",
      label: ui.summary.projects,
      value: profile.projects?.length ?? 0,
      href: "#work",
    },
    {
      key: "gists",
      label: ui.summary.gists,
      value: profile.gists?.length ?? 0,
      href: "#gists",
    },
    {
      key: "posts",
      label: ui.summary.posts,
      value: profile.blogPosts?.length ?? 0,
      href: "#writing",
    },
    {
      key: "certificates",
      label: ui.summary.certificates,
      value: profile.certificates?.length ?? 0,
      href: "#certificates",
    },
  ];

  return (
    <section
      aria-labelledby="hero-title"
      className="relative overflow-x-clip border-b border-line bg-dot-grid"
    >
      {/* DOM order is the phone order (name, positioning, map, rest); xl puts the map in col 2. */}
      <div className="container relative grid grid-cols-1 pb-12 pt-10 md:pt-14 xl:grid-cols-[minmax(0,30rem)_minmax(0,1fr)] xl:grid-rows-[auto_auto_1fr] xl:gap-x-12 xl:pb-16 xl:pt-16">
        {/* LCP element: never animated, never hidden. */}
        <h1
          id="hero-title"
          className="hero-title min-w-0 text-[clamp(3.25rem,10vw,5.75rem)] font-semibold leading-[0.9] tracking-display xl:col-start-1"
        >
          {name}
        </h1>
        <p className="mt-6 max-w-[30rem] text-[1.625rem] font-medium leading-[1.15] tracking-[-0.03em] md:text-[1.75rem] xl:col-start-1">
          {ui.hero.positioningBefore}
          <span className="text-primary">{ui.hero.positioningAccent}</span>
          <span className="text-muted-foreground">
            {ui.hero.positioningAfter}
          </span>
        </p>

        <SystemMap
          projects={profile.projects ?? []}
          ui={ui}
          name={name}
          photo={imageUrl}
          role={role}
          className="mt-8 xl:col-start-2 xl:row-span-3 xl:row-start-1 xl:mt-0"
        />

        <div className="flex min-w-0 flex-col xl:col-start-1">
          <p className="hero-description mt-8 xl:mt-4 max-w-[34rem] text-[15px] leading-relaxed text-muted-foreground">
            {about}
          </p>

          <div className="mt-8 flex items-center">
            <a
              href="#work"
              className={cn(
                styles.cta,
                "group inline-flex h-12 shrink-0 items-center gap-3 rounded-lg bg-accent pl-5 pr-4 text-[15px] font-semibold tracking-tight text-accent-foreground shadow-[0_10px_36px_-14px_hsl(var(--accent)/0.55)] transition-colors hover:bg-accent/90",
              )}
            >
              {ui.hero.explore}
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 ease-out-expo group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
            <span
              aria-hidden="true"
              className={cn(
                styles.wire,
                "relative -mr-6 hidden flex-1 xl:block",
              )}
            />
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
            <Link
              href={`/${lang}/resume`}
              className="inline-flex h-9 items-center gap-2 rounded-lg border border-line-strong px-3.5 text-sm font-medium transition-colors hover:bg-panel-2"
            >
              <FileText className="h-4 w-4" aria-hidden="true" />
              {ui.nav.resume}
            </Link>
            <ul className="flex flex-wrap gap-x-4 gap-y-2 font-mono text-xs text-muted-foreground">
              {profile.socialLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-track={`Social: ${link.name}`}
                    className="inline-flex items-center gap-0.5 transition-colors hover:text-foreground"
                  >
                    {link.name}
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <section
            aria-labelledby="summary-title"
            className="mt-9 overflow-hidden rounded-xl border border-line bg-panel"
          >
            <h2
              id="summary-title"
              className="label-mono border-b border-line px-4 py-2.5"
            >
              {ui.summary.title}
            </h2>
            <dl className="grid grid-cols-2 border-b border-line">
              <div className="min-w-0 border-r border-line px-4 py-3">
                <dt className="label-mono">{ui.summary.role}</dt>
                <dd className="mt-1.5 text-[15px] font-medium tracking-tight">
                  {role}
                </dd>
              </div>
              {architectOf && (
                <div className="min-w-0 px-4 py-3">
                  <dt className="label-mono">{ui.summary.architectOf}</dt>
                  <dd className="mt-1.5 text-[15px] font-medium tracking-tight">
                    <a
                      href={`#${projectAnchor(flagshipTitle ?? architectOf)}`}
                      className="underline decoration-line-strong underline-offset-4 hover:text-primary hover:decoration-primary"
                    >
                      {architectOf}
                    </a>
                  </dd>
                </div>
              )}
            </dl>
            <dl className="grid grid-cols-2 sm:grid-cols-4">
              {stats.map((stat, i) => (
                <div
                  key={stat.key}
                  className={cn(
                    "min-w-0 border-line px-4 py-3",
                    i % 2 === 0 && "border-r",
                    i < 2 && "border-b sm:border-b-0",
                    i === 1 && "sm:border-r",
                  )}
                >
                  <dt className="label-mono [overflow-wrap:anywhere]">
                    {stat.label}
                  </dt>
                  <dd className="mt-1">
                    <a
                      href={stat.href}
                      className="font-mono text-xl tracking-tight tabular-nums transition-colors hover:text-primary"
                    >
                      {stat.value}
                    </a>
                  </dd>
                </div>
              ))}
            </dl>
          </section>
        </div>
        <span aria-hidden="true" className={styles.bus} />
      </div>
    </section>
  );
}
