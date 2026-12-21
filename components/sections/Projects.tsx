import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import {
  groupProjectsByLayer,
  latestYear,
  projectAnchor,
} from "@/components/system-map/layers";
import type { Project } from "@/lib/i18n/content-loader";
import type { UiStrings } from "@/lib/i18n/translations";
import { cn } from "@/lib/utils";

interface ProjectsProps {
  projects: Project[];
  ui: UiStrings;
}

interface FlagshipProjectProps {
  project: Project;
  ui: UiStrings;
}

interface ProjectRowProps {
  project: Project;
  isNew: boolean;
}

function ProjectRow({ project, isNew }: ProjectRowProps) {
  const external = project.projectUrl?.startsWith("http");
  return (
    <article
      id={projectAnchor(project.title)}
      className="group relative grid grid-cols-[3rem_minmax(0,1fr)] gap-x-4 py-6 sm:grid-cols-[4.5rem_minmax(0,1fr)_auto] sm:gap-x-6"
    >
      <div className="relative h-12 w-12 overflow-hidden rounded-lg border border-line bg-panel sm:h-[4.5rem] sm:w-[4.5rem]">
        {project.imageUrl && (
          <Image
            src={project.imageUrl}
            alt=""
            fill
            sizes="72px"
            className="object-contain p-1.5"
          />
        )}
      </div>
      <div className="min-w-0">
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <h4 className="text-lg font-semibold leading-snug tracking-tight">
            {project.projectUrl ? (
              <a
                href={project.projectUrl}
                {...(external && {
                  target: "_blank",
                  rel: "noopener noreferrer",
                })}
                data-track={`Project: ${project.title}`}
                className="after:absolute after:inset-0 after:rounded-lg group-hover:text-primary"
              >
                {project.title}
              </a>
            ) : (
              project.title
            )}
          </h4>
          {project.year && (
            <span
              className={cn(
                "font-mono text-xs tabular-nums",
                isNew ? "text-primary" : "text-dim",
              )}
            >
              {project.year}
            </span>
          )}
        </div>
        <p className="mt-2 line-clamp-3 max-w-[68ch] text-[15px] leading-relaxed text-muted-foreground sm:line-clamp-2">
          {project.description}
        </p>
        <ul className="mt-3 flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <li
              key={tag}
              className="rounded border border-line px-1.5 py-0.5 font-mono text-[11px] text-muted-foreground"
            >
              {tag}
            </li>
          ))}
        </ul>
      </div>
      {project.projectUrl && (
        <ArrowUpRight
          className="hidden h-5 w-5 text-dim transition-[color,transform] duration-200 ease-out-expo group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary sm:block"
          aria-hidden="true"
        />
      )}
    </article>
  );
}

function FlagshipProject({ project, ui }: FlagshipProjectProps) {
  const external = project.projectUrl?.startsWith("http");
  return (
    <article
      id={projectAnchor(project.title)}
      aria-labelledby="work-flagship"
      className="group relative mt-10 grid grid-cols-1 gap-6 rounded-2xl border border-accent/40 bg-panel p-6 sm:grid-cols-[7rem_minmax(0,1fr)_auto] sm:gap-8 sm:p-8"
    >
      <div className="relative h-20 w-20 overflow-hidden rounded-xl border border-line bg-background sm:h-28 sm:w-28">
        {project.imageUrl && (
          <Image
            src={project.imageUrl}
            alt=""
            fill
            sizes="112px"
            className="object-contain p-2"
          />
        )}
      </div>
      <div className="min-w-0">
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-primary">
          {ui.flagship}
          {project.layer && (
            <span className="text-dim"> · {ui.layers[project.layer]}</span>
          )}
        </p>
        <h3
          id="work-flagship"
          className="mt-2 text-3xl font-semibold leading-tight tracking-display md:text-4xl"
        >
          {project.projectUrl ? (
            <a
              href={project.projectUrl}
              {...(external && {
                target: "_blank",
                rel: "noopener noreferrer",
              })}
              data-track={`Project: ${project.title}`}
              className="after:absolute after:inset-0 after:rounded-2xl group-hover:text-primary"
            >
              {project.title}
            </a>
          ) : (
            project.title
          )}
          {project.year && (
            <span className="ml-3 align-middle font-mono text-sm font-normal tabular-nums text-dim">
              {project.year}
            </span>
          )}
        </h3>
        <p className="mt-4 max-w-[68ch] text-base leading-relaxed text-muted-foreground md:text-[17px]">
          {project.description}
        </p>
        <ul className="mt-4 flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <li
              key={tag}
              className="rounded border border-line px-1.5 py-0.5 font-mono text-[11px] text-muted-foreground"
            >
              {tag}
            </li>
          ))}
        </ul>
      </div>
      {project.projectUrl && (
        <ArrowUpRight
          className="hidden h-6 w-6 text-primary transition-transform duration-200 ease-out-expo group-hover:-translate-y-0.5 group-hover:translate-x-0.5 sm:block"
          aria-hidden="true"
        />
      )}
    </article>
  );
}

export function Projects({ projects, ui }: ProjectsProps) {
  if (projects.length === 0) return null;
  const flagship = projects.find((p) => p.flagship);
  const groups = groupProjectsByLayer(projects.filter((p) => !p.flagship));
  const newest = latestYear(projects);

  return (
    <section
      id="work"
      aria-labelledby="work-title"
      className="reveal container py-16 md:py-24"
    >
      <h2
        id="work-title"
        className="border-b border-line pb-6 text-[2rem] font-semibold leading-tight tracking-display md:text-5xl"
      >
        {ui.workByLayer}
      </h2>
      {flagship && <FlagshipProject project={flagship} ui={ui} />}
      {groups.map((group) => (
        <section
          key={group.layer}
          aria-labelledby={`work-${group.layer}`}
          className="grid grid-cols-1 gap-2 border-b border-line pt-10 lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-12"
        >
          <div className="lg:sticky lg:top-24 lg:self-start">
            <h3
              id={`work-${group.layer}`}
              className="text-xl font-semibold tracking-tight"
            >
              {ui.layers[group.layer]}
            </h3>
            <p className="label-mono mt-2 tabular-nums">
              {ui.map.nodes}: {group.projects.length}
            </p>
          </div>
          <ul className="divide-y divide-line">
            {group.projects.map((project) => (
              <li key={project.title}>
                <ProjectRow project={project} isNew={project.year === newest} />
              </li>
            ))}
          </ul>
        </section>
      ))}
    </section>
  );
}
