import {
  type Project,
  type ProjectLayer,
  projectLayers,
} from "@/lib/i18n/content-loader";

export interface LayerGroup {
  layer: ProjectLayer;
  projects: Project[];
}

// Stable in-page anchor for a project row: "Kefken Ahşap" -> "p-kefken-ahsap".
export function projectAnchor(title: string): string {
  const slug = title
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  return `p-${slug}`;
}

// Layer order from projectLayers, flagship then newest first inside each layer; empty layers dropped.
export function groupProjectsByLayer(projects: Project[]): LayerGroup[] {
  return projectLayers
    .map((layer) => ({
      layer,
      projects: projects
        .filter((p) => p.layer === layer)
        .sort(
          (a, b) =>
            Number(b.flagship ?? false) - Number(a.flagship ?? false) ||
            Number(b.year ?? 0) - Number(a.year ?? 0),
        ),
    }))
    .filter((group) => group.projects.length > 0);
}

export function latestYear(projects: Project[]): string {
  return String(Math.max(...projects.map((p) => Number(p.year ?? 0))));
}
