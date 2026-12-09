import { describe, expect, it } from "vitest";
import { resolveSiteUrl } from "@/content/site-url";

describe("resolveSiteUrl", () => {
  it("SITE_URL vence e perde a barra final", () => {
    const env = { SITE_URL: " https://exemplo.test/ ", VERCEL_PROJECT_PRODUCTION_URL: "outro.vercel.app" };
    expect(resolveSiteUrl(env)).toBe("https://exemplo.test");
  });

  it("sem SITE_URL, usa o domínio de produção da Vercel", () => {
    expect(resolveSiteUrl({ VERCEL: "1", VERCEL_PROJECT_PRODUCTION_URL: "site.vercel.app" })).toBe(
      "https://site.vercel.app",
    );
  });

  it("na Vercel sem nenhum dos dois, falha o build", () => {
    expect(() => resolveSiteUrl({ VERCEL: "1" })).toThrow(/SITE_URL/);
  });

  it("fora da Vercel, vale o endereço local, e variável vazia conta como ausente", () => {
    expect(resolveSiteUrl({})).toBe("http://localhost:3000");
    expect(resolveSiteUrl({ SITE_URL: "  ", VERCEL_PROJECT_PRODUCTION_URL: "", VERCEL: "" })).toBe(
      "http://localhost:3000",
    );
  });

  it("aceita http só em localhost", () => {
    expect(resolveSiteUrl({ SITE_URL: "http://localhost:4000" })).toBe("http://localhost:4000");
  });

  it.each([
    "http://exemplo.test",
    "exemplo.test",
    "https://exemplo.test/base",
    "https://exemplo.test?x=1",
    "https://exemplo.test#a",
    "https://u:s@exemplo.test",
  ])("recusa %s", (value) => {
    expect(() => resolveSiteUrl({ SITE_URL: value })).toThrow(/inválida/);
  });
});
