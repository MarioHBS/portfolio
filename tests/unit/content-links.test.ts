import { describe, expect, it } from "vitest";
import { projectLinks } from "@/content/links";

describe("projectLinks", () => {
  it("segue a ordem code, demo, store, qualquer que seja a ordem no arquivo", () => {
    const links = { store: "https://a.b/s", demo: "https://a.b/d", code: "https://a.b/c" };
    expect(projectLinks(links)).toEqual([
      { kind: "code", url: "https://a.b/c" },
      { kind: "demo", url: "https://a.b/d" },
      { kind: "store", url: "https://a.b/s" },
    ]);
  });

  it("traz só os links presentes", () => {
    expect(projectLinks({ demo: "https://a.b/d" })).toEqual([{ kind: "demo", url: "https://a.b/d" }]);
    expect(projectLinks({})).toEqual([]);
  });
});
