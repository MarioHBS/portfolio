/** Procura valores que deveriam vir de tokens (`src/styles/tokens.css` é a única fonte). */
export function findTokenViolations(css: string): string[] {
  const text = css.replace(/\/\*[\s\S]*?\*\//g, "");
  const violations: string[] = [];

  for (const match of text.matchAll(/#[0-9a-fA-F]{3,8}\b/g)) {
    violations.push(`cor literal ${match[0]}`);
  }
  for (const match of text.matchAll(/\b(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch)\(/g)) {
    violations.push(`cor funcional ${match[0]}`);
  }

  for (const match of text.matchAll(/([a-z-]+)\s*:\s*([^;{}]+)/g)) {
    const property = match[1];
    const value = match[2].trim();
    if (property === "font-family" && !/var\(/.test(value) && value !== "inherit") {
      violations.push(`font-family sem token: ${value}`);
    }
    if (property === "font-size" && !/^var\(--text-[\w-]+\)$/.test(value) && value !== "inherit") {
      violations.push(`font-size fora da escala: ${value}`);
    }
    if (property === "font" && value !== "inherit") {
      violations.push(`font abreviado fora do padrão: ${value}`);
    }
    if (property === "border-radius" && /\d+px/.test(value)) {
      violations.push(`border-radius em px: ${value}`);
    }
  }
  return violations;
}
