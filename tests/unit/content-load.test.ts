import { mkdirSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";
import { afterEach, describe, expect, it } from "vitest";
import { ContentError } from "@/content/frontmatter";
import { listProjectSlugs, loadProject, loadProjects, loadSite } from "@/content/load";
import { FIXTURE_CONTENT, makeTree, type Tree } from "./helpers/content-tree";

const opts = { contentDir: FIXTURE_CONTENT };
let tree: Tree | undefined;

afterEach(() => {
  tree?.cleanup();
  tree = undefined;
});

describe("listProjectSlugs", () => {
  it("lista as pastas da fixture em ordem alfabética", async () => {
    expect(await listProjectSlugs(opts)).toEqual(["exemplo-destaque", "exemplo-secundario"]);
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
    expect(await listProjectSlugs({ contentDir: tree.contentDir })).toEqual(["exemplo-destaque", "exemplo-secundario"]);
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
    expect(pt.body.startsWith("## Contexto e problema")).toBe(true);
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
      "exemplo-secundario",
    ]);
  });

  it("desempata pelo slug", async () => {
    tree = makeTree();
    for (const file of ["pt-BR.mdx", "en.mdx"]) {
      tree.edit(`projects/exemplo-secundario/${file}`, (text) => text.replace("order: 2", "order: 1"));
    }
    expect((await loadProjects("en", { contentDir: tree.contentDir })).map((project) => project.slug)).toEqual([
      "exemplo-destaque",
      "exemplo-secundario",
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
    expect(pt.home.name).toBe("Mário Henrique Braga Santos");
    expect(pt.home.title).not.toBe(en.home.title);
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
