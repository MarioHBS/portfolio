import { describe, expect, it } from "vitest";
import { diffKeys, flattenKeys } from "@/i18n/keys";
import en from "../../messages/en.json";
import eo from "../../messages/eo.json";
import pt from "../../messages/pt-BR.json";

describe("flattenKeys", () => {
  it("achata chaves aninhadas em ordem alfabética", () => {
    expect(flattenKeys({ B: { y: "1", x: "2" }, A: "3" })).toEqual(["A", "B.x", "B.y"]);
  });

  it("devolve lista vazia para objeto vazio", () => {
    expect(flattenKeys({})).toEqual([]);
  });
});

describe("diffKeys", () => {
  it("acusa chave que existe só de um lado", () => {
    const a = { Home: { title: "x", extra: "y" } };
    const b = { Home: { title: "x" }, Other: "z" };
    expect(diffKeys(a, b)).toEqual({ onlyInA: ["Home.extra"], onlyInB: ["Other"] });
  });

  it("não acusa nada quando os conjuntos são iguais", () => {
    expect(diffKeys({ A: { b: "1" } }, { A: { b: "2" } })).toEqual({ onlyInA: [], onlyInB: [] });
  });
});

describe("catálogos", () => {
  it.each([["en", en], ["eo", eo]])("pt-BR e %s têm exatamente as mesmas chaves", (_, other) => {
    expect(diffKeys(pt, other)).toEqual({ onlyInA: [], onlyInB: [] });
  });

  it("nenhum valor está vazio", () => {
    for (const catalog of [pt, en, eo]) {
      for (const key of flattenKeys(catalog)) {
        const value = key.split(".").reduce<unknown>((acc, part) => (acc as Record<string, unknown>)[part], catalog);
        expect(typeof value === "string" && value.trim().length > 0, key).toBe(true);
      }
    }
  });
});
