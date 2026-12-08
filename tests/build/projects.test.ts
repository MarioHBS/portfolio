import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { MESSAGES_FILE, routing } from "../../src/i18n/routing";

// Rode `npm run build && npm run build:variants` antes. Asserções de texto visível usam o HTML sem os blocos
// <script> (as mensagens são serializadas neles); as de vazamento olham o arquivo inteiro.

const LOCALES = routing.locales;
const catalog = (file: string) => JSON.parse(readFileSync(file, "utf8"));
const EMPTY_TEXT = Object.fromEntries(
  LOCALES.map((locale) => [locale, catalog(`messages/${MESSAGES_FILE[locale]}.json`).Projects.empty as string]),
);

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

// Conteúdo real (etapa 005): os 5 destaques de spec §4.1, na ordem de `order`. Os slugs existentes saem da
// pasta `content/projects/`; `tests/unit/content-real.test.ts` é quem exige os 5.
const REAL_ORDER = ["antologias-bilo", "app-60-conexao-babacu", "fiado", "hub-gestao-projetos", "sddkit"];
const REAL_SLUGS = REAL_ORDER.filter((slug) => existsSync(join("content", "projects", slug)));
const REAL_HIDDEN = ["sddkit"];
const REAL_VISIBLE = REAL_SLUGS.filter((slug) => !REAL_HIDDEN.includes(slug));
const AI_STATEMENTS = LOCALES.map(
  (locale) => catalog(`content/site/${MESSAGES_FILE[locale]}.json`).about.method.aiStatement as string,
);

/** Links `/<idioma>/projetos/<slug>/` do Início, na ordem em que aparecem. */
function homeCards(dir: string, locale: string): string[] {
  const html = visible(dir, `${locale}/index.html`);
  const articles = html.match(/<article\b[\s\S]*?<\/article>/g) ?? [];
  return articles.map((article) => /href="\/[a-z]{2}\/projetos\/([a-z0-9-]+)\/"/.exec(article)?.[1] ?? "");
}

describe("out/ (conteúdo real, modo normal)", () => {
  const OUT = "out";

  it.each(LOCALES)("em %s há uma pasta por estudo de caso e nenhuma sentinela", (locale) => {
    expect(projectEntries(OUT, locale)).toEqual([...REAL_SLUGS].sort());
    expect(existsSync(join(OUT, locale, "projetos", "_vazio"))).toBe(false);
  });

  it.each(LOCALES)("em %s a lista tem os cartões e os filtros, sem o estado vazio", (locale) => {
    const html = visible(OUT, `${locale}/projetos/index.html`);
    expect(html).not.toContain(EMPTY_TEXT[locale]);
    expect(tags(html, "article")).toHaveLength(REAL_SLUGS.length);
    expect(html).toContain('type="radio"');
  });

  it.each(LOCALES)("em %s cada estudo de caso tem um h1, sete h2 e ao menos uma imagem", (locale) => {
    for (const slug of REAL_SLUGS) {
      const html = visible(OUT, `${locale}/projetos/${slug}/index.html`);
      const article = /<article\b[\s\S]*<\/article>/.exec(html)?.[0] ?? "";
      expect(tags(html, "h1"), slug).toHaveLength(1);
      expect(tags(article, "h2"), slug).toHaveLength(7);
      expect(tags(article, "img").length, slug).toBeGreaterThan(0);
    }
  });

  it.each(LOCALES)("em %s a tabela traz os outros projetos, e só o Placar com link", (locale) => {
    const table = /<table\b[\s\S]*<\/table>/.exec(visible(OUT, `${locale}/projetos/index.html`))?.[0] ?? "";
    expect(table.match(/<th scope="row"/g)).toHaveLength(6);
    expect(tags(table, "a")).toHaveLength(1);
    expect(anchor(table, "https://github.com/MarioHBS/placar_iterativo_app")).toContain('rel="noopener noreferrer"');
  });

  it.each(["out", "out-conservative"])("%s mostra Python na stack de Sobre, com evidência", (dir) => {
    expect(visible(dir, "pt/sobre/index.html")).toMatch(/Python[\s\S]*Rebalanceamento Inteligente/);
  });

  it.each(LOCALES)("em %s o Início mostra os 3 primeiros destaques, na ordem", (locale) => {
    expect(homeCards(OUT, locale)).toEqual(REAL_SLUGS.slice(0, 3));
  });

  it.each(LOCALES)("em %s o diagrama do Hub sai com nome acessível, o svg dentro e a legenda", (locale) => {
    const html = visible(OUT, `${locale}/projetos/hub-gestao-projetos/index.html`);
    const figure = /<figure\b[^>]*><div role="img" aria-label="([^"]+)"[^>]*>(<svg\b[\s\S]*?<\/svg>)<\/div><figcaption[^>]*>([^<]+)<\/figcaption><\/figure>/.exec(
      html,
    );
    expect(figure).not.toBeNull();
    const [, label, svg, caption] = figure as RegExpExecArray;
    expect(label.length).toBeGreaterThan(40);
    expect(caption.length).toBeGreaterThan(10);
    expect(tags(svg, "text").length).toBeGreaterThanOrEqual(7);
    expect(svg).not.toContain("<style");
  });
});

describe("out-conservative/ (conteúdo real, modo conservador)", () => {
  const DIR = "out-conservative";

  it.each(LOCALES)("em %s não existe a página do sddkit", (locale) => {
    expect(projectEntries(DIR, locale)).toEqual([...REAL_VISIBLE].sort());
    expect(existsSync(join(DIR, locale, "projetos", "sddkit"))).toBe(false);
  });

  it.each(LOCALES)("em %s o Início mostra os destaques visíveis, sem o sddkit", (locale) => {
    expect(homeCards(DIR, locale)).toEqual(REAL_VISIBLE.slice(0, 3));
  });

  it("nenhum html, txt ou js cita o sddkit, o Protocolo-SDD ou a frase sobre IA", () => {
    for (const file of files(DIR).filter((name) => /\.(html|txt|js)$/.test(name))) {
      const content = readFileSync(file, "utf8");
      expect(content, file).not.toMatch(/sddkit|Protocolo-SDD/i);
      for (const statement of AI_STATEMENTS) expect(content, file).not.toContain(statement);
    }
  });
});

describe("JavaScript do cliente", () => {
  it.each(["out", "out-conservative", "out-fixture", "out-fixture-conservative"])("os chunks de %s não levam o zod", (dir) => {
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
    expect(visible(DIR, "eo/projetos/exemplo-destaque/index.html")).toContain("<title>Ekzempla Projekto · Mário Santos</title>");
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
      expect(content, file).not.toContain("Ekzempla Projekto pri AI");
    }
  });
});
