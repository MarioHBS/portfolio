import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

// Conteúdo real: todo projeto de `content/projects/`, na ordem de `order`. Quais precisam existir é
// assunto de `tests/unit/content-real.test.ts`.
const PROJECTS = join("content", "projects");

export type RealProject = { slug: string; title: string; areas: string[]; hidden: boolean; featured: boolean; order: number };

function field(raw: string, key: string): string {
  const match = new RegExp(`^${key}: (.*)$`, "m").exec(raw);
  return (match?.[1] ?? "").trim();
}

export function realProjects(locale: "pt-BR" | "en" | "eo"): RealProject[] {
  return readdirSync(PROJECTS, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map(({ name: slug }) => {
      const raw = readFileSync(join(PROJECTS, slug, `${locale}.mdx`), "utf8");
      return {
        slug,
        title: field(raw, "title"),
        areas: field(raw, "areas").replace(/[[\]]/g, "").split(",").map((area) => area.trim()),
        hidden: field(raw, "hideWhenConservative") === "true",
        featured: field(raw, "featured") === "true",
        order: Number(field(raw, "order")),
      };
    })
    .sort((a, b) => a.order - b.order);
}
