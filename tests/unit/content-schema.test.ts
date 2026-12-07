// Os testes mexem em objetos de formato livre: `any` é o jeito mais curto de alterar um campo aninhado.
/* eslint-disable @typescript-eslint/no-explicit-any */
import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { formatZodIssues, splitFrontmatter } from "@/content/frontmatter";
import { AREAS, PROJECT_TYPES, projectFrontmatterSchema, siteSchema } from "@/content/schema";
import * as taxonomy from "@/content/taxonomy";
import { MESSAGES_FILE, routing } from "@/i18n/routing";
import { FIXTURE_CONTENT } from "./helpers/content-tree";

const FILE_NAMES = routing.locales.map((locale) => MESSAGES_FILE[locale]);

function fixtureFrontmatter(slug: string, file: string): Record<string, any> {
  const raw = readFileSync(path.join(FIXTURE_CONTENT, "projects", slug, file), "utf8");
  return structuredClone(splitFrontmatter(raw, file).data) as Record<string, any>;
}

function fixtureSite(file: string): Record<string, any> {
  return JSON.parse(readFileSync(path.join(FIXTURE_CONTENT, "site", file), "utf8"));
}

/** Campos citados nos erros de um objeto; vazio quando o objeto é aceito. */
function errorFields(schema: typeof projectFrontmatterSchema | typeof siteSchema, value: unknown): string[] {
  const result = schema.safeParse(value);
  return result.success ? [] : formatZodIssues(result.error).map((line) => line.split(":")[0]);
}

describe("projectFrontmatterSchema", () => {
  it("aceita o front matter dos projetos da fixture, em todos os idiomas", () => {
    for (const slug of ["exemplo-destaque", "exemplo-ia", "exemplo-secundario"]) {
      for (const file of FILE_NAMES.map((name) => `${name}.mdx`)) {
        expect(errorFields(projectFrontmatterSchema, fixtureFrontmatter(slug, file)), `${slug}/${file}`).toEqual([]);
      }
    }
  });

  const cases: [string, (fm: Record<string, any>) => void, string][] = [
    ["chave desconhecida no topo", (fm) => (fm.extra = 1), "extra"],
    ["chave desconhecida em links", (fm) => (fm.links.live = "https://example.com"), "links.live"],
    ["chave desconhecida em screenshots[]", (fm) => (fm.screenshots[0].legenda = "x"), "screenshots.0.legenda"],
    ["chave desconhecida em period", (fm) => (fm.period.mes = 1), "period.mes"],
    ["área fora do enum", (fm) => (fm.areas = ["web", "games"]), "areas.1"],
    ["type fora do enum", (fm) => (fm.type = "hobby"), "type"],
    ["areas vazia", (fm) => (fm.areas = []), "areas"],
    ["areas repetida", (fm) => (fm.areas = ["web", "web"]), "areas"],
    ["URL http://", (fm) => (fm.links.code = "http://example.com"), "links.code"],
    ["destaque sem capturas", (fm) => (fm.screenshots = []), "screenshots"],
    ["period.end antes de start", (fm) => (fm.period = { start: 2025, end: 2024 }), "period.end"],
    ["src fora do padrão", (fm) => (fm.screenshots[0].src = "captura.svg"), "screenshots.0.src"],
    ["src com extensão não permitida", (fm) => (fm.screenshots[0].src = "/projects/x/a.gif"), "screenshots.0.src"],
    ["title vazio", (fm) => (fm.title = "   "), "title"],
    ["summary com mais de 280 caracteres", (fm) => (fm.summary = "a".repeat(281)), "summary"],
    ["order 0", (fm) => (fm.order = 0), "order"],
    ["stack vazia", (fm) => (fm.stack = []), "stack"],
    ["alt vazio", (fm) => (fm.screenshots[0].alt = ""), "screenshots.0.alt"],
    ["hideWhenConservative que não é booleano", (fm) => (fm.hideWhenConservative = "sim"), "hideWhenConservative"],
    ["width negativo", (fm) => (fm.screenshots[0].width = -1), "screenshots.0.width"],
  ];

  it.each(cases)("rejeita %s", (_name, mutate, field) => {
    const fm = fixtureFrontmatter("exemplo-destaque", "pt-BR.mdx");
    mutate(fm);
    expect(errorFields(projectFrontmatterSchema, fm)).toContain(field);
  });

  it("aceita um projeto que não é destaque sem capturas e com links vazios", () => {
    const fm = fixtureFrontmatter("exemplo-secundario", "pt-BR.mdx");
    fm.links = {};
    expect(fm.screenshots).toEqual([]);
    expect(errorFields(projectFrontmatterSchema, fm)).toEqual([]);
  });
});

describe("taxonomia", () => {
  it("schema.ts reexporta as áreas e os tipos de taxonomy.ts", () => {
    expect(AREAS).toBe(taxonomy.AREAS);
    expect(PROJECT_TYPES).toBe(taxonomy.PROJECT_TYPES);
  });

  it("taxonomy.ts não importa nada (o cliente a importa, e o zod iria junto para o JavaScript dele)", () => {
    const source = readFileSync(path.join("src", "content", "taxonomy.ts"), "utf8");
    expect(source).not.toMatch(/^\s*(import|export .* from)\b/m);
    expect(source).not.toMatch(/["']zod["']/);
  });
});

describe("siteSchema", () => {
  it("aceita os JSON da fixture e os reais, em todos os idiomas", () => {
    for (const file of FILE_NAMES.map((name) => `${name}.json`)) {
      expect(errorFields(siteSchema, fixtureSite(file)), file).toEqual([]);
      const real = JSON.parse(readFileSync(path.join("content", "site", file), "utf8"));
      expect(errorFields(siteSchema, real), `real ${file}`).toEqual([]);
    }
  });

  const cases: [string, (site: Record<string, any>) => void, string][] = [
    ["sem home.name", (site) => delete site.home.name, "home.name"],
    ["github com http://", (site) => (site.contact.github = "http://github.com/x"), "contact.github"],
    ["chave desconhecida no topo", (site) => (site.extra = 1), "extra"],
    ["chave desconhecida em contact", (site) => (site.contact.telefone = "1"), "contact.telefone"],
    ["chave desconhecida em item de timeline", (site) => (site.about.timeline[0].ano = 1), "about.timeline.0.ano"],
    ["email sem domain", (site) => delete site.contact.email.domain, "contact.email.domain"],
    ["email com user fora do formato", (site) => (site.contact.email.user = "nome com espaço"), "contact.email.user"],
    ["email com domain sem TLD", (site) => (site.contact.email.domain = "localhost"), "contact.email.domain"],
    ["email com acento", (site) => (site.contact.email.user = "nomé"), "contact.email.user"],
    ["área fora do enum em stack", (site) => (site.about.stack[0].area = "games"), "about.stack.0.area"],
    ["evidence que não é slug", (site) => (site.about.stack[0].items[0].evidence = ["Nao Slug"]), "about.stack.0.items.0.evidence.0"],
  ];

  it.each(cases)("rejeita %s", (_name, mutate, field) => {
    const site = fixtureSite("pt-BR.json");
    mutate(site);
    expect(errorFields(siteSchema, site)).toContain(field);
  });
});
