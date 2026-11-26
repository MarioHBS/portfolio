import { describe, expect, it } from "vitest";
import { diffShape } from "@/content/shape";

describe("diffShape", () => {
  it("ignora os valores quando a estrutura é a mesma", () => {
    expect(diffShape({ a: "x", b: [{ c: 1 }] }, { a: "y", b: [{ c: 2 }] })).toEqual([]);
  });

  it("acusa chave que existe de um lado só", () => {
    expect(diffShape({ a: { b: 1, c: 2 } }, { a: { b: 1 } })).toEqual(["a.c: só em A"]);
    expect(diffShape({ a: 1 }, { a: 1, z: 2 })).toEqual(["z: só em B"]);
  });

  it("acusa tipos diferentes", () => {
    expect(diffShape({ a: "x" }, { a: 1 })).toEqual(["a: tipos diferentes (string ≠ number)"]);
    expect(diffShape({ a: [] }, { a: {} })).toEqual(["a: tipos diferentes (array ≠ object)"]);
    expect(diffShape({ a: null }, { a: "x" })).toEqual(["a: tipos diferentes (null ≠ string)"]);
  });

  it("acusa arrays de comprimento diferente", () => {
    expect(diffShape({ list: [1, 2] }, { list: [1, 2, 3] })).toEqual(["list: comprimento 2 ≠ 3"]);
  });

  it("compara objetos dentro de arrays, com o índice no caminho", () => {
    const a = { about: { timeline: [{ title: "x" }, { title: "y", extra: "z" }] } };
    const b = { about: { timeline: [{ title: "x" }, { title: "y" }] } };
    expect(diffShape(a, b)).toEqual(["about.timeline[1].extra: só em A"]);
  });
});
