import { expect, test } from "@playwright/test";

// Site construído com o conteúdo da fixture, modo conservador (porta 3202): ver scripts/build-variant.mjs.
test.use({ baseURL: "http://localhost:3202" });

test("o Início mostra só o destaque que não está oculto", async ({ page }) => {
  await page.goto("/pt/");
  const cards = page.getByRole("article");
  await expect(cards).toHaveCount(1);
  await expect(cards.first().getByRole("heading", { level: 3 })).toHaveText("Projeto de Exemplo");
});

test("a lista de projetos tem um cartão e uma linha, sem o filtro de uma área que ficou oculta", async ({ page }) => {
  await page.goto("/pt/projetos/");
  await expect(page.getByRole("article").getByRole("heading", { level: 3 })).toHaveText(["Projeto de Exemplo"]);
  await expect(page.getByRole("table", { name: "Outros projetos" }).locator("tbody tr")).toHaveCount(1);
  await expect(page.locator('p[role="status"]')).toHaveText("2 projetos");
  await expect(page.getByRole("group", { name: "Área" }).locator("label")).toHaveText([
    "Todas as áreas",
    "Backend/dados",
    "Web",
    "Mobile",
  ]);
});

for (const locale of ["pt", "en", "eo"]) {
  test(`/${locale}/projetos/exemplo-ia/ devolve 404`, async ({ page }) => {
    const response = await page.goto(`/${locale}/projetos/exemplo-ia/`);
    expect(response?.status()).toBe(404);
  });
}

test("o estudo de caso que não está oculto abre normalmente", async ({ page }) => {
  const response = await page.goto("/pt/projetos/exemplo-destaque/");
  expect(response?.status()).toBe(200);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Projeto de Exemplo");
});

for (const path of ["/pt/", "/en/", "/eo/", "/eo/sobre/", "/eo/projetos/", "/pt/sobre/", "/pt/contato/", "/pt/projetos/", "/pt/projetos/exemplo-destaque/"]) {
  test(`${path} não cita o projeto oculto nem a frase sobre IA`, async ({ page }) => {
    await page.goto(path);
    const text = (await page.locator("body").innerText()) + (await page.content());
    expect(text).not.toContain("Projeto de Exemplo de IA");
    expect(text).not.toContain("AI Example Project");
    expect(text).not.toContain("exemplo-ia");
    expect(text).not.toContain("Frase de exemplo sobre o uso de IA.");
    expect(text).not.toContain("Example sentence about the use of AI.");
    expect(text).not.toContain("Ekzempla Projekto pri AI");
    expect(text).not.toContain("Ekzempla frazo pri la uzo de AI.");
  });
}

test("em Sobre, o item Python mostra só a evidência que não está oculta", async ({ page }) => {
  await page.goto("/pt/sobre/");
  await expect(page.getByRole("main").getByText("Projeto Secundário de Exemplo")).toBeVisible();
  await expect(page.getByRole("main").getByText("TypeScript")).toBeVisible();
  await expect(page.getByRole("link", { name: "Projeto de Exemplo", exact: true })).toHaveAttribute(
    "href",
    "/pt/projetos/exemplo-destaque/",
  );
});
