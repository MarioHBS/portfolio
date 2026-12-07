import { readFileSync } from "node:fs";
import { expect, test } from "@playwright/test";

const eo = JSON.parse(readFileSync("messages/eo.json", "utf8"));

test.describe("raiz /", () => {
  test("navegador pt-BR termina em /pt/", async ({ page }) => {
    await page.goto("/");
    await page.waitForURL("**/pt/");
  });

  test.describe("navegador en-US", () => {
    test.use({ locale: "en-US" });

    test("termina em /en/", async ({ page }) => {
      await page.goto("/");
      await page.waitForURL("**/en/");
    });
  });

  test("a escolha salva (en) vence o navegador pt-BR", async ({ page }) => {
    await page.addInitScript(() => localStorage.setItem("locale", "en"));
    await page.goto("/");
    await page.waitForURL("**/en/");
  });
});

test.describe("raiz / e Esperanto", () => {
  test.describe("navegador eo", () => {
    test.use({ locale: "eo" });

    test("termina em /eo/", async ({ page }) => {
      await page.goto("/");
      await page.waitForURL("**/eo/");
    });
  });

  test("a escolha salva (eo) vence o navegador pt-BR", async ({ page }) => {
    await page.addInitScript(() => localStorage.setItem("locale", "eo"));
    await page.goto("/");
    await page.waitForURL("**/eo/");
  });
});

test.describe("troca de idioma", () => {
  test("de pt para eo preserva a rota, lembra a escolha e marca o idioma", async ({ page }) => {
    await page.goto("/pt/projetos/");
    await page.getByRole("link", { name: "Esperanto" }).click();
    await page.waitForURL("**/eo/projetos/");
    expect(await page.evaluate(() => localStorage.getItem("locale"))).toBe("eo");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(eo.Projects.title);
    await expect(page.locator("html")).toHaveAttribute("lang", "eo");
    const link = page.getByRole("banner").getByRole("link", { name: "Esperanto" });
    await expect(link).toHaveText("EO");
    await expect(link).toHaveAttribute("lang", "eo");
    await expect(link).toHaveAttribute("aria-current", "true");
  });

  test("preserva a rota e lembra a escolha", async ({ page }) => {
    await page.goto("/pt/projetos/");
    await page.getByRole("link", { name: "English" }).click();
    await page.waitForURL("**/en/projetos/");
    expect(await page.evaluate(() => localStorage.getItem("locale"))).toBe("en");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Projects");
  });

  test("o <html lang> acompanha o idioma", async ({ page }) => {
    await page.goto("/pt/");
    await expect(page.locator("html")).toHaveAttribute("lang", "pt-BR");
    await page.goto("/en/");
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
  });
});

test.describe("conteúdo mínimo (Header e Início)", () => {
  test("o Header tem marca, link Projetos, idiomas e botão de tema", async ({ page }) => {
    await page.goto("/pt/");
    const header = page.getByRole("banner");
    await expect(header.getByRole("link", { name: "Mário Santos" })).toBeVisible();
    await expect(header.getByRole("link", { name: "Projetos" })).toBeVisible();

    const portuguese = header.getByRole("link", { name: "Português" });
    const english = header.getByRole("link", { name: "English" });
    await expect(portuguese).toHaveAttribute("aria-current", "true");
    await expect(portuguese).toHaveAttribute("lang", "pt");
    await expect(english).not.toHaveAttribute("aria-current", "true");
    await expect(english).toHaveAttribute("lang", "en");

    await expect(header.getByRole("button", { name: /^Tema/ })).toBeVisible();
  });

  test("o Início tem o h1 dentro da faixa", async ({ page }) => {
    await page.goto("/pt/");
    await expect(page.locator(".band").getByRole("heading", { level: 1 })).toHaveText(
      "Mário Henrique Braga Santos",
    );
  });
});

test.describe("404", () => {
  test("responde 404, mostra links para todos os idiomas e não gera erro de página", async ({ page }) => {
    const problems: string[] = [];
    page.on("pageerror", (error) => problems.push(`pageerror: ${error.message}`));
    page.on("console", (message) => {
      // O 404 do próprio documento (e do prefetch `__next.*.txt` no `serve`) aparece como "Failed to load resource".
      if (message.type() === "error" && !message.text().includes("Failed to load resource")) {
        problems.push(`console.error: ${message.text()}`);
      }
    });

    const response = await page.goto("/xx/");
    expect(response?.status()).toBe(404);
    await page.waitForLoadState("networkidle");

    await expect(page.locator("a[href='/pt/']")).toBeVisible();
    await expect(page.locator("a[href='/en/']")).toBeVisible();
    await expect(page.locator("a[href='/eo/']")).toBeVisible();
    await expect(page.locator("html")).toHaveAttribute("lang", "pt-BR");
    expect(await page.locator("html").count()).toBe(1);
    expect(problems).toEqual([]);
  });
});

test("as letras do Esperanto vêm das fontes do próprio site", async ({ page }) => {
  const external: string[] = [];
  page.on("request", (request) => {
    if (!/^(http:\/\/localhost:3200|data:)/.test(request.url())) external.push(request.url());
  });
  await page.goto("/eo/");
  await expect(page.locator("main")).toContainText(/[ĉĝĥĵŝŭ]/);
  await page.evaluate(() => document.fonts.ready);
  // Um h1 usa Space Grotesk; o corpo usa Inter. Pede as 6 letras às duas e exige a faixa latin-ext.
  for (const family of ["Inter", "Space Grotesk"]) {
    const ranges = await page.evaluate(
      async (name) => (await document.fonts.load(`600 16px "${name}"`, "ĉĝĥĵŝŭ")).map((face) => face.unicodeRange),
      family,
    );
    expect(ranges.some((range) => range.includes("U+100-2BA")), family).toBe(true);
  }
  expect(external).toEqual([]);
});
