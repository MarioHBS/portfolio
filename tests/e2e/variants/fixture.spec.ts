import { expect, test } from "@playwright/test";

// Site construído com o conteúdo da fixture, modo normal (porta 3201): ver scripts/build-variant.mjs.
test.use({ baseURL: "http://localhost:3201" });

test.describe("Início com destaques", () => {
  test("mostra os dois destaques em ordem, cada um com capa, título-link e sem o que não é destaque", async ({ page }) => {
    await page.goto("/pt/");
    await expect(page.getByRole("heading", { name: "Projetos em destaque" })).toBeVisible();

    const cards = page.getByRole("article");
    await expect(cards).toHaveCount(2);
    await expect(cards.nth(0).getByRole("heading", { level: 3 })).toHaveText("Projeto de Exemplo");
    await expect(cards.nth(1).getByRole("heading", { level: 3 })).toHaveText("Projeto de Exemplo de IA");
    await expect(cards.nth(0).getByRole("link", { name: "Projeto de Exemplo" })).toHaveAttribute(
      "href",
      "/pt/projetos/exemplo-destaque/",
    );
    await expect(cards.nth(1).getByRole("link")).toHaveAttribute("href", "/pt/projetos/exemplo-ia/");

    for (const index of [0, 1]) {
      const image = cards.nth(index).getByRole("img");
      await expect(image).toHaveAttribute("alt", /.+/);
      await expect(image).toHaveAttribute("loading", "lazy");
      await expect(image).toHaveAttribute("width", "1280");
      await expect(image).toHaveAttribute("height", "720");
    }
    await expect(page.getByText("Projeto Secundário de Exemplo")).toHaveCount(0);
    await expect(page.getByRole("link", { name: "Ver todos os projetos" })).toHaveAttribute("href", "/pt/projetos/");
  });

  test("a Ficha e os botões aparecem com o conteúdo da fixture", async ({ page }) => {
    await page.goto("/pt/");
    await expect(page.locator(".band dt")).toHaveText(["Foco"]);
    await expect(page.getByRole("main").locator('a[href="https://example.com/linkedin"]').first()).toBeVisible();
  });
});

test.describe("Contato com e-mail", () => {
  test("hidrata sem erro e mostra o mailto: com JavaScript", async ({ page }) => {
    const problems: string[] = [];
    page.on("pageerror", (error) => problems.push(`pageerror: ${error.message}`));
    page.on("console", (message) => {
      if (message.type() === "error" && !message.text().includes("Failed to load resource")) {
        problems.push(`console.error: ${message.text()}`);
      }
    });

    await page.goto("/pt/contato/");
    const link = page.locator('a[href="mailto:nome@example.com"]');
    await expect(link).toBeVisible();
    await expect(link).toHaveText("nome@example.com");
    await page.waitForLoadState("networkidle");
    expect(problems).toEqual([]);
  });

  test("sem JavaScript, mostra só o aviso e nenhum mailto:", async ({ browser, baseURL }) => {
    const context = await browser.newContext({ javaScriptEnabled: false, baseURL, locale: "pt-BR" });
    const page = await context.newPage();
    await page.goto("/pt/contato/");
    await expect(page.getByText("Ative o JavaScript para ver o endereço.")).toBeVisible();
    await expect(page.locator('a[href^="mailto:"]')).toHaveCount(0);
    await context.close();
  });
});

test.describe("Sobre com evidências", () => {
  test("mostra a frase sobre IA e as evidências: link para o destaque, texto para o não destaque", async ({ page }) => {
    await page.goto("/pt/sobre/");
    await expect(page.getByRole("main")).toContainText("Frase de exemplo sobre o uso de IA.");
    await expect(page.getByRole("heading", { name: "Stack por evidência" })).toBeVisible();
    await expect(page.getByRole("link", { name: "Projeto de Exemplo de IA" })).toHaveAttribute(
      "href",
      "/pt/projetos/exemplo-ia/",
    );
    await expect(page.getByRole("main").getByText("Projeto Secundário de Exemplo")).toBeVisible();
    await expect(page.getByRole("link", { name: "Projeto Secundário de Exemplo" })).toHaveCount(0);
    await expect(page.getByRole("heading", { name: "Trajetória" })).toBeVisible();
  });
});
