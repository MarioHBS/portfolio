import { expect, test, type Page } from "@playwright/test";

// Site construído com o conteúdo da fixture, modo normal (porta 3201): ver scripts/build-variant.mjs.
test.use({ baseURL: "http://localhost:3201" });

// Esta variante liga a contagem de visitas; o script da Vercel não existe fora dela.
test.beforeEach(async ({ page }) => {
  await page.route("**/_vercel/**", (route) => route.fulfill({ contentType: "text/javascript", body: "" }));
});

/** Erros de página e de console (menos o de recurso que não carregou), para conferir a hidratação. */
function watchErrors(page: Page): string[] {
  const problems: string[] = [];
  page.on("pageerror", (error) => problems.push(`pageerror: ${error.message}`));
  page.on("console", (message) => {
    if (message.type() === "error" && !message.text().includes("Failed to load resource")) {
      problems.push(`console.error: ${message.text()}`);
    }
  });
  return problems;
}

const horizontalOverflow = (page: Page) =>
  page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);

async function expectNewTab(page: Page, name: string, href: string) {
  const link = page.getByRole("main").getByRole("link", { name });
  await expect(link).toHaveAttribute("href", href);
  await expect(link).toHaveAttribute("rel", "noopener noreferrer");
  await expect(link).toHaveAttribute("target", "_blank");
}

test.describe("Projetos: lista", () => {
  const CARD_TITLES = ["Projeto de Exemplo", "Projeto de Exemplo de IA"];

  const parts = (page: Page) => ({
    areas: page.getByRole("group", { name: "Área" }),
    types: page.getByRole("group", { name: "Tipo" }),
    status: page.locator('p[role="status"]'),
    cards: page.getByRole("article"),
    featured: page.getByRole("heading", { level: 2, name: "Estudos de caso" }),
    others: page.getByRole("heading", { level: 2, name: "Outros projetos" }),
    rows: page.getByRole("table", { name: "Outros projetos" }).locator("tbody tr"),
  });

  test("mostra os cartões em ordem, a tabela, o contador e os controles habilitados", async ({ page }) => {
    const problems = watchErrors(page);
    await page.goto("/pt/projetos/");
    const { areas, types, status, cards, featured, others, rows } = parts(page);

    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Projetos");
    await expect(page.getByRole("main")).toContainText("Filtre por área e por tipo.");
    await expect(featured).toBeVisible();
    await expect(cards.getByRole("heading", { level: 3 })).toHaveText(CARD_TITLES);
    await expect(others).toBeVisible();
    await expect(rows).toHaveCount(1);
    await expect(rows).toContainText("Projeto Secundário de Exemplo");
    await expect(rows).toContainText("2023 – atual");
    await expect(rows.getByRole("link")).toHaveCount(1);
    await expectNewTab(page, "Código", "https://example.com/codigo-secundario");
    await expect(status).toHaveText("3 projetos");

    await expect(areas.locator("label")).toHaveText(["Todas as áreas", "Backend/dados", "Web", "Mobile", "Dados/IA"]);
    await expect(types.locator("label")).toHaveText(["Todos os tipos", "Produto", "Estudo"]);
    for (const radio of await page.getByRole("radio").all()) await expect(radio).toBeEnabled();
    for (const label of await page.locator("fieldset label").all()) {
      expect((await label.boundingBox())?.height ?? 0).toBeGreaterThanOrEqual(44);
    }
    await expect(page.getByRole("button", { name: "Limpar filtros" })).toHaveCount(0);

    await page.waitForLoadState("networkidle");
    expect(problems).toEqual([]);
  });

  test("filtra por área e tipo sem recarregar a página e limpa os filtros", async ({ page }) => {
    await page.goto("/pt/projetos/");
    const { areas, types, status, cards, featured, others, rows } = parts(page);
    const url = page.url();
    await expect(areas.getByRole("radio", { name: "Mobile" })).toBeEnabled();
    await page.evaluate(() => Object.assign(window, { semRecarga: true }));

    await areas.getByRole("radio", { name: "Mobile" }).check();
    await expect(status).toHaveText("1 projeto");
    await expect(rows).toHaveCount(1);
    await expect(cards).toHaveCount(0);
    await expect(featured).toHaveCount(0);

    await areas.getByRole("radio", { name: "Web" }).check();
    await expect(status).toHaveText("1 projeto");
    await expect(cards.getByRole("heading", { level: 3 })).toHaveText(["Projeto de Exemplo"]);
    await expect(others).toHaveCount(0);

    await areas.getByRole("radio", { name: "Todas as áreas" }).check();
    await types.getByRole("radio", { name: "Produto" }).check();
    await expect(status).toHaveText("1 projeto");
    await expect(cards.getByRole("heading", { level: 3 })).toHaveText(["Projeto de Exemplo"]);
    await expect(others).toHaveCount(0);

    await types.getByRole("radio", { name: "Estudo" }).check();
    await expect(status).toHaveText("2 projetos");
    await expect(cards.getByRole("heading", { level: 3 })).toHaveText(["Projeto de Exemplo de IA"]);
    await expect(rows).toHaveCount(1);

    await areas.getByRole("radio", { name: "Web" }).check();
    await expect(status).toHaveText("Nenhum projeto");
    await expect(page.getByText("Nenhum projeto com esses filtros.")).toBeVisible();
    await expect(featured).toHaveCount(0);
    await expect(others).toHaveCount(0);

    await page.getByRole("button", { name: "Limpar filtros" }).click();
    await expect(status).toHaveText("3 projetos");
    await expect(status).toBeFocused();
    await expect(areas.getByRole("radio", { name: "Todas as áreas" })).toBeChecked();
    await expect(types.getByRole("radio", { name: "Todos os tipos" })).toBeChecked();

    expect(page.url()).toBe(url);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Projetos");
    expect(await page.evaluate(() => "semRecarga" in window)).toBe(true);
  });

  test("filtra só pelo teclado", async ({ page }) => {
    await page.goto("/pt/projetos/");
    const { areas, status, cards } = parts(page);
    const first = areas.getByRole("radio", { name: "Todas as áreas" });
    await expect(first).toBeEnabled();
    for (let tabs = 0; tabs < 20; tabs++) {
      await page.keyboard.press("Tab");
      if (await first.evaluate((element) => element === document.activeElement)) break;
    }
    await expect(first).toBeFocused();
    await page.keyboard.press("ArrowDown");
    await expect(areas.getByRole("radio", { name: "Backend/dados" })).toBeChecked();
    await expect(status).toHaveText("1 projeto");
    await expect(cards.getByRole("heading", { level: 3 })).toHaveText(["Projeto de Exemplo"]);
  });

  test("sem JavaScript, mostra os três itens e os controles ficam desabilitados", async ({ browser, baseURL }) => {
    const context = await browser.newContext({ javaScriptEnabled: false, baseURL, locale: "pt-BR" });
    const page = await context.newPage();
    await page.goto("/pt/projetos/");
    const { cards, rows } = parts(page);
    await expect(cards).toHaveCount(2);
    await expect(rows).toHaveCount(1);
    await expect(page.getByRole("radio")).toHaveCount(8);
    for (const radio of await page.getByRole("radio").all()) await expect(radio).toBeDisabled();
    await context.close();
  });

  test("em inglês, traz os textos em inglês e hidrata sem erro", async ({ page }) => {
    const problems = watchErrors(page);
    await page.goto("/en/projetos/");
    const main = page.getByRole("main");
    await expect(page.locator('p[role="status"]')).toHaveText("3 projects");
    await expect(main.getByRole("heading", { level: 2, name: "Case studies" })).toBeVisible();
    await expect(main.getByRole("table", { name: "Other projects" })).toContainText("2023 – present");
    await expectNewTab(page, "Code", "https://example.com/codigo-secundario");
    await expect(main.getByRole("radio", { name: "All areas" })).toBeEnabled();
    await page.waitForLoadState("networkidle");
    expect(problems).toEqual([]);
  });

  test.describe("360 px de largura", () => {
    test.use({ viewport: { width: 360, height: 740 } });

    for (const path of ["pt", "en", "eo"].flatMap((lang) => [`/${lang}/projetos/`, `/${lang}/projetos/exemplo-destaque/`])) {
      test(`${path} não rola na horizontal`, async ({ page }) => {
        await page.goto(path);
        await page.waitForLoadState("networkidle");
        expect(await horizontalOverflow(page)).toBeLessThanOrEqual(0);
      });
    }
  });
});

test.describe("Projetos: estudo de caso", () => {
  const PATH = "/pt/projetos/exemplo-destaque/";
  const DIAGRAM = 'div[role="img"][aria-label="Diagrama de exemplo"]';

  test("cabeçalho com título, período, tipo, áreas, links e voltar", async ({ page }) => {
    const problems = watchErrors(page);
    await page.goto(PATH);
    const header = page.locator("article > header");

    await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Projeto de Exemplo");
    await expect(header.locator("dt")).toHaveText(["Período", "Tipo", "Áreas"]);
    await expect(header.locator("dd").nth(0)).toHaveText("2024–2025");
    await expect(header.locator("dd").nth(1)).toHaveText("Produto");
    await expect(header.locator("dd").nth(2).locator("li")).toHaveText(["Web", "Backend/dados"]);
    await expectNewTab(page, "Código", "https://example.com/codigo");
    await expectNewTab(page, "Demonstração", "https://example.com/demo");
    await expect(page.getByRole("banner").getByRole("link", { name: "Projetos" })).toHaveAttribute("aria-current", "page");

    await page.waitForLoadState("networkidle");
    expect(problems).toEqual([]);

    const back = page.getByRole("link", { name: "← Todos os projetos" });
    await expect(back).toHaveAttribute("href", "/pt/projetos/");
    await back.click();
    await expect(page).toHaveURL(/\/pt\/projetos\/$/);
  });

  test("corpo com a introdução, as 7 seções em ordem, o link e o diagrama", async ({ page }) => {
    await page.goto(PATH);
    const article = page.getByRole("article");
    await expect(article.getByRole("heading", { level: 2 })).toHaveText([
      "Contexto e problema",
      "Meu papel",
      "Decisões técnicas e o porquê",
      "Como foi testado",
      "Resultado e status",
      "Stack, links e capturas",
      "O que faria diferente hoje",
    ]);
    const introBeforeFirstSection = await article.evaluate((element) => {
      const intro = [...element.querySelectorAll("p")].find((p) => p.textContent === "Texto antes da primeira seção.");
      const heading = element.querySelector("h2");
      return Boolean(intro && heading && intro.compareDocumentPosition(heading) & Node.DOCUMENT_POSITION_FOLLOWING);
    });
    expect(introBeforeFirstSection).toBe(true);
    await expectNewTab(page, "referência", "https://example.org/referencia");
    await expect(page.locator(`${DIAGRAM} > svg`)).toBeVisible();
    await expect(article.locator("figcaption")).toHaveText("Legenda de exemplo.");
  });

  for (const colorScheme of ["light", "dark"] as const) {
    test(`o preenchimento do diagrama acompanha o --accent no tema ${colorScheme}`, async ({ page }) => {
      await page.emulateMedia({ colorScheme });
      await page.goto(PATH);
      const [fill, accent] = await page.locator(`${DIAGRAM} rect`).evaluate((rect) => {
        const probe = document.createElement("span");
        probe.style.color = "var(--accent)";
        document.body.append(probe);
        const colors = [getComputedStyle(rect).fill, getComputedStyle(probe).color];
        probe.remove();
        return colors;
      });
      expect(fill).toBe(accent);
      expect(fill).toBe(colorScheme === "light" ? "rgb(31, 58, 95)" : "rgb(127, 163, 219)");
    });
  }

  test("a 6ª seção termina com a stack e as capturas", async ({ page }) => {
    await page.goto(PATH);
    const section = page.locator("article section").nth(5);
    await expect(section.getByRole("heading", { level: 2 })).toHaveText("Stack, links e capturas");
    await expect(section.getByRole("heading", { level: 3 })).toHaveText(["Stack", "Capturas de tela"]);
    expect(await section.evaluate((element) => [...element.children].map((child) => child.tagName))).toEqual([
      "H2",
      "P",
      "H3",
      "UL",
      "H3",
      "DIV",
    ]);
    await expect(section.locator("ul li")).toHaveText(["TypeScript", "PostgreSQL"]);

    const images = section.locator("img");
    await expect(images).toHaveCount(2);
    for (const image of await images.all()) {
      await expect(image).toHaveAttribute("alt", /.+/);
      await expect(image).toHaveAttribute("loading", "lazy");
      await expect(image).toHaveAttribute("width", "1280");
      await expect(image).toHaveAttribute("height", "720");
    }
  });

  test("em inglês, traz os textos em inglês e hidrata sem erro", async ({ page }) => {
    const problems = watchErrors(page);
    await page.goto("/en/projetos/exemplo-destaque/");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Example Project");
    await expect(page.locator("article > header dd").nth(1)).toHaveText("Product");
    await expect(page.getByRole("heading", { level: 3, name: "Screenshots" })).toBeVisible();
    await expect(page.getByRole("link", { name: "← All projects" })).toBeVisible();
    await expectNewTab(page, "Code", "https://example.com/codigo");
    await page.waitForLoadState("networkidle");
    expect(problems).toEqual([]);
  });

  test.describe("360 px de largura", () => {
    test.use({ viewport: { width: 360, height: 740 } });

    test("o bloco de código largo rola sozinho, também pelo teclado", async ({ page }) => {
      await page.goto(PATH);
      const block = page.locator("article pre").filter({ hasText: "exemplo/xxx" });
      await expect(block).toHaveAttribute("tabindex", "0");
      expect(await block.evaluate((element) => element.scrollWidth - element.clientWidth)).toBeGreaterThan(0);
      await block.focus();
      await expect(block).toBeFocused();
      await page.keyboard.press("ArrowRight");
      await expect.poll(() => block.evaluate((element) => element.scrollLeft)).toBeGreaterThan(0);
      expect(await horizontalOverflow(page)).toBeLessThanOrEqual(0);
    });
  });
});

test.describe("Projetos: navegação", () => {
  for (const [from, name] of [
    ["/pt/", "o cartão do Início"],
    ["/pt/sobre/", "o link de evidência de Sobre"],
  ]) {
    test(`${name} leva ao estudo de caso`, async ({ page }) => {
      await page.goto(from);
      await page.getByRole("main").getByRole("link", { name: "Projeto de Exemplo de IA" }).click();
      await expect(page).toHaveURL(/\/pt\/projetos\/exemplo-ia\/$/);
      await expect(page.getByRole("heading", { level: 1 })).toHaveText("Projeto de Exemplo de IA");
    });
  }

  test("o link interno do corpo leva ao outro estudo de caso, na mesma aba", async ({ page }) => {
    await page.goto("/pt/projetos/exemplo-ia/");
    const link = page.getByRole("article").getByRole("link", { name: "o outro exemplo" });
    await expect(link).toHaveAttribute("href", "/pt/projetos/exemplo-destaque/");
    await expect(link).not.toHaveAttribute("target", /.*/);
    await link.click();
    await expect(page).toHaveURL(/\/pt\/projetos\/exemplo-destaque\/$/);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Projeto de Exemplo");
  });

  test("a troca de idioma preserva o estudo de caso", async ({ page }) => {
    await page.goto("/pt/projetos/exemplo-destaque/");
    await page.getByRole("banner").getByRole("link", { name: "English" }).click();
    await expect(page).toHaveURL(/\/en\/projetos\/exemplo-destaque\/$/);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Example Project");
  });

  for (const slug of ["exemplo-secundario", "nao-existe"]) {
    test(`/pt/projetos/${slug}/ devolve 404`, async ({ page }) => {
      const response = await page.goto(`/pt/projetos/${slug}/`);
      expect(response?.status()).toBe(404);
    });
  }
});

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

    for (const [index, width, height] of [
      [0, "1280", "720"],
      [1, "720", "1605"],
    ] as const) {
      const image = cards.nth(index).getByRole("img");
      await expect(image).toHaveAttribute("alt", /.+/);
      await expect(image).toHaveAttribute("loading", "lazy");
      await expect(image).toHaveAttribute("width", width);
      await expect(image).toHaveAttribute("height", height);
    }
    await expect(page.getByText("Projeto Secundário de Exemplo")).toHaveCount(0);
    await expect(page.getByRole("link", { name: "Ver todos os projetos" })).toHaveAttribute("href", "/pt/projetos/");
  });

  for (const [name, size] of [
    ["1280 px", { width: 1280, height: 800 }],
    ["360 px", { width: 360, height: 800 }],
  ] as const) {
    test(`a capa tem no máximo 0,63 da largura, mesmo em retrato (${name})`, async ({ page }) => {
      await page.setViewportSize(size);
      await page.goto("/pt/");
      for (const cover of await page.getByRole("article").getByRole("img").all()) {
        const box = await cover.boundingBox();
        expect(box).not.toBeNull();
        expect(box!.height / box!.width).toBeLessThanOrEqual(0.63);
      }
    });
  }

  test("a galeria em retrato ganha o leiaute próprio; a em paisagem, não", async ({ page }) => {
    await page.goto("/pt/projetos/exemplo-ia/");
    const portrait = page.locator("article section").nth(5).locator("div[data-layout]");
    await expect(portrait).toHaveAttribute("data-layout", "portrait");
    await page.goto("/pt/projetos/exemplo-destaque/");
    await expect(page.locator("article section").nth(5).locator("div[data-layout]")).toHaveCount(0);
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
