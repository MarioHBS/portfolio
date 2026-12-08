import { cpSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";
import { afterEach, describe, expect, it } from "vitest";
import { checkContent } from "@/content/check";
import { loadProjects } from "@/content/load";
import { MESSAGES_FILE, routing } from "@/i18n/routing";
import { editJson, FIXTURE_CONTENT, FIXTURE_PUBLIC, makeTree, type Tree } from "./helpers/content-tree";

/** Nomes de arquivo por idioma; o primeiro (pt-BR) é a base das comparações. */
const FILE_NAMES = routing.locales.map((locale) => MESSAGES_FILE[locale]);
const MDX_FILES = FILE_NAMES.map((name) => `${name}.mdx`);
const JSON_FILES = FILE_NAMES.map((name) => `${name}.json`);
const TRANSLATIONS = FILE_NAMES.slice(1);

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
  it.each(TRANSLATIONS)("acusa a falta de %s.mdx", async (name) => {
    fresh();
    rmSync(path.join(tree.contentDir, `projects/exemplo-destaque/${name}.mdx`));
    expectProblem(await check(), `content/projects/exemplo-destaque/${name}.mdx`, "arquivo não existe");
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

  it.each(TRANSLATIONS)("acusa campo não traduzível diferente entre idiomas (areas, %s)", async (name) => {
    fresh();
    tree.edit(`projects/exemplo-destaque/${name}.mdx`, (text) => text.replace("areas: [web, backend-dados]", "areas: [web]"));
    expectProblem(await check(), `exemplo-destaque/${name}.mdx`, '"areas" difere de pt-BR.mdx');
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
    for (const file of MDX_FILES) {
      tree.edit(`projects/exemplo-destaque/${file}`, (text) =>
        text.replace("/projects/exemplo-destaque/captura.svg", "/projects/outro/captura.svg"),
      );
    }
    expectProblem(await check(), "exemplo-destaque/pt-BR.mdx", "deveria estar em /projects/exemplo-destaque/");
  });

  it("acrescentar um projeto não exige mudança em código: só um arquivo por idioma", async () => {
    fresh();
    const novo = path.join(tree.contentDir, "projects/terceiro-projeto");
    mkdirSync(novo);
    for (const file of MDX_FILES) {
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

describe("checkContent: corpo do estudo de caso", () => {
  const FILE = "exemplo-destaque/pt-BR.mdx";

  /** Acrescenta um trecho ao fim do corpo (na 7ª seção) de um estudo de caso da cópia temporária. */
  async function checkWith(snippet: string, file = FILE): Promise<string[]> {
    fresh();
    tree.edit(`projects/${file}`, (text) => `${text}\n${snippet}\n`);
    return check();
  }

  const svg = (inner: string) => `<Diagram title="D">\n  <svg>\n    ${inner}\n  </svg>\n</Diagram>`;
  const IMAGE = "imagem no corpo não é permitida";
  const element = (name: string) => `elemento \`<${name}>\` não permitido`;
  const attribute = (name: string) => `atributo \`${name}\` não permitido`;
  const EXPRESSION = "expressões `{…}` não são permitidas";
  const ESM = "import nem export";
  const HEADING = "título só na raiz do corpo";
  const TEXT = "no diagrama, escreva o texto numa linha";
  const TITLE = "`<Diagram>` precisa de `title`";
  const BLOCK = "`<Diagram>` precisa ficar sozinho num bloco";
  const REFERENCE = "use link em linha";
  const FORMAT = "fora dos formatos permitidos";

  const refused: [string, string, string][] = [
    ["imagem Markdown", "![a](/projects/exemplo-destaque/captura.svg)", IMAGE],
    ["imagem por referência", "![a][b]\n\n[b]: https://example.com/a.png", IMAGE],
    ["<img> em JSX", '<img src="https://example.com/a.png" />', IMAGE],
    ["componente desconhecido", "<Foo />", element("Foo")],
    ["<script>", "<script></script>", element("script")],
    ["<iframe>", '<iframe title="x"></iframe>', element("iframe")],
    ["<a> em JSX", '<a href="mailto:a@b.c">x</a>', element("a")],
    ["<a> em JSX para um caminho com idioma", '<a href="/pt/projetos/exemplo-ia/">x</a>', element("a")],
    ["<h2> em JSX", "<h2>x</h2>", element("h2")],
    ["<image> no SVG", svg('<image href="https://example.com/a.png" />'), element("image")],
    ["<video>", '<video src="https://example.com/a.mp4"></video>', element("video")],
    ["<use> no SVG", svg('<use xlinkHref="#a" />'), element("use")],
    ["fragmento", "<>x</>", element("")],
    ["nome com ponto", "<a.b />", element("a.b")],
    ["nome com dois-pontos", "<a:b />", element("a:b")],
    ["elemento SVG com outra caixa", svg('<Rect width="1" />'), element("Rect")],
    ["<rect> fora de um Diagram", '<rect width="1" />', element("rect")],
    ["<svg> fora de um Diagram", "<svg></svg>", element("svg")],
    ["<rect> filho direto do Diagram", '<Diagram title="D">\n  <rect />\n</Diagram>', element("rect")],
    ["<title> filho direto do Diagram", '<Diagram title="D">\n  <title>x</title>\n</Diagram>', element("title")],
    ["Diagram dentro de Diagram", '<Diagram title="D">\n  <Diagram title="E">\n    <svg />\n  </Diagram>\n</Diagram>', element("Diagram")],
    ["atributo style", svg('<rect style="fill: red" />'), attribute("style")],
    ["spread", svg("<rect {...props} />"), attribute("{...props}")],
    ["valor entre chaves", svg("<rect width={1} />"), attribute("width")],
    ["onClick", svg('<rect onClick="x()" />'), attribute("onClick")],
    ["href", svg('<path href="#a" />'), attribute("href")],
    ["xlink:href", svg('<path xlink:href="#a" />'), attribute("xlink:href")],
    ["url() externo", svg('<rect fill="url(https://example.com/a.svg)" />'), attribute("fill")],
    ["URL() em maiúsculas", svg('<rect fill="URL(https://example.com/a.svg)" />'), attribute("fill")],
    ["url( escrito com entidade", svg('<rect fill="&#117;rl(https://example.com/a.svg)" />'), attribute("fill")],
    ["valor com barra invertida", svg('<rect fill="u\\72l(https://example.com/a.svg)" />'), attribute("fill")],
    ["expressão com JSX em bloco", "{<a />}", EXPRESSION],
    ["expressão em linha", "Total: {1 + 1}.", EXPRESSION],
    ["comentário entre chaves", "{/* nota */}", EXPRESSION],
    ["Diagram dentro de título", '## Título <Diagram title="D"><svg /></Diagram>', BLOCK],
    ["export default dentro de Diagram", '<Diagram title="D">\n\nexport default 1\n\n</Diagram>', ESM],
    ["import dentro de Diagram", '<Diagram title="D">\n\nimport Foo from "./foo"\n\n</Diagram>', ESM],
    ["título em citação", "> ## x", HEADING],
    ["título em lista", "- ## y", HEADING],
    ["título dentro de Diagram", '<Diagram title="D">\n\n## x\n\n</Diagram>', HEADING],
    ["rótulo em linha própria", svg("<text>\n      Rótulo\n    </text>"), TEXT],
    ["negrito no diagrama", svg("**x**"), TEXT],
    ["lista no diagrama", svg("- x"), TEXT],
    ["texto solto num Diagram de uma linha", '<Diagram title="D">solto</Diagram>', TEXT],
    ["link permitido dentro do diagrama", svg("[x](/sobre)"), TEXT],
    ["Diagram sem title", "<Diagram>\n  <svg />\n</Diagram>", TITLE],
    ["Diagram com title vazio", '<Diagram title="">\n  <svg />\n</Diagram>', TITLE],
    ["Diagram com title sem valor", "<Diagram title>\n  <svg />\n</Diagram>", TITLE],
    ["Diagram com texto no mesmo parágrafo", 'Veja <Diagram title="D"><svg /></Diagram> acima.', BLOCK],
    ["Diagram dentro de negrito", '**<Diagram title="D"><svg /></Diagram>**', BLOCK],
    ["definição de link", "[ref]: https://example.com", REFERENCE],
    ["link por referência", "[x][ref]\n\n[ref]: https://example.com", REFERENCE],
    ["link http://", "[x](http://example.com)", FORMAT],
    ["link mailto:", "[x](mailto:usuario@dominio)", FORMAT],
    ["link de âncora", "[x](#secao)", FORMAT],
    ["link relativo", "[x](outra/pagina)", FORMAT],
    ["link para arquivo de public/", "[x](/projects/exemplo-destaque/captura.svg)", FORMAT],
    ["link para slug inexistente", "[x](/projetos/nao-existe)", "o projeto não existe"],
    ["link para projeto que não é destaque", "[x](/projetos/exemplo-secundario/)", "não é destaque"],
    ["link de projeto visível para projeto oculto", "[x](/projetos/exemplo-ia)", "oculto no modo conservador"],
  ];

  it.each(refused)("recusa %s", async (_name, snippet, message) => {
    expectProblem(await checkWith(snippet), `content/projects/${FILE}`, message);
  });

  const accepted: [string, string][] = [
    [
      "um Diagram de várias linhas com defs, marker e url(#…)",
      `<Diagram title="D" caption="C">
  <svg viewBox="0 0 10 10">
    <defs>
      <marker id="seta" markerWidth="4" markerHeight="4">
        <path d="M0 0L4 2L0 4z" />
      </marker>
    </defs>
    <line x1="0" y1="0" x2="8" y2="8" markerEnd="url(#seta)" />
    <text x="1" y="2">A</text>
    <g><text>B</text> <text>C</text></g>
  </svg>
</Diagram>`,
    ],
    ["um Diagram de uma linha só com <text>", '<Diagram title="D"><svg><text>A</text></svg></Diagram>'],
    ["um Diagram em item de lista", '- <Diagram title="D"><svg /></Diagram>'],
    ["os links internos das páginas", "[a](/projetos) [b](/sobre) [c](/contato) [d](/projetos/exemplo-destaque/)"],
    ["chaves em código em linha e em bloco", "Use `{a}`.\n\n```js\nconst b = { c: 1 };\n```"],
    ["Markdown comum", "> citação com *ênfase*\n\n1. item\\\n   continuação\n\n***\n\n### Subtítulo"],
  ];

  it.each(accepted)("aceita %s", async (_name, snippet) => {
    expect(await checkWith(snippet)).toEqual([]);
  });

  it("aceita link de um projeto oculto para outro oculto", async () => {
    expect(await checkWith("[x](/projetos/exemplo-ia)", "exemplo-ia/pt-BR.mdx")).toEqual([]);
  });

  it("acusa só o arquivo do idioma em que o problema está, uma vez por mensagem", async () => {
    const problems = await checkWith("{1} e {2}\n\n{3}", "exemplo-destaque/en.mdx");
    expect(problems).toEqual([`content/projects/exemplo-destaque/en.mdx: ${EXPRESSION} no corpo`]);
  });
});

describe("checkContent: site", () => {
  it.each(TRANSLATIONS)("acusa chave a menos no %s.json", async (name) => {
    fresh();
    editJson(tree, `site/${name}.json`, (site) => delete site.about.method.aiStatement);
    expectProblem(await check(), `content/site/${name}.json`, "about.method.aiStatement: só em A");
  });

  it.each(TRANSLATIONS)("acusa timeline de comprimento diferente (%s)", async (name) => {
    fresh();
    editJson(tree, `site/${name}.json`, (site) => (site.about.timeline = []));
    expectProblem(await check(), `content/site/${name}.json`, "about.timeline: comprimento 1 ≠ 0");
  });

  it.each(TRANSLATIONS)("acusa github diferente entre idiomas (%s)", async (name) => {
    fresh();
    editJson(tree, `site/${name}.json`, (site) => (site.contact.github = "https://github.com/Outro"));
    expectProblem(await check(), `content/site/${name}.json`, '"contact.github" difere');
  });

  it("acusa evidence para projeto que não existe", async () => {
    fresh();
    for (const file of JSON_FILES) {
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

describe("checkContent: currículo", () => {
  it("acusa PDF que falta, arquivo extra, arquivo que não é PDF e PDF grande demais", async () => {
    fresh();
    const cv = path.join(tree.contentDir, "cv");
    rmSync(path.join(cv, "en.pdf"));
    writeFileSync(path.join(cv, "curriculo.docx"), "x");
    writeFileSync(path.join(cv, "pt-BR.pdf"), "texto qualquer");
    writeFileSync(path.join(cv, "en.conservador.pdf"), Buffer.concat([Buffer.from("%PDF-1.4"), Buffer.alloc(301 * 1024)]));
    const problems = await check();
    expectProblem(problems, "content/cv/en.pdf", "arquivo não existe");
    expectProblem(problems, "content/cv/curriculo.docx", "entrada inesperada");
    expectProblem(problems, "content/cv/pt-BR.pdf", "não é um PDF");
    expectProblem(problems, "content/cv/en.conservador.pdf", "passa de 300 KB");
  });

  it("acusa a falta da pasta", async () => {
    fresh();
    rmSync(path.join(tree.contentDir, "cv"), { recursive: true });
    expectProblem(await check(), "content/cv", "pasta não existe");
  });
});

describe("conteúdo real (content/)", () => {
  it("é válido", async () => {
    expect(await checkContent({ contentDir: "content", publicDir: "public" })).toEqual([]);
  });
});
