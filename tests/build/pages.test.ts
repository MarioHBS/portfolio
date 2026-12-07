import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { routing } from "../../src/i18n/routing";

// Textos esperados (o conteúdo real e a fixture estão em content/ e tests/fixtures/).
const REAL_AI = {
  pt: "Uso assistentes de IA no desenvolvimento",
  en: "I use AI assistants in development",
  eo: "Mi uzas AI-asistantojn en la programado",
};
const FIXTURE_AI = {
  pt: "Frase de exemplo sobre o uso de IA.",
  en: "Example sentence about the use of AI.",
  eo: "Ekzempla frazo pri la uzo de AI.",
};
// O endereço do dono vem de content/site (dividido em user e domain): o teste o monta, para o endereço
// completo não ficar escrito em nenhum arquivo do repositório.
const ownerEmail = (JSON.parse(readFileSync("content/site/pt-BR.json", "utf8")) as {
  contact: { email: { user: string; domain: string } };
}).contact.email;
const OWNER_ADDRESS = `${ownerEmail.user}@${ownerEmail.domain}`;
const FIXTURE_ADDRESS = "nome@example.com";

function files(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) =>
    entry.isDirectory() ? files(join(dir, entry.name)) : [join(dir, entry.name)],
  );
}

function read(dir: string, path: string): string {
  return readFileSync(join(dir, path), "utf8");
}

/** Texto de todos os .html, .txt e .js da saída (o site exportado, sem o cache do build). */
function everything(dir: string): [string, string][] {
  return files(dir)
    .filter((file) => /\.(html|txt|js)$/.test(file))
    .map((file) => [file, readFileSync(file, "utf8")]);
}

describe("out/ (conteúdo real)", () => {
  const OUT = "out";

  it("tem Sobre e Contato em todos os idiomas", () => {
    for (const path of routing.locales.flatMap((locale) => [`${locale}/sobre`, `${locale}/contato`])) {
      expect(existsSync(join(OUT, path, "index.html")), path).toBe(true);
    }
  });

  it("Sobre traz a frase sobre IA de cada idioma", () => {
    for (const locale of routing.locales) {
      expect(read(OUT, `${locale}/sobre/index.html`), locale).toContain(REAL_AI[locale]);
    }
  });

  it("Contato não tem mailto: no HTML, e o endereço do dono não está em nenhum arquivo", () => {
    for (const path of routing.locales.map((locale) => `${locale}/contato/index.html`)) {
      expect(read(OUT, path), path).not.toContain("mailto:");
    }
    for (const [file, content] of everything(OUT)) {
      expect(content, file).not.toContain(OWNER_ADDRESS);
    }
  });

  it("Início, Sobre e Contato têm rodapé, e os links externos são seguros", () => {
    for (const path of ["pt/index.html", "en/index.html", "eo/index.html", "pt/sobre/index.html", "eo/sobre/index.html", "pt/contato/index.html", "eo/contato/index.html"]) {
      const html = read(OUT, path);
      expect(html, path).toContain("<footer");
      const anchors = [...html.matchAll(/<a [^>]*href="https:\/\/(?:github\.com|www\.linkedin\.com)[^>]*>/g)].map(
        (match) => match[0],
      );
      expect(anchors.length, path).toBeGreaterThan(0);
      for (const anchor of anchors) {
        expect(anchor, path).toContain('rel="noopener noreferrer"');
        expect(anchor, path).toContain('target="_blank"');
      }
    }
  });
});

describe("out-fixture/ (modo normal, conteúdo da fixture)", () => {
  const DIR = "out-fixture";

  it("o Início traz os dois destaques e não traz o projeto que não é destaque", () => {
    const html = read(DIR, "pt/index.html");
    expect(html).toContain("/pt/projetos/exemplo-destaque/");
    expect(html).toContain("/pt/projetos/exemplo-ia/");
    expect(html).not.toContain("exemplo-secundario");
  });

  it("Sobre traz a frase sobre IA da fixture e as evidências", () => {
    const html = read(DIR, "pt/sobre/index.html");
    expect(html).toContain(FIXTURE_AI.pt);
    expect(html).toContain("Projeto de Exemplo de IA");
    expect(html).toContain("Projeto Secundário de Exemplo");
  });

  it("copia as capturas da fixture para a saída", () => {
    expect(existsSync(join(DIR, "projects/exemplo-destaque/captura.svg"))).toBe(true);
    expect(existsSync(join(DIR, "projects/exemplo-ia/captura.svg"))).toBe(true);
  });

  it("o e-mail não aparece em claro em nenhum arquivo, e Contato não tem mailto: no HTML", () => {
    for (const path of routing.locales.map((locale) => `${locale}/contato/index.html`)) {
      expect(read(DIR, path), path).not.toContain("mailto:");
    }
    for (const [file, content] of everything(DIR)) {
      expect(content, file).not.toContain(FIXTURE_ADDRESS);
    }
  });
});

describe("out-fixture-conservative/ (modo conservador)", () => {
  const DIR = "out-fixture-conservative";

  it("nenhum arquivo cita o projeto oculto nem a frase sobre IA", () => {
    for (const [file, content] of everything(DIR)) {
      expect(content, file).not.toContain("exemplo-ia");
      expect(content, file).not.toContain("Projeto de Exemplo de IA");
      expect(content, file).not.toContain("AI Example Project");
      expect(content, file).not.toContain("Ekzempla Projekto pri AI");
      for (const sentence of Object.values(FIXTURE_AI)) expect(content, file).not.toContain(sentence);
    }
  });

  it("o resto continua: destaque visível, TypeScript e a evidência não oculta", () => {
    expect(read(DIR, "pt/index.html")).toContain("/pt/projetos/exemplo-destaque/");
    const about = read(DIR, "pt/sobre/index.html");
    expect(about).toContain("TypeScript");
    expect(about).toContain("Python");
    expect(about).toContain("Projeto Secundário de Exemplo");
  });
});
