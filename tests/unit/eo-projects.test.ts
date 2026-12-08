import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { loadProject } from "@/content/load";

// Limites de cada estudo de caso em Esperanto, por projeto: o esquema limita title, summary e alt;
// o corpo tem 7 seções e de 250 a 600 palavras, contadas como em content-real.test.ts.
const PROJECTS = path.join("content", "projects");
// Só os destaques têm corpo; as linhas de tabela não.
const slugs = readdirSync(PROJECTS).filter((slug) => {
  const file = path.join(PROJECTS, slug, "eo.mdx");
  return existsSync(file) && /^featured: true$/m.test(readFileSync(file, "utf8"));
});

describe("estudos de caso em Esperanto", () => {
  it.each(slugs)("%s: dentro do esquema, com 7 seções e de 250 a 600 palavras", async (slug) => {
    const { body } = await loadProject(slug, "eo");
    const prose = body.replace(/<Diagram[\s\S]*?<\/Diagram>/g, " ");
    const words = prose.split(/\s+/).filter((word) => /[\p{L}\p{N}]/u.test(word)).length;
    expect(body.match(/^## /gm)).toHaveLength(7);
    expect(words).toBeGreaterThanOrEqual(250);
    expect(words).toBeLessThanOrEqual(600);
  });
});
