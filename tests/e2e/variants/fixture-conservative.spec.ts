import { expect, test } from "@playwright/test";

// Site construído com o conteúdo da fixture, modo conservador (porta 3202): ver scripts/build-variant.mjs.
test.use({ baseURL: "http://localhost:3202" });

test("o Início mostra só o destaque que não está oculto", async ({ page }) => {
  await page.goto("/pt/");
  const cards = page.getByRole("article");
  await expect(cards).toHaveCount(1);
  await expect(cards.first().getByRole("heading", { level: 3 })).toHaveText("Projeto de Exemplo");
});

for (const path of ["/pt/", "/en/", "/pt/sobre/", "/pt/contato/"]) {
  test(`${path} não cita o projeto oculto nem a frase sobre IA`, async ({ page }) => {
    await page.goto(path);
    const text = (await page.locator("body").innerText()) + (await page.content());
    expect(text).not.toContain("Projeto de Exemplo de IA");
    expect(text).not.toContain("AI Example Project");
    expect(text).not.toContain("exemplo-ia");
    expect(text).not.toContain("Frase de exemplo sobre o uso de IA.");
    expect(text).not.toContain("Example sentence about the use of AI.");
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
