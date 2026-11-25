import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { contrast } from "./helpers/contrast";

const css = readFileSync("src/styles/tokens.css", "utf8");

function declarations(block: string): Record<string, string> {
  const result: Record<string, string> = {};
  for (const match of block.matchAll(/(--[\w-]+|color-scheme)\s*:\s*([^;]+);/g)) {
    result[match[1]] = match[2].trim();
  }
  return result;
}

function block(pattern: RegExp): Record<string, string> {
  const match = pattern.exec(css);
  if (!match) throw new Error(`Bloco não encontrado: ${pattern}`);
  return declarations(match[1]);
}

const light = block(/^:root\s*\{([^}]*)\}/m);
const mediaDark = block(/:root:not\(\[data-theme="light"\]\)\s*\{([^}]*)\}/);
const attributeDark = block(/:root\[data-theme="dark"\]\s*\{([^}]*)\}/);

// Pares de texto/fundo: razão mínima de 4,5 (WCAG AA); acento e bordas de controle contra os fundos: 3.
const TEXT_PAIRS: Array<[string, string]> = [
  ["--ink", "--bg"],
  ["--ink", "--surface"],
  ["--muted", "--bg"],
  ["--muted", "--surface"],
  ["--accent", "--bg"],
  ["--accent", "--surface"],
  ["--on-accent", "--accent"],
  ["--band-ink", "--band"],
  ["--band-muted", "--band"],
];

describe("contraste (helper)", () => {
  it("preto sobre branco é 21", () => {
    expect(contrast("#000000", "#ffffff")).toBeCloseTo(21, 5);
  });
});

describe("tokens de tema", () => {
  it("os dois blocos escuros têm exatamente as mesmas declarações", () => {
    expect(mediaDark).toEqual(attributeDark);
  });

  it("o claro e o escuro definem os mesmos tokens de cor", () => {
    const colorTokens = (decls: Record<string, string>) =>
      Object.keys(decls).filter((key) => /^#[0-9a-f]{6}$/i.test(decls[key])).sort();
    expect(colorTokens(attributeDark)).toEqual(colorTokens(light));
  });

  for (const [theme, tokens] of [
    ["claro", light],
    ["escuro", attributeDark],
  ] as const) {
    for (const [foreground, background] of TEXT_PAIRS) {
      it(`${theme}: ${foreground} sobre ${background} tem contraste ≥ 4,5`, () => {
        expect(contrast(tokens[foreground], tokens[background])).toBeGreaterThanOrEqual(4.5);
      });
    }
    it(`${theme}: o acento tem contraste ≥ 3 sobre --bg e --surface (bordas de controle)`, () => {
      expect(contrast(tokens["--accent"], tokens["--bg"])).toBeGreaterThanOrEqual(3);
      expect(contrast(tokens["--accent"], tokens["--surface"])).toBeGreaterThanOrEqual(3);
    });
  }
});
