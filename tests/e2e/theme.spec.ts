import { expect, test, type Page } from "@playwright/test";

const DARK_BG = "rgb(10, 18, 32)";
const LIGHT_BG = "rgb(255, 255, 255)";

const background = (page: Page) =>
  page.evaluate(() => getComputedStyle(document.body).backgroundColor);

test.describe("sem escolha salva, segue o sistema", () => {
  test.describe("sistema escuro", () => {
    test.use({ colorScheme: "dark" });
    test("fundo escuro", async ({ page }) => {
      await page.goto("/pt/");
      expect(await background(page)).toBe(DARK_BG);
    });
  });

  test.describe("sistema claro", () => {
    test.use({ colorScheme: "light" });
    test("fundo claro", async ({ page }) => {
      await page.goto("/pt/");
      expect(await background(page)).toBe(LIGHT_BG);
    });
  });
});

test.describe("sem flash: a escolha salva vale sem depender do JavaScript do React", () => {
  async function blockReactJs(page: Page) {
    // Só os .js: o glob sem `.js` aborta também o CSS e deixa o fundo transparente.
    await page.route("**/_next/static/**/*.js", (route) => route.abort());
  }

  test.describe("sistema claro, escolha escuro", () => {
    test.use({ colorScheme: "light" });
    test("fundo escuro", async ({ page }) => {
      await page.addInitScript(() => localStorage.setItem("theme", "dark"));
      await blockReactJs(page);
      await page.goto("/pt/");
      await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
      expect(await background(page)).toBe(DARK_BG);
    });
  });

  test.describe("sistema escuro, escolha claro", () => {
    test.use({ colorScheme: "dark" });
    test("fundo claro", async ({ page }) => {
      await page.addInitScript(() => localStorage.setItem("theme", "light"));
      await blockReactJs(page);
      await page.goto("/pt/");
      await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
      expect(await background(page)).toBe(LIGHT_BG);
    });
  });
});

test.describe("botão de tema", () => {
  test.use({ colorScheme: "light" });

  test("cicla sistema → claro → escuro → sistema, grava e sobrevive ao reload", async ({ page }) => {
    await page.goto("/pt/");
    const button = page.getByRole("button", { name: /^Tema/ });
    const stored = () => page.evaluate(() => localStorage.getItem("theme"));

    await expect(button).toHaveText("Tema · Sistema");
    expect(await stored()).toBeNull();

    await button.click();
    await expect(button).toHaveText("Tema · Claro");
    expect(await stored()).toBe("light");
    await expect(page.locator("html")).toHaveAttribute("data-theme", "light");

    await button.click();
    await expect(button).toHaveText("Tema · Escuro");
    expect(await stored()).toBe("dark");
    expect(await background(page)).toBe(DARK_BG);

    await page.reload();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
    await expect(page.getByRole("button", { name: /^Tema/ })).toHaveText("Tema · Escuro");

    await page.getByRole("button", { name: /^Tema/ }).click();
    await expect(page.getByRole("button", { name: /^Tema/ })).toHaveText("Tema · Sistema");
    expect(await stored()).toBeNull();
    await expect(page.locator("html")).not.toHaveAttribute("data-theme");
  });

  test("a escolha continua valendo depois de trocar de idioma", async ({ page }) => {
    await page.goto("/pt/");
    const button = page.getByRole("button", { name: /^Tema/ });
    await button.click();
    await button.click();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");

    await page.getByRole("link", { name: "English" }).click();
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
    expect(await background(page)).toBe(DARK_BG);
  });
});

test.describe("fontes", () => {
  test("Inter e Space Grotesk estão carregadas e aplicadas", async ({ page }) => {
    await page.goto("/pt/");
    await page.evaluate(() => document.fonts.ready);

    const loaded = (family: string) =>
      page.evaluate(
        (name) => [...document.fonts].some((font) => font.family.includes(name) && font.status === "loaded"),
        family,
      );
    expect(await loaded("Inter")).toBe(true);
    expect(await loaded("Space Grotesk")).toBe(true);

    const headingFamily = await page.getByRole("heading", { level: 1 }).evaluate(
      (element) => getComputedStyle(element).fontFamily,
    );
    expect(headingFamily).toMatch(/^["']?Space Grotesk/);
  });
});
