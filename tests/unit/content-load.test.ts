import { mkdirSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ContentError } from "@/content/frontmatter";
import { listProjectSlugs, loadProject, loadProjects, loadSite } from "@/content/load";
import { splitBody } from "@/content/sections";
import { MESSAGES_FILE, routing } from "@/i18n/routing";
import { FIXTURE_CONTENT, makeTree, type Tree } from "./helpers/content-tree";

const opts = { contentDir: FIXTURE_CONTENT };
let tree: Tree | undefined;

afterEach(() => {
  tree?.cleanup();
  tree = undefined;
  vi.unstubAllEnvs();
});

describe("listProjectSlugs", () => {
  it("lista as pastas da fixture em ordem alfabética", async () => {
    expect(await listProjectSlugs(opts)).toEqual(["exemplo-destaque", "exemplo-ia", "exemplo-secundario"]);
  });

  it("devolve [] quando a pasta projects/ não existe", async () => {
    tree = makeTree();
    rmSync(path.join(tree.contentDir, "projects"), { recursive: true });
    expect(await listProjectSlugs({ contentDir: tree.contentDir })).toEqual([]);
  });

  it("ignora arquivo solto, .gitkeep e pasta de nome inválido", async () => {
    tree = makeTree();
    const projects = path.join(tree.contentDir, "projects");
    writeFileSync(path.join(projects, "solto.txt"), "x");
    writeFileSync(path.join(projects, ".gitkeep"), "");
    mkdirSync(path.join(projects, "Nome_Invalido"));
    mkdirSync(path.join(projects, ".oculta"));
    expect(await listProjectSlugs({ contentDir: tree.contentDir })).toEqual([
      "exemplo-destaque",
      "exemplo-ia",
      "exemplo-secundario",
    ]);
  });
});

describe("loadProject", () => {
  it("devolve o projeto tipado, com slug, idioma e corpo sem o front matter", async () => {
    const pt = await loadProject("exemplo-destaque", "pt", opts);
    expect(pt.slug).toBe("exemplo-destaque");
    expect(pt.locale).toBe("pt");
    expect(pt.title).toBe("Projeto de Exemplo");
    expect(pt.areas).toEqual(["web", "backend-dados"]);
    expect(pt.featured).toBe(true);
    expect(pt.period).toEqual({ start: 2024, end: 2025 });
    expect(pt.screenshots[0]).toMatchObject({ width: 1280, height: 720 });
    const { intro, sections } = splitBody(pt.body);
    expect(intro).toBe("Texto antes da primeira seção.");
    expect(sections[0].startsWith("## Contexto e problema")).toBe(true);
    expect(pt.body).not.toContain("title:");
  });

  it("traz o título de cada idioma", async () => {
    expect((await loadProject("exemplo-destaque", "en", opts)).title).toBe("Example Project");
  });

  it("devolve corpo vazio para o projeto que não é destaque", async () => {
    expect((await loadProject("exemplo-secundario", "pt", opts)).body).toBe("");
  });

  it("dá ContentError com o caminho quando o arquivo não existe", async () => {
    await expect(loadProject("nao-existe", "pt", opts)).rejects.toThrow(ContentError);
    await expect(loadProject("nao-existe", "en", opts)).rejects.toThrow("content/projects/nao-existe/en.mdx: arquivo não existe");
  });

  it("rejeita slug com caminho (não sai da pasta de conteúdo)", async () => {
    await expect(loadProject("../site", "pt", opts)).rejects.toThrow(ContentError);
  });

  it("dá ContentError quando o arquivo é inválido", async () => {
    tree = makeTree();
    tree.edit("projects/exemplo-destaque/en.mdx", (text) => text.replace("type: produto", "type: hobby"));
    await expect(loadProject("exemplo-destaque", "en", { contentDir: tree.contentDir })).rejects.toThrow(
      "projects/exemplo-destaque/en.mdx",
    );
  });
});

describe("loadProjects", () => {
  it("ordena por order", async () => {
    expect((await loadProjects("pt", opts)).map((project) => project.slug)).toEqual([
      "exemplo-destaque",
      "exemplo-ia",
      "exemplo-secundario",
    ]);
  });

  it("desempata pelo slug", async () => {
    tree = makeTree();
    for (const file of routing.locales.map((locale) => `${MESSAGES_FILE[locale]}.mdx`)) {
      tree.edit(`projects/exemplo-secundario/${file}`, (text) => text.replace("order: 3", "order: 1"));
    }
    expect((await loadProjects("en", { contentDir: tree.contentDir })).map((project) => project.slug)).toEqual([
      "exemplo-destaque",
      "exemplo-secundario",
      "exemplo-ia",
    ]);
  });

  it("falha se um projeto estiver quebrado", async () => {
    tree = makeTree();
    tree.edit("projects/exemplo-secundario/pt-BR.mdx", (text) => text.replace("featured: false", "featured: talvez"));
    await expect(loadProjects("pt", { contentDir: tree.contentDir })).rejects.toThrow(ContentError);
  });
});

describe("loadSite", () => {
  it("devolve o conteúdo tipado de cada idioma", async () => {
    const pt = await loadSite("pt", opts);
    const en = await loadSite("en", opts);
    const eo = await loadSite("eo", opts);
    expect(new Set([pt, en, eo].map((site) => site.home.title)).size).toBe(routing.locales.length);
    expect(pt.home.name).toBe("Mário Henrique Braga Santos");
    expect(pt.contact.email).toEqual({ user: "nome", domain: "example.com" });
    expect(pt.about.stack[0].items[0].evidence).toEqual(["exemplo-destaque"]);
  });

  it("dá ContentError para arquivo ausente, JSON inválido e esquema inválido", async () => {
    tree = makeTree();
    const dir = { contentDir: tree.contentDir };
    tree.edit("site/en.json", () => "{ não é json");
    await expect(loadSite("en", dir)).rejects.toThrow("content/site/en.json: JSON inválido");
    tree.edit("site/en.json", () => "{}");
    await expect(loadSite("en", dir)).rejects.toThrow(ContentError);
    rmSync(path.join(tree.contentDir, "site", "en.json"));
    await expect(loadSite("en", dir)).rejects.toThrow("content/site/en.json: arquivo não existe");
  });
});

describe("modo conservador (D-012)", () => {
  it("omite o projeto marcado em loadProjects", async () => {
    const slugs = (await loadProjects("pt", { ...opts, conservative: true })).map((project) => project.slug);
    expect(slugs).toEqual(["exemplo-destaque", "exemplo-secundario"]);
  });

  it("mostra tudo com conservative: false", async () => {
    const slugs = (await loadProjects("pt", { ...opts, conservative: false })).map((project) => project.slug);
    expect(slugs).toContain("exemplo-ia");
  });

  it("loadProject e listProjectSlugs não filtram", async () => {
    expect((await loadProject("exemplo-ia", "pt", { ...opts, conservative: true })).hideWhenConservative).toBe(true);
    expect(await listProjectSlugs({ ...opts, conservative: true })).toContain("exemplo-ia");
  });

  it("loadSite sem a frase sobre IA e sem o slug oculto nas evidências", async () => {
    const normal = await loadSite("pt", { ...opts, conservative: false });
    expect(normal.about.method.aiStatement).toBeTruthy();
    expect(normal.about.stack[1].items[0].evidence).toEqual(["exemplo-ia", "exemplo-secundario"]);

    const conservative = await loadSite("pt", { ...opts, conservative: true });
    expect("aiStatement" in conservative.about.method).toBe(false);
    expect(conservative.about.method.text).toBe(normal.about.method.text);
    expect(conservative.about.stack[1].items[0].evidence).toEqual(["exemplo-secundario"]);
    expect(conservative.about.stack[0].items[0].evidence).toEqual(["exemplo-destaque"]);
  });

  it("sem a opção, vale SITE_CONSERVATIVE_MODE", async () => {
    vi.stubEnv("SITE_CONSERVATIVE_MODE", "true");
    expect((await loadProjects("pt", opts)).map((project) => project.slug)).not.toContain("exemplo-ia");
    vi.stubEnv("SITE_CONSERVATIVE_MODE", "false");
    expect((await loadProjects("pt", opts)).map((project) => project.slug)).toContain("exemplo-ia");
  });

  it("sem contentDir, vale SITE_CONTENT_DIR (relativo ao cwd)", async () => {
    vi.stubEnv("SITE_CONTENT_DIR", "tests/fixtures/content-valid/content");
    vi.stubEnv("SITE_CONSERVATIVE_MODE", "false");
    expect(await listProjectSlugs()).toContain("exemplo-ia");
  });

  it("sobre o conteúdo real: Ficha de 6 itens e frase sobre IA com o modo desligado, sem ela com o modo ligado", async () => {
    vi.stubEnv("SITE_CONSERVATIVE_MODE", "false");
    vi.stubEnv("SITE_CONTENT_DIR", "");
    const expectedLabels = {
      pt: ["Foco", "Stack", "Mobile", "Método", "Local", "Vaga"],
      en: ["Focus", "Stack", "Mobile", "Method", "Location", "Role"],
      eo: ["Fokuso", "Teknologioj", "Mobile", "Metodo", "Loko", "Posteno"],
    } as const;
    for (const locale of routing.locales) {
      const site = await loadSite(locale);
      expect(site.home.facts.map((fact) => fact.label)).toEqual(expectedLabels[locale]);
      expect(site.about.method.aiStatement).toBeTruthy();
      expect("aiStatement" in (await loadSite(locale, { conservative: true })).about.method).toBe(false);
    }
  });
});
