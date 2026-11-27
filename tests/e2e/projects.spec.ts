import { expect, test } from "@playwright/test";

// Conteúdo real, ainda sem projeto (porta 3200). A etapa conteudo-destaques reescreve estas asserções.

for (const [locale, title, empty, intro] of [
  ["pt", "Projetos", "Os estudos de caso estão sendo preparados.", "Filtre por área e por tipo."],
  ["en", "Projects", "The case studies are being prepared.", "Filter by area and by type."],
] as const) {
  test(`/${locale}/projetos/ mostra o estado vazio, sem filtros, com Projetos marcado no Header`, async ({ page }) => {
    await page.goto(`/${locale}/projetos/`);
    const main = page.getByRole("main");
    await expect(main.getByRole("heading", { level: 1 })).toHaveText(title);
    await expect(main).toContainText(empty);
    await expect(main).not.toContainText(intro);
    await expect(page.getByRole("radio")).toHaveCount(0);
    await expect(page.getByRole("table")).toHaveCount(0);
    await expect(page.getByRole("banner").getByRole("link", { name: title, exact: true })).toHaveAttribute(
      "aria-current",
      "page",
    );
  });
}

test("a página sentinela responde 200, é noindex e não tem a lista nem os filtros", async ({ page }) => {
  const response = await page.goto("/pt/projetos/_vazio/");
  expect(response?.status()).toBe(200);
  await expect(page.locator('meta[name="robots"][content="noindex"]').first()).toBeAttached();
  await expect(page.getByRole("heading", { level: 1, name: "Projetos" })).toHaveCount(0);
  await expect(page.getByRole("radio")).toHaveCount(0);
});

test.describe("360 px de largura", () => {
  test.use({ viewport: { width: 360, height: 740 } });

  for (const path of ["/pt/projetos/", "/en/projetos/"]) {
    test(`${path} não rola na horizontal`, async ({ page }) => {
      await page.goto(path);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      expect(overflow).toBeLessThanOrEqual(0);
    });
  }
});
