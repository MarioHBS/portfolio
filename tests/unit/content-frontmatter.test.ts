import { describe, expect, it } from "vitest";
import { ContentError, parseProjectFile, splitFrontmatter } from "@/content/frontmatter";

const FILE = "content/projects/x/pt-BR.mdx";

describe("splitFrontmatter", () => {
  it("separa o front matter do corpo", () => {
    const { data, body } = splitFrontmatter("---\na: 1\nb: texto\n---\n\n## Título\n", FILE);
    expect(data).toEqual({ a: 1, b: "texto" });
    expect(body).toBe("## Título\n");
  });

  it("aceita CRLF e BOM", () => {
    const { data, body } = splitFrontmatter("﻿---\r\na: 1\r\n---\r\n\r\nTexto\r\n", FILE);
    expect(data).toEqual({ a: 1 });
    expect(body).toBe("Texto\n");
  });

  it("lê `no` como texto (YAML 1.2)", () => {
    expect(splitFrontmatter("---\na: no\n---\n", FILE).data).toEqual({ a: "no" });
  });

  it.each([
    ["sem a linha de abertura", "a: 1\n---\n"],
    ["sem a linha de fechamento", "---\na: 1\n"],
    ["YAML inválido", "---\na: [1, 2\n---\n"],
    ["chave duplicada", "---\na: 1\na: 2\n---\n"],
    ["front matter vazio", "---\n---\n"],
    ["front matter que é lista", "---\n- a\n- b\n---\n"],
    ["front matter que é texto", "---\nsó texto\n---\n"],
  ])("rejeita %s com ContentError que traz o arquivo", (_name, raw) => {
    expect(() => splitFrontmatter(raw, FILE)).toThrow(ContentError);
    try {
      splitFrontmatter(raw, FILE);
    } catch (error) {
      expect((error as ContentError).file).toBe(FILE);
      expect((error as ContentError).message).toContain(FILE);
    }
  });
});

describe("parseProjectFile", () => {
  it("lista cada problema do esquema com o campo", () => {
    try {
      parseProjectFile("---\ntitle: x\n---\n", FILE, "x", "pt");
      expect.unreachable();
    } catch (error) {
      const details = (error as ContentError).details;
      expect(details.some((line) => line.startsWith("areas:"))).toBe(true);
      expect(details.some((line) => line.startsWith("featured:"))).toBe(true);
    }
  });
});
