import { existsSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import en from "../../messages/en.json";
import eo from "../../messages/eo.json";
import pt from "../../messages/pt-BR.json";
import { htmlFiles, markup, OUTPUTS, siteOrigin, sitemapUrls, slashPath, tags } from "./helpers";

const LANGUAGES = ["pt-BR", "en", "eo", "x-default"];
const HIDDEN: Record<string, string> = { "out-conservative": "sddkit", "out-fixture-conservative": "exemplo-ia" };

const meta = (html: string, key: string) =>
  tags(html, "meta").find((tag) => tag.property === key || tag.name === key)?.content;
const canonicals = (html: string) => tags(html, "link").filter((tag) => tag.rel === "canonical");
const alternates = (html: string) => tags(html, "link").filter((tag) => tag.rel === "alternate" && tag.hreflang);
const page = (dir: string, pathname: string) => markup(join(dir, pathname, "index.html"));

describe("metadados (out-fixture)", () => {
  const origin = siteOrigin("out-fixture");

  it("cada rota do sitemap tem canonical, hreflang, descrição e Open Graph", () => {
    const urls = sitemapUrls("out-fixture");
    expect(urls.length).toBeGreaterThan(0);
    for (const url of urls) {
      const html = page("out-fixture", url.pathname);
      const where = url.pathname;
      expect(canonicals(html).map((tag) => tag.href), where).toEqual([`${origin}${url.pathname}`]);
      expect(alternates(html).map((tag) => tag.hreflang).sort(), where).toEqual([...LANGUAGES].sort());
      for (const tag of alternates(html)) expect(tag.href, where).toMatch(`${origin}/`);
      for (const key of ["description", "og:title", "og:description", "og:locale"]) {
        expect(meta(html, key), `${where} ${key}`).toBeTruthy();
      }
      expect(meta(html, "og:url"), where).toBe(`${origin}${url.pathname}`);
      expect(meta(html, "og:image"), where).toBe(`${origin}/og.png`);
    }
  });

  it("a raiz leva os metadados do Início", () => {
    const html = page("out-fixture", "/");
    expect(html).toMatch(/<title>[^<]+<\/title>/);
    expect(canonicals(html).map((tag) => new URL(tag.href).href)).toEqual([`${origin}/`]);
    expect(alternates(html)).toHaveLength(LANGUAGES.length);
    expect(meta(html, "description")).toBeTruthy();
    expect(new URL(meta(html, "og:url")!).href).toBe(`${origin}/`);
    expect(meta(html, "og:image")).toBe(`${origin}/og.png`);
    expect(meta(html, "twitter:card")).toBe("summary_large_image");
  });

  it("o 404 tem título e todas as páginas ligam o ícone", () => {
    for (const dir of OUTPUTS) {
      expect(page(dir, "404"), dir).toMatch(/<title>[^<]+<\/title>/);
      for (const file of htmlFiles(dir)) {
        expect(tags(markup(file), "link").some((tag) => tag.rel === "icon"), file).toBe(true);
      }
    }
  });

  it("og.png tem 1200 × 630 e até 150 KB", () => {
    const png = readFileSync("public/og.png");
    expect([png.readUInt32BE(16), png.readUInt32BE(20)]).toEqual([1200, 630]);
    expect(statSync("public/og.png").size).toBeLessThanOrEqual(150 * 1024);
    expect(existsSync("out/og.png")).toBe(true);
  });
});

describe("sitemap e robots", () => {
  it.each(OUTPUTS)("%s: o sitemap lista exatamente as páginas dos três idiomas", (dir) => {
    const pages = htmlFiles(dir)
      .map((file) => slashPath(dir, file))
      .filter((file) => /^(pt|en|eo)\//.test(file) && !file.includes("/_vazio/"))
      .map((file) => `/${file.replace(/index\.html$/, "")}`);
    const urls = sitemapUrls(dir);
    expect(urls.map((url) => url.pathname).sort()).toEqual(pages.sort());
    for (const url of urls) expect(url.origin).toBe(siteOrigin(dir));
  });

  it.each(Object.entries(HIDDEN))("%s: o projeto oculto não aparece", (dir, slug) => {
    expect(readFileSync(join(dir, "sitemap.xml"), "utf8")).not.toContain(slug);
  });

  it.each(OUTPUTS)("%s: robots.txt aponta o sitemap", (dir) => {
    expect(readFileSync(join(dir, "robots.txt"), "utf8")).toContain(`Sitemap: ${siteOrigin(dir)}/sitemap.xml`);
  });
});

describe("nota de visitas", () => {
  const notes = { pt: pt.Common.footer.analytics, en: en.Common.footer.analytics, eo: eo.Common.footer.analytics };

  it("aparece nos três idiomas com a contagem ligada", () => {
    for (const [locale, note] of Object.entries(notes)) {
      expect(page("out-fixture", `/${locale}/`), locale).toContain(note);
    }
  });

  it("não aparece com a contagem desligada", () => {
    for (const dir of ["out", "out-conservative", "out-fixture-conservative"]) {
      for (const file of htmlFiles(dir)) {
        const html = markup(file);
        for (const note of Object.values(notes)) expect(html, file).not.toContain(note);
      }
    }
  });
});

describe("capas na lista de projetos", () => {
  it("só a primeira, que é o maior elemento da abertura, carrega de imediato", () => {
    const loading = tags(page("out-fixture", "/pt/projetos/"), "img").map((tag) => tag.loading);
    expect(loading).toEqual(["eager", ...loading.slice(1).map(() => "lazy")]);
    expect(loading.length).toBeGreaterThan(1);
  });
});
