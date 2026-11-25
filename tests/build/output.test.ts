import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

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
      "pt/index.html",
      "en/index.html",
      "pt/projetos/index.html",
      "en/projetos/index.html",
      "404.html",
      "theme-init.js",
    ]) {
      expect(existsSync(join(OUT, path)), path).toBe(true);
    }
  });

  it("marca o idioma de cada página", () => {
    expect(read("pt/index.html")).toContain('<html lang="pt-BR"');
    expect(read("en/index.html")).toContain('<html lang="en"');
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

  it("não tem URL externa em src, href, action nem url() de HTML e CSS", () => {
    // Os chunks .js do React e do Next trazem hosts em strings (react.dev, nextjs.org...); não são varridos.
    const markup = files(OUT).filter((file) => /\.(html|css)$/.test(file));
    for (const file of markup) {
      const content = readFileSync(file, "utf8");
      const external = [
        ...content.matchAll(/\b(?:src|href|action)="(https?:\/\/[^"]+)"/g),
        ...content.matchAll(/url\(\s*["']?(https?:\/\/[^)"']+)/g),
      ].map((match) => match[1]);
      expect(external, file).toEqual([]);
    }
  });
});
