import { describe, expect, it } from "vitest";
import { availableOptions, isFiltering, matchesFilter, NO_FILTER } from "@/components/ProjectsExplorer/filter";
import type { Area, ProjectType } from "@/content/taxonomy";

const item = (areas: Area[], type: ProjectType) => ({ areas, type });
const web = item(["web", "backend-dados"], "produto");

describe("matchesFilter", () => {
  it("sem filtro, passa tudo", () => {
    expect(matchesFilter(web, NO_FILTER)).toBe(true);
  });

  it("filtra só por área, valendo qualquer uma das áreas do projeto", () => {
    expect(matchesFilter(web, { area: "web", type: "all" })).toBe(true);
    expect(matchesFilter(web, { area: "backend-dados", type: "all" })).toBe(true);
    expect(matchesFilter(web, { area: "mobile", type: "all" })).toBe(false);
  });

  it("filtra só por tipo", () => {
    expect(matchesFilter(web, { area: "all", type: "produto" })).toBe(true);
    expect(matchesFilter(web, { area: "all", type: "estudo" })).toBe(false);
  });

  it("combina as duas dimensões com E", () => {
    expect(matchesFilter(web, { area: "web", type: "produto" })).toBe(true);
    expect(matchesFilter(web, { area: "web", type: "estudo" })).toBe(false);
    expect(matchesFilter(web, { area: "mobile", type: "produto" })).toBe(false);
  });
});

describe("isFiltering", () => {
  it("só é falso sem nenhum filtro", () => {
    expect(NO_FILTER).toEqual({ area: "all", type: "all" });
    expect(isFiltering(NO_FILTER)).toBe(false);
    expect(isFiltering({ area: "web", type: "all" })).toBe(true);
    expect(isFiltering({ area: "all", type: "cliente" })).toBe(true);
  });
});

describe("availableOptions", () => {
  it("devolve só o que ocorre, sem repetir, na ordem de AREAS e PROJECT_TYPES", () => {
    const items = [item(["dados-ia"], "estudo"), web, item(["web"], "estudo")];
    expect(availableOptions(items)).toEqual({
      areas: ["backend-dados", "web", "dados-ia"],
      types: ["produto", "estudo"],
    });
  });

  it("sem itens, não há opções", () => {
    expect(availableOptions([])).toEqual({ areas: [], types: [] });
  });
});
