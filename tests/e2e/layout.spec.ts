import { expect, test } from "@playwright/test";

test.describe("360 px de largura", () => {
  test.use({ viewport: { width: 360, height: 740 } });

  for (const path of ["/pt/", "/en/", "/pt/projetos/"]) {
    test(`${path} não rola na horizontal`, async ({ page }) => {
      await page.goto(path);
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - window.innerWidth,
      );
      expect(overflow).toBeLessThanOrEqual(0);
    });
  }
});

test.describe("teclado", () => {
  test("o primeiro foco é o link para pular ao conteúdo e Enter leva o foco ao main", async ({ page }) => {
    await page.goto("/pt/");
    await page.keyboard.press("Tab");
    await expect(page.locator(":focus")).toHaveText("Pular para o conteúdo");
    await page.keyboard.press("Enter");
    await expect(page.locator("main#conteudo")).toBeFocused();
  });
});

test.describe("alvos de toque", () => {
  test("o botão de tema e os links de idioma têm ao menos 44 px de altura", async ({ page }) => {
    await page.goto("/pt/");
    const targets = [
      page.getByRole("button", { name: /^Tema/ }),
      page.getByRole("link", { name: "Português" }),
      page.getByRole("link", { name: "English" }),
    ];
    for (const target of targets) {
      const box = await target.boundingBox();
      expect(box?.height ?? 0).toBeGreaterThanOrEqual(44);
    }
  });
});
