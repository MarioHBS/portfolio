import { readFileSync } from "node:fs";
import { expect, test, type Page } from "@playwright/test";
import { realProjects } from "./helpers/real-content";

// Conteúdo real em modo normal (porta 3200): os destaques de content/projects/ (etapa 005, spec §4.9).
// Os rótulos em Esperanto vêm do catálogo, porque o dono pode mudar o glossário.
const eo = JSON.parse(readFileSync("messages/eo.json", "utf8"));
const LOCALES = [
  { path: "pt", content: "pt-BR", title: "Projetos", area: "Área", all: "Todas as áreas", mobile: "Mobile", cards: "Estudos de caso" },
  { path: "en", content: "en", title: "Projects", area: "Area", all: "All areas", mobile: "Mobile", cards: "Case studies" },
  {
    path: "eo",
    content: "eo",
    title: eo.Projects.title as string,
    area: eo.Projects.filters.area as string,
    all: eo.Projects.filters.allAreas as string,
    mobile: eo.Areas.mobile as string,
    cards: eo.Projects.featured.title as string,
  },
] as const;

const horizontalOverflow = (page: Page) =>
  page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);

for (const locale of LOCALES) {
  const projects = realProjects(locale.content);
  const cards = projects.filter((project) => project.featured);
  const rows = projects.filter((project) => !project.featured);
  const isMobile = (project: { areas: string[] }) => project.areas.includes("mobile");

  test.describe(`/${locale.path}/projetos/`, () => {
    test("mostra um cartão por estudo de caso e uma linha por outro projeto, em ordem, com Projetos marcado no Header", async ({ page }) => {
      await page.goto(`/${locale.path}/projetos/`);
      const main = page.getByRole("main");
      await expect(main.getByRole("heading", { level: 1 })).toHaveText(locale.title);
      await expect(main.getByRole("article").getByRole("heading", { level: 3 })).toHaveText(cards.map((p) => p.title));
      const table = page.getByRole("table").locator("tbody tr");
      await expect(table).toHaveCount(rows.length);
      for (const [index, project] of rows.entries()) await expect(table.nth(index)).toContainText(project.title);
      await expect(page.locator('p[role="status"]')).toContainText(String(projects.length));
      await expect(page.getByRole("radio").first()).toBeEnabled();
      await expect(page.getByRole("banner").getByRole("link", { name: locale.title, exact: true })).toHaveAttribute(
        "aria-current",
        "page",
      );
    });

    test("o filtro por área Mobile deixa só os projetos mobile", async ({ page }) => {
      await page.goto(`/${locale.path}/projetos/`);
      const areas = page.getByRole("group", { name: locale.area });
      await areas.getByRole("radio", { name: locale.mobile }).check();
      await expect(page.getByRole("article").getByRole("heading", { level: 3 })).toHaveText(cards.filter(isMobile).map((p) => p.title));
      await expect(page.getByRole("table").locator("tbody tr")).toHaveCount(rows.filter(isMobile).length);
      await areas.getByRole("radio", { name: locale.all }).check();
      await expect(page.getByRole("article")).toHaveCount(cards.length);
      await expect(page.getByRole("table").locator("tbody tr")).toHaveCount(rows.length);
    });
  });
}

test("a pasta sentinela não existe mais", async ({ page }) => {
  const response = await page.goto("/pt/projetos/_vazio/");
  expect(response?.status()).toBe(404);
});

test.describe("capa e galeria (spec §4.6)", () => {
  test("a capa do cartão tem no máximo 0,63 da largura", async ({ page }) => {
    for (const path of ["/pt/", "/pt/projetos/"]) {
      await page.goto(path);
      for (const cover of await page.getByRole("article").getByRole("img").all()) {
        const box = await cover.boundingBox();
        expect(box, path).not.toBeNull();
        expect(box!.height / box!.width, path).toBeLessThanOrEqual(0.63);
      }
    }
  });

  test("a galeria do Fiado, só com capturas em retrato, ganha o leiaute próprio", async ({ page }) => {
    await page.goto("/pt/projetos/fiado/");
    const gallery = page.locator("div[data-layout]");
    await expect(gallery).toHaveAttribute("data-layout", "portrait");
    await expect(gallery.getByRole("img")).toHaveCount(5);
    for (const image of await gallery.getByRole("img").all()) {
      const box = await image.boundingBox();
      expect(box!.width).toBeLessThanOrEqual(320 + 2);
      expect(box!.height).toBeGreaterThan(box!.width);
    }
  });

  test("a galeria do Hub, em paisagem, fica com o leiaute padrão", async ({ page }) => {
    await page.goto("/pt/projetos/hub-gestao-projetos/");
    await expect(page.locator("div[data-layout]")).toHaveCount(0);
  });
});

test.describe("360 px de largura", () => {
  test.use({ viewport: { width: 360, height: 740 } });

  const paths = ["", "projetos/", "sobre/", ...realProjects("pt-BR").filter((project) => project.featured).map((project) => `projetos/${project.slug}/`)];
  for (const lang of ["pt", "en", "eo"]) {
    for (const path of paths) {
      test(`/${lang}/${path} não rola na horizontal`, async ({ page }) => {
        await page.goto(`/${lang}/${path}`);
        expect(await horizontalOverflow(page)).toBeLessThanOrEqual(0);
      });
    }
  }

  test("a contagem de projetos em Esperanto usa o plural certo", async ({ page }) => {
    const plural = /other \{# ([^}]*)\}/.exec(eo.Projects.count)?.[1];
    await page.goto("/eo/projetos/");
    await expect(page.locator('p[role="status"]')).toHaveText(`${realProjects("eo").length} ${plural}`);
  });

  for (const lang of ["pt", "eo"]) test(`o diagrama do Hub cabe e fica legível (${lang})`, async ({ page }) => {
    await page.goto(`/${lang}/projetos/hub-gestao-projetos/`);
    const figure = page.locator("figure").first();
    await figure.scrollIntoViewIfNeeded();
    const svg = figure.locator("svg");
    const box = await svg.boundingBox();
    expect(box!.width).toBeLessThanOrEqual(360);
    // Escala do desenho (viewBox de 320): abaixo de 0,85 o texto de 14 unidades passa a menos de 12 px.
    expect(box!.width / 320).toBeGreaterThanOrEqual(0.85);
    // Nenhum rótulo passa da largura do desenho.
    const clipped = await svg.evaluate((root: SVGSVGElement) =>
      [...root.querySelectorAll("text")]
        .filter((text) => {
          const { x, width } = text.getBBox();
          return x < 0 || x + width > root.viewBox.baseVal.width;
        })
        .map((text) => text.textContent),
    );
    expect(clipped).toEqual([]);
  });
});
