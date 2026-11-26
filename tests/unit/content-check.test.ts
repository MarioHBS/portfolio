import { cpSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";
import { afterEach, describe, expect, it } from "vitest";
import { checkContent } from "@/content/check";
import { loadProjects } from "@/content/load";
import { editJson, FIXTURE_CONTENT, FIXTURE_PUBLIC, makeTree, type Tree } from "./helpers/content-tree";

let tree: Tree;

function fresh(): Tree {
  tree = makeTree();
  return tree;
}

function check(): Promise<string[]> {
  return checkContent({ contentDir: tree.contentDir, publicDir: tree.publicDir });
}

/** Passa se algum problema contém todos os trechos. */
function expectProblem(problems: string[], ...parts: string[]): void {
  expect(
    problems.some((problem) => parts.every((part) => problem.includes(part))),
    `esperava um problema com ${JSON.stringify(parts)}, mas veio:\n${problems.join("\n")}`,
  ).toBe(true);
}

afterEach(() => tree?.cleanup());

describe("checkContent: fixture válida", () => {
  it("não acusa nada", async () => {
    expect(await checkContent({ contentDir: FIXTURE_CONTENT, publicDir: FIXTURE_PUBLIC })).toEqual([]);
  });
});

describe("checkContent: projetos", () => {
  it("acusa a falta de en.mdx", async () => {
    fresh();
    rmSync(path.join(tree.contentDir, "projects/exemplo-destaque/en.mdx"));
    expectProblem(await check(), "content/projects/exemplo-destaque/en.mdx", "arquivo não existe");
  });

  it("acusa arquivo extra na pasta e não entra nos passos seguintes", async () => {
    fresh();
    writeFileSync(path.join(tree.contentDir, "projects/exemplo-destaque/fr.mdx"), "x");
    tree.edit("projects/exemplo-destaque/en.mdx", (text) => text.replace("type: produto", "type: hobby"));
    const problems = await check();
    expectProblem(problems, "projects/exemplo-destaque/fr.mdx", "entrada inesperada");
    expect(problems.some((problem) => problem.includes("type"))).toBe(false);
  });

  it("acusa subpasta e arquivo de sistema dentro da pasta do projeto", async () => {
    fresh();
    mkdirSync(path.join(tree.contentDir, "projects/exemplo-secundario/imagens"));
    writeFileSync(path.join(tree.contentDir, "projects/exemplo-secundario/Thumbs.db"), "x");
    const problems = await check();
    expectProblem(problems, "exemplo-secundario/imagens", "entrada inesperada");
    expectProblem(problems, "exemplo-secundario/Thumbs.db", "entrada inesperada");
  });

  it("acusa pasta com nome que não é slug", async () => {
    fresh();
    cpSync(path.join(tree.contentDir, "projects/exemplo-secundario"), path.join(tree.contentDir, "projects/Nome_Ruim"), {
      recursive: true,
    });
    expectProblem(await check(), "content/projects/Nome_Ruim", "slug válido");
  });

  it("ignora arquivo solto e .gitkeep em content/projects", async () => {
    fresh();
    writeFileSync(path.join(tree.contentDir, "projects/.gitkeep"), "");
    writeFileSync(path.join(tree.contentDir, "projects/LEIAME.txt"), "x");
    expect(await check()).toEqual([]);
  });

  it("acusa erro de esquema com o arquivo e o campo", async () => {
    fresh();
    tree.edit("projects/exemplo-destaque/en.mdx", (text) => text.replace("type: produto", "type: hobby"));
    expectProblem(await check(), "content/projects/exemplo-destaque/en.mdx", "type:");
  });

  it("acusa campo não traduzível diferente entre idiomas (areas)", async () => {
    fresh();
    tree.edit("projects/exemplo-destaque/en.mdx", (text) => text.replace("areas: [web, backend-dados]", "areas: [web]"));
    expectProblem(await check(), "exemplo-destaque/en.mdx", '"areas" difere de pt-BR.mdx');
  });

  it("acusa largura de captura diferente entre idiomas", async () => {
    fresh();
    tree.edit("projects/exemplo-destaque/en.mdx", (text) => text.replace("width: 1280", "width: 1000"));
    expectProblem(await check(), "exemplo-destaque/en.mdx", '"screenshots" difere');
  });

  it("acusa alt ausente em um idioma", async () => {
    fresh();
    tree.edit("projects/exemplo-destaque/en.mdx", (text) => text.replace(/\n {4}alt: .*\n/, "\n"));
    expectProblem(await check(), "exemplo-destaque/en.mdx", "screenshots.0.alt");
  });

  it("acusa corpo com 6 e com 8 seções", async () => {
    fresh();
    tree.edit("projects/exemplo-destaque/pt-BR.mdx", (text) => text.slice(0, text.indexOf("## O que faria")));
    tree.edit("projects/exemplo-destaque/en.mdx", (text) => `${text}\n## Extra\n\nTexto.\n`);
    const problems = await check();
    expectProblem(problems, "exemplo-destaque/pt-BR.mdx", "exatamente 7", "(tem 6)");
    expectProblem(problems, "exemplo-destaque/en.mdx", "exatamente 7", "(tem 8)");
  });

  it("não conta o ## de dentro de bloco de código (a fixture tem 7 seções)", async () => {
    expect(await checkContent({ contentDir: FIXTURE_CONTENT, publicDir: FIXTURE_PUBLIC })).toEqual([]);
  });

  it("acusa título # no corpo", async () => {
    fresh();
    tree.edit("projects/exemplo-destaque/pt-BR.mdx", (text) => `${text}\n# Título solto\n`);
    expectProblem(await check(), "exemplo-destaque/pt-BR.mdx", "título `#`");
  });

  it("acusa import e export no corpo", async () => {
    fresh();
    tree.edit("projects/exemplo-destaque/pt-BR.mdx", (text) => `${text}\nimport Foo from "./foo"\n`);
    tree.edit("projects/exemplo-destaque/en.mdx", (text) => `${text}\nexport const a = 1\n`);
    const problems = await check();
    expectProblem(problems, "exemplo-destaque/pt-BR.mdx", "import nem export");
    expectProblem(problems, "exemplo-destaque/en.mdx", "import nem export");
  });

  it("acusa MDX malformado", async () => {
    fresh();
    tree.edit("projects/exemplo-destaque/pt-BR.mdx", (text) => `${text}\n<Aberto\n`);
    expectProblem(await check(), "exemplo-destaque/pt-BR.mdx", "MDX inválido");
  });

  it("acusa hideWhenConservative diferente entre idiomas", async () => {
    fresh();
    tree.edit("projects/exemplo-ia/en.mdx", (text) => text.replace("hideWhenConservative: true\n", ""));
    expectProblem(await check(), "exemplo-ia/en.mdx", '"hideWhenConservative" difere de pt-BR.mdx');
  });

  it("acusa corpo em projeto que não é destaque", async () => {
    fresh();
    tree.edit("projects/exemplo-secundario/pt-BR.mdx", (text) => `${text}\nTexto que não deveria estar aqui.\n`);
    expectProblem(await check(), "exemplo-secundario/pt-BR.mdx", "corpo precisa ficar vazio");
  });

  it("acusa captura que não existe em public/", async () => {
    fresh();
    rmSync(path.join(tree.publicDir, "projects/exemplo-destaque/captura.svg"));
    expectProblem(await check(), "exemplo-destaque/pt-BR.mdx", "captura.svg", "não existe");
  });

  it("acusa captura com o slug de outra pasta", async () => {
    fresh();
    for (const file of ["pt-BR.mdx", "en.mdx"]) {
      tree.edit(`projects/exemplo-destaque/${file}`, (text) =>
        text.replace("/projects/exemplo-destaque/captura.svg", "/projects/outro/captura.svg"),
      );
    }
    expectProblem(await check(), "exemplo-destaque/pt-BR.mdx", "deveria estar em /projects/exemplo-destaque/");
  });

  it("acrescentar um projeto não exige mudança em código: só os dois arquivos", async () => {
    fresh();
    const novo = path.join(tree.contentDir, "projects/terceiro-projeto");
    mkdirSync(novo);
    for (const file of ["pt-BR.mdx", "en.mdx"]) {
      cpSync(path.join(tree.contentDir, "projects/exemplo-secundario", file), path.join(novo, file));
    }
    expect(await check()).toEqual([]);
    expect((await loadProjects("pt", { contentDir: tree.contentDir })).map((project) => project.slug)).toEqual([
      "exemplo-destaque",
      "exemplo-ia",
      "exemplo-secundario",
      "terceiro-projeto",
    ]);
  });
});

describe("checkContent: site", () => {
  it("acusa chave a menos no en.json", async () => {
    fresh();
    editJson(tree, "site/en.json", (site) => delete site.about.method.aiStatement);
    expectProblem(await check(), "content/site/en.json", "about.method.aiStatement: só em A");
  });

  it("acusa timeline de comprimento diferente", async () => {
    fresh();
    editJson(tree, "site/en.json", (site) => (site.about.timeline = []));
    expectProblem(await check(), "content/site/en.json", "about.timeline: comprimento 1 ≠ 0");
  });

  it("acusa github diferente entre idiomas", async () => {
    fresh();
    editJson(tree, "site/en.json", (site) => (site.contact.github = "https://github.com/Outro"));
    expectProblem(await check(), "content/site/en.json", '"contact.github" difere');
  });

  it("acusa evidence para projeto que não existe", async () => {
    fresh();
    for (const file of ["pt-BR.json", "en.json"]) {
      editJson(tree, `site/${file}`, (site) => (site.about.stack[0].items[0].evidence = ["nao-existe"]));
    }
    expectProblem(await check(), "content/site/pt-BR.json", 'cita o projeto "nao-existe"');
  });

  it("acusa JSON inválido, arquivo ausente e arquivo extra", async () => {
    fresh();
    tree.edit("site/pt-BR.json", () => "{ quebrado");
    rmSync(path.join(tree.contentDir, "site/en.json"));
    writeFileSync(path.join(tree.contentDir, "site/fr.json"), "{}");
    const problems = await check();
    expectProblem(problems, "content/site/pt-BR.json", "JSON inválido");
    expectProblem(problems, "content/site/en.json", "arquivo não existe");
    expectProblem(problems, "content/site/fr.json", "entrada inesperada");
  });

  it("não lança quando as pastas não existem: lista o problema", async () => {
    fresh();
    rmSync(path.join(tree.contentDir, "site"), { recursive: true });
    rmSync(path.join(tree.contentDir, "projects"), { recursive: true });
    const problems = await check();
    expectProblem(problems, "content/projects", "pasta não existe");
    expectProblem(problems, "content/site", "pasta não existe");
    expect(await checkContent({ contentDir: path.join(tree.contentDir, "nada"), publicDir: tree.publicDir })).toEqual([
      "nada: pasta não existe",
    ]);
  });
});

describe("conteúdo real (content/)", () => {
  it("é válido", async () => {
    expect(await checkContent({ contentDir: "content", publicDir: "public" })).toEqual([]);
  });
});
