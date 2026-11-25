import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { findTokenViolations } from "./helpers/css-rules";

function cssFiles(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) return cssFiles(path);
    return entry.name.endsWith(".module.css") || path.replace(/\\/g, "/") === "src/styles/global.css"
      ? [path]
      : [];
  });
}

describe("detector de valores fora dos tokens", () => {
  it("acusa cor literal, font-family solto, font-size fora da escala e raio em px", () => {
    const css = `
      .a { color: #fff; background: rgb(1, 2, 3); }
      .b { font-family: Arial, sans-serif; font-size: 18px; border-radius: 8px; font: 12px/1 serif; }
    `;
    const found = findTokenViolations(css);
    expect(found).toEqual(
      expect.arrayContaining([
        "cor literal #fff",
        "cor funcional rgb(",
        "font-family sem token: Arial, sans-serif",
        "font-size fora da escala: 18px",
        "border-radius em px: 8px",
        "font abreviado fora do padrão: 12px/1 serif",
      ]),
    );
  });

  it("aceita só tokens", () => {
    const css = `
      /* #123456 em comentário não conta */
      .a { color: var(--ink); background: transparent; font-family: var(--font-body);
           font-size: var(--text-md); border-radius: var(--radius); font: inherit; }
    `;
    expect(findTokenViolations(css)).toEqual([]);
  });
});

describe("CSS do site", () => {
  const files = cssFiles("src");

  it("encontra os CSS Modules e o global.css", () => {
    expect(files.length).toBeGreaterThanOrEqual(5);
  });

  for (const file of files) {
    it(`${file} usa só tokens`, () => {
      expect(findTokenViolations(readFileSync(file, "utf8"))).toEqual([]);
    });
  }
});
