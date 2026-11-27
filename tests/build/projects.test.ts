import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

// Rode `npm run build && npm run build:variants` antes. Asserções de texto visível usam o HTML sem os blocos
// <script> (as mensagens são serializadas neles); as de vazamento olham o arquivo inteiro.

const LOCALES = ["pt", "en"] as const;
const EMPTY_TEXT = {
  pt: (JSON.parse(readFileSync("messages/pt-BR.json", "utf8")) as { Projects: { empty: string } }).Projects.empty,
  en: (JSON.parse(readFileSync("messages/en.json", "utf8")) as { Projects: { empty: string } }).Projects.empty,
};

function files(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) =>
    entry.isDirectory() ? files(join(dir, entry.name)) : [join(dir, entry.name)],
  );
}

function visible(dir: string, path: string): string {
  return readFileSync(join(dir, path), "utf8").replace(/<script\b[\s\S]*?<\/script>/g, "");
}

/** Pastas de projeto de `<saída>/<idioma>/projetos/`, sem os arquivos da lista e as entradas do Next. */
function projectEntries(dir: string, locale: string): string[] {
  return readdirSync(join(dir, locale, "projetos"))
    .filter((name) => name !== "index.html" && name !== "index.txt" && !name.startsWith("__next"))
    .sort();
}

function tags(html: string, name: string): string[] {
  return [...html.matchAll(new RegExp(`<${name}\\b[^>]*>`, "g"))].map((match) => match[0]);
}

function anchor(html: string, href: string): string {
  const found = tags(html, "a").find((tag) => tag.includes(`href="${href}"`));
  expect(found, `link para ${href}`).toBeDefined();
  return found as string;
}

// Estas asserções supõem o conteúdo real sem projeto; a etapa conteudo-destaques as reescreve.
describe("out/ (conteúdo real, sem projeto)", () => {
  const OUT = "out";

  it.each(LOCALES)("a lista em %s mostra o estado vazio, sem filtros", (locale) => {
    const html = visible(OUT, `${locale}/projetos/index.html`);
    expect(html).toContain(EMPTY_TEXT[locale]);
    expect(html).not.toContain('type="radio"');
    expect(html).not.toContain("<table");
  });

  it.each(LOCALES)("em %s só existe a pasta sentinela, noindex e sem lista nem filtros", (locale) => {
    expect(projectEntries(OUT, locale)).toEqual(["_vazio"]);
    const html = visible(OUT, `${locale}/projetos/_vazio/index.html`);
    expect(html).toContain('<meta name="robots" content="noindex"');
    expect(html).not.toContain('type="radio"');
    expect(html).not.toContain("<table");
  });
});

describe("JavaScript do cliente", () => {
  it.each(["out", "out-fixture", "out-fixture-conservative"])("os chunks de %s não levam o zod", (dir) => {
    const chunks = files(join(dir, "_next", "static")).filter((file) => file.endsWith(".js"));
    expect(chunks.length).toBeGreaterThan(0);
    for (const file of chunks) expect(readFileSync(file, "utf8"), file).not.toContain("invalid_type");
  });
});

describe("out-fixture/ (modo normal)", () => {
  const DIR = "out-fixture";

  it.each(LOCALES)("em %s há página só para os dois estudos de caso", (locale) => {
    expect(projectEntries(DIR, locale)).toEqual(["exemplo-destaque", "exemplo-ia"]);
    for (const slug of ["exemplo-destaque", "exemplo-ia"]) {
      expect(existsSync(join(DIR, locale, "projetos", slug, "index.html")), slug).toBe(true);
    }
  });

  const page = () => visible(DIR, "pt/projetos/exemplo-destaque/index.html");
  const article = () => {
    const match = /<article\b[\s\S]*<\/article>/.exec(page());
    expect(match).not.toBeNull();
    return (match as RegExpExecArray)[0];
  };

  it("o estudo de caso tem título próprio, um h1 e sete h2", () => {
    expect(page()).toContain("<title>Projeto de Exemplo · Mário Santos</title>");
    expect(tags(page(), "h1")).toHaveLength(1);
    expect(tags(article(), "h2")).toHaveLength(7);
    expect(visible(DIR, "en/projetos/exemplo-destaque/index.html")).toContain("<title>Example Project · Mário Santos</title>");
  });

  it("a introdução vem antes do primeiro h2", () => {
    const html = article();
    const intro = html.indexOf("Texto antes da primeira seção.");
    expect(intro).toBeGreaterThan(-1);
    expect(intro).toBeLessThan(html.indexOf("<h2"));
  });

  it("o diagrama sai com nome acessível no div, o svg dentro, o rótulo e a legenda", () => {
    const figure = /<figure\b[^>]*><div role="img" aria-label="Diagrama de exemplo"[^>]*>(<svg\b[\s\S]*?<\/svg>)<\/div><figcaption[^>]*>Legenda de exemplo\.<\/figcaption><\/figure>/.exec(
      article(),
    );
    expect(figure).not.toBeNull();
    const svg = (figure as RegExpExecArray)[1];
    expect(svg).toMatch(/<text\b[^>]*>Exemplo<\/text>/);
    expect(svg).not.toMatch(/<p[\s>]/);
    expect(article()).not.toMatch(/<p\b[^>]*><figure/);
  });

  it("o bloco de código recebe foco pelo teclado", () => {
    const blocks = tags(article(), "pre");
    expect(blocks.length).toBeGreaterThan(0);
    for (const tag of blocks) expect(tag).toContain('tabindex="0"');
  });

  it("a galeria tem as duas capturas com alt, carregamento preguiçoso e tamanho", () => {
    const images = tags(article(), "img");
    expect(images).toHaveLength(2);
    for (const image of images) {
      expect(image).toMatch(/alt="[^"]+"/);
      expect(image).toContain('loading="lazy"');
      expect(image).toContain('width="1280"');
      expect(image).toContain('height="720"');
    }
  });

  it("os links do cabeçalho e do corpo são seguros", () => {
    for (const href of ["https://example.com/codigo", "https://example.com/demo", "https://example.org/referencia"]) {
      const tag = anchor(article(), href);
      expect(tag, href).toContain('rel="noopener noreferrer"');
      expect(tag, href).toContain('target="_blank"');
    }
  });

  it("a lista traz os dois cartões, a tabela e o link de código da linha", () => {
    const html = visible(DIR, "pt/projetos/index.html");
    for (const title of ["Projeto de Exemplo", "Projeto de Exemplo de IA", "Projeto Secundário de Exemplo"]) {
      expect(html).toContain(title);
    }
    expect(tags(html, "article")).toHaveLength(2);
    expect(html).toContain("<table");
    expect(anchor(html, "https://example.com/codigo-secundario")).toContain('rel="noopener noreferrer"');
  });
});

describe("out-fixture-conservative/ (modo conservador)", () => {
  const DIR = "out-fixture-conservative";

  it.each(LOCALES)("em %s não existe a página do projeto oculto", (locale) => {
    expect(projectEntries(DIR, locale)).toEqual(["exemplo-destaque"]);
    expect(existsSync(join(DIR, locale, "projetos", "exemplo-destaque", "index.html"))).toBe(true);
  });

  it("nenhum arquivo cita o projeto oculto", () => {
    for (const file of files(DIR).filter((name) => /\.(html|txt|js)$/.test(name))) {
      const content = readFileSync(file, "utf8");
      expect(content, file).not.toContain("exemplo-ia");
      expect(content, file).not.toContain("Projeto de Exemplo de IA");
    }
  });
});
