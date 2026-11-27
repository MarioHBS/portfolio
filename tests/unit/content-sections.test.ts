import { describe, expect, it } from "vitest";
import { splitBody } from "@/content/sections";

const headings = (count: number) =>
  Array.from({ length: count }, (_, index) => `## Seção ${index + 1}\n\nTexto ${index + 1}.`).join("\n\n");

describe("splitBody", () => {
  it("devolve a introdução e 7 pedaços, cada um começando no seu ##", () => {
    const { intro, sections } = splitBody(`Antes.\n\nMais antes.\n\n${headings(7)}\n`);
    expect(intro).toBe("Antes.\n\nMais antes.");
    expect(sections).toHaveLength(7);
    sections.forEach((section, index) => {
      expect(section).toBe(`## Seção ${index + 1}\n\nTexto ${index + 1}.`);
    });
  });

  it("não divide em ## dentro de bloco de código nem em ###", () => {
    const body = headings(7).replace("Texto 1.", "```md\n## não conta\n```\n\n### também não");
    const { sections } = splitBody(body);
    expect(sections).toHaveLength(7);
    expect(sections[0]).toContain("## não conta");
    expect(sections[0]).toContain("### também não");
  });

  it("dá intro vazia quando o corpo começa no primeiro ##", () => {
    expect(splitBody(headings(7)).intro).toBe("");
  });

  it.each([6, 8])("lança com %i títulos", (count) => {
    expect(() => splitBody(headings(count))).toThrow(`exatamente 7 títulos \`##\` (tem ${count})`);
  });
});
