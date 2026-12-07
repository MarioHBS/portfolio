import { describe, expect, it } from "vitest";
import { resolveInitialLocale } from "@/i18n/detect";

describe("resolveInitialLocale", () => {
  it("a escolha salva vence o navegador", () => {
    expect(resolveInitialLocale({ saved: "en", languages: ["pt-BR"] })).toBe("en");
    expect(resolveInitialLocale({ saved: "pt", languages: ["en-US"] })).toBe("pt");
  });

  it("ignora uma escolha salva inválida", () => {
    expect(resolveInitialLocale({ saved: "fr", languages: ["en-US"] })).toBe("en");
    expect(resolveInitialLocale({ saved: "", languages: [] })).toBe("pt");
  });

  it("en-US vira en", () => {
    expect(resolveInitialLocale({ saved: null, languages: ["en-US"] })).toBe("en");
  });

  it("usa o primeiro idioma do navegador que o site suporta", () => {
    expect(resolveInitialLocale({ saved: null, languages: ["fr-FR", "en-US"] })).toBe("en");
  });

  it("eo salvo vence o navegador", () => {
    expect(resolveInitialLocale({ saved: "eo", languages: ["pt-BR"] })).toBe("eo");
  });

  it("eo e eo-XX do navegador viram eo", () => {
    expect(resolveInitialLocale({ saved: null, languages: ["eo"] })).toBe("eo");
    expect(resolveInitialLocale({ saved: null, languages: ["eo-XX"] })).toBe("eo");
    expect(resolveInitialLocale({ saved: null, languages: ["fr", "eo", "en"] })).toBe("eo");
  });

  it("pt-PT vira pt", () => {
    expect(resolveInitialLocale({ saved: null, languages: ["pt-PT"] })).toBe("pt");
  });

  it("idioma sem suporte ou lista vazia cai no padrão pt", () => {
    expect(resolveInitialLocale({ saved: null, languages: ["fr"] })).toBe("pt");
    expect(resolveInitialLocale({ saved: null, languages: [] })).toBe("pt");
  });
});
