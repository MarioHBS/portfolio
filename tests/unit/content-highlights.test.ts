import { describe, expect, it } from "vitest";
import { HIGHLIGHT_COUNT, pickHighlights } from "@/content/highlights";
import type { Project } from "@/content/schema";

function project(slug: string, featured: boolean): Project {
  return { slug, featured } as Project;
}

describe("pickHighlights", () => {
  it("o padrão é 3", () => {
    expect(HIGHLIGHT_COUNT).toBe(3);
  });

  it("devolve só os destaques, na ordem recebida", () => {
    const list = [project("a", true), project("b", false), project("c", true)];
    expect(pickHighlights(list).map((item) => item.slug)).toEqual(["a", "c"]);
  });

  it("devolve no máximo 3", () => {
    const list = ["a", "b", "c", "d", "e"].map((slug) => project(slug, true));
    expect(pickHighlights(list).map((item) => item.slug)).toEqual(["a", "b", "c"]);
    expect(pickHighlights(list, 2)).toHaveLength(2);
  });

  it("lista vazia ou sem destaque dá []", () => {
    expect(pickHighlights([])).toEqual([]);
    expect(pickHighlights([project("a", false)])).toEqual([]);
  });
});
