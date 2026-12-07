import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

// Conteúdo real (etapa 005, spec §4.1): os 5 destaques na ordem de `order`. Os que existem em
// `content/projects/` são os esperados; `tests/unit/content-real.test.ts` é quem exige os 5.
const ORDER = ["antologias-bilo", "app-60-conexao-babacu", "fiado", "hub-gestao-projetos", "sddkit"];

export type RealProject = { slug: string; title: string; areas: string[]; hidden: boolean };

function field(raw: string, key: string): string {
  const match = new RegExp(`^${key}: (.*)$`, "m").exec(raw);
  return (match?.[1] ?? "").trim();
}

export function realProjects(locale: "pt-BR" | "en" | "eo"): RealProject[] {
  return ORDER.filter((slug) => existsSync(join("content", "projects", slug))).map((slug) => {
    const raw = readFileSync(join("content", "projects", slug, `${locale}.mdx`), "utf8");
    return {
      slug,
      title: field(raw, "title"),
      areas: field(raw, "areas").replace(/[[\]]/g, "").split(",").map((area) => area.trim()),
      hidden: field(raw, "hideWhenConservative") === "true",
    };
  });
}
