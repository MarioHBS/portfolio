import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { HTML_LANG, routing } from "../../src/i18n/routing";

const OUT = "out";

function files(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) =>
    entry.isDirectory() ? files(join(dir, entry.name)) : [join(dir, entry.name)],
  );
}

function read(path: string): string {
  return readFileSync(join(OUT, path), "utf8");
}

describe("saída do build (out/)", () => {
  it("existe: rode `npm run build` antes", () => {
    expect(existsSync(OUT)).toBe(true);
  });

  it("tem as páginas, o 404 e o script de tema", () => {
    for (const path of [
      "index.html",
      ...routing.locales.flatMap((locale) =>
        ["", "projetos/", "sobre/", "contato/"].map((page) => `${locale}/${page}index.html`),
      ),
      "404.html",
      "theme-init.js",
    ]) {
      expect(existsSync(join(OUT, path)), path).toBe(true);
    }
  });

  it("marca o idioma de cada página", () => {
    for (const locale of routing.locales) {
      expect(read(`${locale}/index.html`), locale).toContain(`<html lang="${HTML_LANG[locale]}"`);
    }
  });

  it("a raiz (sem JavaScript) e o 404 têm um link para cada idioma", () => {
    for (const path of ["index.html", "404.html"]) {
      for (const locale of routing.locales) {
        expect(read(path), `${path} ${locale}`).toContain(`href="/${locale}/"`);
      }
    }
  });

  it("autohospeda as fontes (.woff2)", () => {
    const fonts = files(join(OUT, "_next", "static", "media")).filter((file) => file.endsWith(".woff2"));
    expect(fonts.length).toBeGreaterThan(0);
  });

  it("não referencia o Google Fonts em nenhum arquivo", () => {
    const text = files(OUT).filter((file) => /\.(html|css|js|txt)$/.test(file));
    for (const file of text) {
      const content = readFileSync(file, "utf8");
      expect(content, file).not.toContain("fonts.googleapis.com");
      expect(content, file).not.toContain("fonts.gstatic.com");
    }
  });

  it("nas três saídas, nada de terceiros em src, action nem url(), e href externo só em link https seguro", () => {
    // Os chunks .js do React e do Next trazem hosts em strings (react.dev, nextjs.org...); não são varridos.
    // `href` externo vale para qualquer host, mas só em <a> com https:, rel="noopener noreferrer" e
    // target="_blank": os estudos de caso linkam para onde o conteúdo mandar (a fixture exercita isso).
    const markup = ["out", "out-conservative", "out-fixture", "out-fixture-conservative"]
      .flatMap((dir) => files(dir))
      .filter((file) => /\.(html|css)$/.test(file));
    for (const file of markup) {
      const content = readFileSync(file, "utf8");
      const external: string[] = [];
      for (const tag of content.matchAll(/<[a-zA-Z][^>]*>/g)) {
        for (const match of tag[0].matchAll(/(src|href|action)="(https?:\/\/[^"]+)"/g)) {
          const [, attribute, url] = match;
          const safeLink =
            attribute === "href" &&
            /^<a\s/.test(tag[0]) &&
            tag[0].includes('rel="noopener noreferrer"') &&
            tag[0].includes('target="_blank"') &&
            new URL(url).protocol === "https:";
          if (!safeLink) external.push(`${attribute}=${url}`);
        }
      }
      for (const match of content.matchAll(/url\(\s*["']?(https?:\/\/[^)"']+)/g)) external.push(`url()=${match[1]}`);
      expect(external, file).toEqual([]);
    }
  });
});
