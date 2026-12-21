import Image from "next/image";
import type { CSSProperties } from "react";
import type { Project, ProjectLayer } from "@/lib/i18n/content-loader";
import type { UiStrings } from "@/lib/i18n/translations";
import { cn } from "@/lib/utils";
import { groupProjectsByLayer, latestYear, projectAnchor } from "./layers";
import styles from "./system-map.module.css";

interface SystemMapProps {
  className?: string;
  projects: Project[];
  ui: UiStrings;
  name: string;
  photo: string;
  role: string;
}

interface Wire {
  d: string;
  start: [number, number];
}

// Desktop wiring in a fixed 640x136 box centred on the core row: y=0 is the top
// regions' bottom edge, y=40/96 the core's top/bottom, y=136 the bottom regions' top.
// Each region sends a bundle of wires from its inner edge into the core; regions are
// at least 318px wide at xl, so starts stay within +-280px of centre.
const BOX_W = 640;
const BOX_H = 136;
const STARTS = [60, 170, 280];
const ENDS = [28, 52, 76];

// Grid slot decides the side: 0 top-left, 1 top-right, 2 bottom-left, 3 bottom-right.
function bundle(slot: number): Wire[] {
  const left = slot % 2 === 0;
  const top = slot < 2;
  const cx = BOX_W / 2;
  return STARTS.map((s, k) => {
    const x0 = left ? cx - s : cx + s;
    const x1 = left ? cx - ENDS[k] : cx + ENDS[k];
    const [y0, ya, yb, y1] = top ? [0, 24, 16, 40] : [BOX_H, 112, 120, 96];
    return {
      d: `M${x0} ${y0} C${x0} ${ya} ${x1} ${yb} ${x1} ${y1}`,
      start: [x0, y0],
    };
  });
}

type Vars = CSSProperties & Record<`--${string}`, string>;

export function SystemMap({
  projects,
  ui,
  name,
  photo,
  role,
  className,
}: SystemMapProps) {
  const groups = groupProjectsByLayer(projects);
  const wires = groups.map((g, slot) => ({
    layer: g.layer,
    wires: bundle(slot),
  }));
  const newest = latestYear(projects);
  const filters: Array<"all" | ProjectLayer> = [
    "all",
    ...groups.map((g) => g.layer),
  ];
  let nodeIndex = 0;

  return (
    <section
      aria-labelledby="map-title"
      className={cn(
        styles.panel,
        "relative min-w-0 rounded-xl border border-line bg-panel shadow-[0_30px_80px_-40px_rgb(0_0_0/0.7)]",
        className,
      )}
    >
      <div className="flex min-h-11 flex-wrap items-center gap-x-3 gap-y-2 rounded-t-xl border-b border-line px-3 py-2">
        <h2
          id="map-title"
          className="font-mono text-[11.5px] text-muted-foreground"
        >
          {ui.map.title}
        </h2>
        {/* Phones get the simplified layer list, so filtering starts at md. */}
        <fieldset className="hidden min-w-0 gap-1.5 overflow-x-auto md:flex">
          <legend className="sr-only">{ui.map.filter}</legend>
          {filters.map((f) => (
            <span key={f} className="contents">
              <input
                type="radio"
                name="map-layer"
                id={`map-layer-${f}`}
                value={f}
                defaultChecked={f === "all"}
                className={cn("sr-only", styles.radio)}
              />
              <label htmlFor={`map-layer-${f}`} className={styles.chip}>
                {ui.layers[f]}
              </label>
            </span>
          ))}
        </fieldset>
        <div className="ml-auto flex items-center gap-3 font-mono text-[11px] text-muted-foreground">
          <span className="tabular-nums">
            {ui.map.nodes}: {projects.length}
          </span>
          <span className="flex items-center gap-1.5 text-foreground">
            <span className="live-dot" aria-hidden="true" />
            {ui.updated} {newest}
          </span>
        </div>
      </div>

      <div
        className={cn(
          styles.area,
          "relative grid grid-cols-1 gap-3 rounded-b-xl py-4 pl-10 pr-4 xl:grid-cols-2 xl:grid-rows-[auto_auto_auto] xl:p-5",
        )}
      >
        <span className={cn(styles.rail, "xl:hidden")} aria-hidden="true" />

        {groups.map((group, groupIndex) => {
          const region = (
            <div
              key={group.layer}
              data-layer={group.layer}
              className={cn(
                styles.region,
                "animate-fade rounded-xl border border-line bg-background/80 p-3.5 focus-within:z-20 hover:z-20",
                // Regions hug their content and sit against the core row.
                groupIndex < 2 ? "xl:self-end" : "xl:self-start",
              )}
              style={{ animationDelay: `${0.35 + groupIndex * 0.08}s` }}
            >
              <h3 className="label-mono mb-2.5 flex justify-between gap-3 text-muted-foreground md:mb-3">
                {ui.layers[group.layer]}
                <span className="tabular-nums text-dim">
                  {group.projects.length}
                </span>
              </h3>
              {/* Phones: one swipeable row of nodes per layer; md+: wrapped cluster. */}
              <ul className="-mr-3.5 flex gap-1.5 overflow-x-auto pr-3.5 [mask-image:linear-gradient(90deg,#000_80%,transparent)] [scrollbar-width:none] md:mr-0 md:flex-wrap md:overflow-visible md:pr-0 md:[mask-image:none]">
                {group.projects.map((project) => {
                  const i = nodeIndex++;
                  const isNew = project.year === newest;
                  const style: Vars = {
                    animationDelay: `${0.45 + i * 0.035}s`,
                    "--beat": `${(i * 0.23).toFixed(2)}s`,
                  };
                  return (
                    <li
                      key={project.title}
                      className="relative shrink-0 animate-pop focus-within:z-20 hover:z-20"
                      style={style}
                    >
                      <a
                        href={`#${projectAnchor(project.title)}`}
                        className={styles.node}
                        data-new={isNew ? "" : undefined}
                        data-flagship={project.flagship ? "" : undefined}
                      >
                        {project.title}
                        <span
                          className={
                            project.flagship
                              ? "font-mono text-[10.5px] font-normal text-primary"
                              : "hidden font-mono text-[10.5px] font-normal text-dim md:inline"
                          }
                        >
                          {[
                            project.flagship ? ui.flagship : project.year,
                            project.tags[0],
                          ]
                            .filter(Boolean)
                            .join(" · ")}
                        </span>
                        <span className={styles.tip} aria-hidden="true">
                          {project.tags.slice(0, 4).map((tag) => (
                            <span
                              key={tag}
                              className="rounded bg-panel px-1.5 py-0.5 font-mono text-[10.5px] text-foreground"
                            >
                              {tag}
                            </span>
                          ))}
                        </span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          );

          if (groupIndex !== 1) return region;
          // Core sits between the top and bottom rows on desktop, first on mobile.
          return [
            region,
            <div
              key="core"
              className="relative -order-1 flex items-center xl:order-none xl:col-span-2 xl:h-28 xl:justify-center"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-3 left-1/2 hidden h-[136px] w-[640px] -translate-x-1/2 xl:block"
              >
                <svg
                  aria-hidden="true"
                  className="absolute inset-0 overflow-visible"
                  width={BOX_W}
                  height={BOX_H}
                  viewBox={`0 0 ${BOX_W} ${BOX_H}`}
                >
                  {wires.flatMap(({ layer, wires: ws }, k) =>
                    ws.map((w, j) => (
                      <path
                        key={`${layer}-${w.d}`}
                        data-layer={layer}
                        className={styles.edge}
                        pathLength={1}
                        d={w.d}
                        style={
                          { "--d": `${0.2 + k * 0.08 + j * 0.05}s` } as Vars
                        }
                      />
                    )),
                  )}
                  {wires.flatMap(({ layer, wires: ws }) =>
                    ws.map((w) => (
                      <circle
                        key={`${layer}-${w.d}`}
                        className={styles.port}
                        cx={w.start[0]}
                        cy={w.start[1]}
                        r="3"
                      />
                    )),
                  )}
                </svg>
                {wires.flatMap(({ layer, wires: ws }, k) =>
                  ws.map((w, j) => {
                    const t = 2.6 + ((k + j) % 3) * 0.4;
                    return (
                      <span
                        key={`${layer}-${w.d}`}
                        data-layer={layer}
                        className="packet"
                        style={
                          {
                            offsetPath: `path('${w.d}')`,
                            "--t": `${t}s`,
                            "--d": `${1.2 + k * 0.35 + j * 0.9}s`,
                          } as Vars
                        }
                      />
                    );
                  }),
                )}
              </div>
              {/* CTA trace enters the panel here and runs under the core (desktop). */}
              <span
                aria-hidden="true"
                className={cn(
                  styles.wire,
                  styles.busOnly,
                  "absolute -left-[45px] right-1/2 top-1/2",
                )}
              />
              <div
                className={cn(
                  styles.core,
                  "relative z-10 flex items-center gap-3 rounded-xl border border-accent/50 bg-background py-2.5 pl-2.5 pr-4 shadow-[0_18px_50px_-24px_hsl(var(--accent)/0.45)]",
                )}
              >
                <Image
                  src={photo}
                  alt=""
                  width={44}
                  height={44}
                  sizes="44px"
                  className="h-11 w-11 shrink-0 rounded-lg object-cover ring-1 ring-accent/60"
                />
                <span>
                  <span className="block text-sm font-semibold tracking-tight">
                    {name}
                  </span>
                  <span className="block font-mono text-[10.5px] uppercase tracking-[0.06em] text-primary">
                    {role}
                  </span>
                </span>
              </div>
            </div>,
          ];
        })}

        <p className="font-mono text-[10.5px] text-dim xl:col-span-2 xl:text-right">
          <span className="[@media(hover:none)]:hidden">
            {ui.map.captionHover}
          </span>
          <span className="hidden [@media(hover:none)]:inline">
            {ui.map.captionTap}
          </span>
        </p>
      </div>
    </section>
  );
}
