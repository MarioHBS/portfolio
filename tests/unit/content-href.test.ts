import { describe, expect, it } from "vitest";
import { classifyHref, projectSlugOf } from "@/content/href";

describe("classifyHref", () => {
  it("aceita https:// como externo", () => {
    expect(classifyHref("https://a.b/c")).toBe("external");
  });

  it.each(["/projetos", "/sobre", "/contato", "/projetos/x", "/projetos/x/", "/projetos/meu-projeto-2"])(
    "aceita %s como interno",
    (href) => {
      expect(classifyHref(href)).toBe("internal");
    },
  );

  it.each([
    "http://a.b",
    "//a.b",
    "https://",
    "/projects/x/captura.svg",
    "/theme-init.js",
    "/projetos/Nome_Ruim",
    "/projetos/x/y",
    "/pt/sobre",
    "#x",
    "mailto:a@b.c",
    "javascript:alert(1)",
    "x/y",
    "",
  ])("recusa %j", (href) => {
    expect(classifyHref(href)).toBe("invalid");
  });
});

describe("projectSlugOf", () => {
  it("devolve o slug, com ou sem barra final, e null para o resto", () => {
    expect(projectSlugOf("/projetos/x")).toBe("x");
    expect(projectSlugOf("/projetos/x/")).toBe("x");
    expect(projectSlugOf("/projetos")).toBeNull();
    expect(projectSlugOf("/sobre")).toBeNull();
    expect(projectSlugOf("https://a.b/projetos/x")).toBeNull();
  });
});
