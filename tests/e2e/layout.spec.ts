import { expect, test } from "@playwright/test";

test.describe("360 px de largura", () => {
  test.use({ viewport: { width: 360, height: 740 } });

  for (const path of ["/pt/", "/en/", "/eo/", "/pt/projetos/", "/eo/projetos/"]) {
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
  test("o botão de tema e os links de idioma têm ao menos 44 × 44 px", async ({ page }) => {
    await page.goto("/pt/");
    const targets = [
      page.getByRole("button", { name: /^Tema/ }),
      page.getByRole("link", { name: "Português" }),
      page.getByRole("link", { name: "English" }),
      page.getByRole("link", { name: "Esperanto" }),
    ];
    for (const target of targets) {
      const box = await target.boundingBox();
      expect(box?.height ?? 0).toBeGreaterThanOrEqual(44);
      expect(box?.width ?? 0).toBeGreaterThanOrEqual(44);
    }
  });
});

test("a 360 px, os itens do Header em Esperanto não se sobrepõem", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 740 });
  await page.goto("/eo/");
  const header = page.getByRole("banner");
  const items = await header.locator("a, button").all();
  // Marca, 3 links de navegação, 3 idiomas e o botão de tema.
  expect(items).toHaveLength(8);
  const boxes = await Promise.all(items.map(async (item) => (await item.boundingBox())!));
  for (const [i, a] of boxes.entries()) {
    for (const b of boxes.slice(i + 1)) {
      const overlaps = a.x < b.x + b.width && b.x < a.x + a.width && a.y < b.y + b.height && b.y < a.y + a.height;
      expect(overlaps, `${JSON.stringify(a)} x ${JSON.stringify(b)}`).toBe(false);
    }
  }
});
