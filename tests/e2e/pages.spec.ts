import { readFileSync } from "node:fs";
import { expect, test, type Page } from "@playwright/test";
import { realProjects } from "./helpers/real-content";

const GITHUB = "https://github.com/MarioHBS";
const LINKEDIN = "https://www.linkedin.com/in/m%C3%A1rio-henrique-braga-79993927/";
// Montado a partir de content/site (dividido em user e domain): o endereço não fica escrito aqui.
const ownerEmail = (JSON.parse(readFileSync("content/site/pt-BR.json", "utf8")) as {
  contact: { email: { user: string; domain: string } };
}).contact.email;
const OWNER_EMAIL = `${ownerEmail.user}@${ownerEmail.domain}`;

async function expectSafeExternal(page: Page, href: string) {
  const link = page.getByRole("main").getByRole("link", { name: /^(GitHub|LinkedIn)/ }).and(page.locator(`a[href="${href}"]`));
  await expect(link.first()).toHaveAttribute("rel", "noopener noreferrer");
  await expect(link.first()).toHaveAttribute("target", "_blank");
}

test.describe("navegação", () => {
  test("o Header tem Projetos, Sobre e Contato, e só o da página atual tem aria-current", async ({ page }) => {
    await page.goto("/pt/sobre/");
    const nav = page.getByRole("banner").getByRole("navigation", { name: "Principal" });
    await expect(nav.getByRole("link", { name: "Projetos" })).toBeVisible();
    await expect(nav.getByRole("link", { name: "Sobre" })).toHaveAttribute("aria-current", "page");
    await expect(nav.getByRole("link", { name: "Contato" })).not.toHaveAttribute("aria-current", "page");
    await expect(nav.getByRole("link", { name: "Projetos" })).not.toHaveAttribute("aria-current", "page");
    // A marca (link para o Início) não recebe aria-current.
    await expect(page.getByRole("banner").getByRole("link", { name: "Mário Santos" })).not.toHaveAttribute(
      "aria-current",
      /.*/,
    );
  });

  for (const [name, path, heading] of [
    ["Projetos", "/pt/projetos/", "Projetos"],
    ["Sobre", "/pt/sobre/", "Sobre"],
    ["Contato", "/pt/contato/", "Contato"],
  ] as const) {
    test(`clicar em ${name} leva a ${path}`, async ({ page }) => {
      await page.goto("/pt/");
      await page.getByRole("banner").getByRole("navigation", { name: "Principal" }).getByRole("link", { name }).click();
      await expect(page).toHaveURL(new RegExp(`${path}$`));
      await expect(page.getByRole("heading", { level: 1 })).toHaveText(heading);
    });
  }

  // Troca de pt para en, de propósito; a troca para eo está em i18n.spec.ts.
  for (const [from, to] of [
    ["/pt/sobre/", "/en/sobre/"],
    ["/pt/contato/", "/en/contato/"],
  ]) {
    test(`a troca de idioma em ${from} preserva a rota`, async ({ page }) => {
      await page.goto(from);
      await page.getByRole("banner").getByRole("link", { name: "English" }).click();
      await expect(page).toHaveURL(new RegExp(`${to}$`));
      await expect(page.locator("html")).toHaveAttribute("lang", "en");
    });
  }
});

test.describe("Início (conteúdo real)", () => {
  test("faixa com nome, título, posicionamento, botões e Ficha de 6 itens", async ({ page }) => {
    await page.goto("/pt/");
    const band = page.locator(".band");
    await expect(band.getByRole("heading", { level: 1 })).toHaveText("Mário Henrique Braga Santos");
    await expect(band).toContainText("Desenvolvedor Full-Stack / Backend");
    await expect(band).toContainText("TypeScript e PostgreSQL");

    await expect(band.locator("dt")).toHaveText(["Foco", "Stack", "Mobile", "Método", "Local", "Vaga"]);
    await expect(band.locator("dd")).toHaveCount(6);

    await expectSafeExternal(page, GITHUB);
    await expectSafeExternal(page, LINKEDIN);
  });

  test("mostra os 3 primeiros destaques, em ordem", async ({ page }) => {
    await page.goto("/pt/");
    await expect(page.getByRole("heading", { name: "Projetos em destaque" })).toBeVisible();
    const expected = realProjects("pt-BR").filter((project) => project.featured).slice(0, 3).map((project) => project.title);
    await expect(page.getByRole("article").getByRole("heading", { level: 3 })).toHaveText(expected);
    await expect(page.getByRole("link", { name: "Ver todos os projetos" })).toHaveAttribute("href", "/pt/projetos/");
  });

  // Em Esperanto vai o currículo em inglês, e o botão avisa.
  for (const [lang, file, cvLanguage, catalog] of [
    ["pt", "curriculo-mario-henrique-pt.pdf", "pt", "pt-BR"],
    ["en", "resume-mario-henrique-en.pdf", "en", "en"],
    ["eo", "resume-mario-henrique-en.pdf", "en", "eo"],
  ]) {
    test(`o botão de currículo em ${lang} baixa o PDF certo`, async ({ page }) => {
      await page.setViewportSize({ width: 360, height: 740 });
      await page.goto(`/${lang}/`);
      const label: string = JSON.parse(readFileSync(`messages/${catalog}.json`, "utf8")).Home.cv.download;
      const link = page.locator(".band").getByRole("link", { name: label });
      await expect(link).toHaveAttribute("href", `/cv/${file}`);
      await expect(link).toHaveAttribute("hreflang", cvLanguage);
      expect((await link.boundingBox())!.height).toBeGreaterThanOrEqual(44);
      expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0);

      const [download] = await Promise.all([page.waitForEvent("download"), link.click()]);
      expect(download.suggestedFilename()).toBe(file);
      const response = await page.request.get(`/cv/${file}`);
      expect(response.headers()["content-type"]).toContain("application/pdf");
    });
  }

  test("em inglês, a Ficha tem os rótulos em inglês", async ({ page }) => {
    await page.goto("/en/");
    await expect(page.locator(".band dt")).toHaveText(["Focus", "Stack", "Mobile", "Method", "Location", "Role"]);
  });
});

test.describe("Sobre (conteúdo real)", () => {
  test("mostra o resumo, a trajetória, a frase sobre IA e a stack por evidência", async ({ page }) => {
    await page.goto("/pt/sobre/");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Sobre");
    await expect(page.getByRole("main")).toContainText("formado em Ciência da Computação pela UFMA");
    await expect(page.getByRole("heading", { name: "Trajetória" })).toBeVisible();
    await expect(page.getByRole("heading", { level: 3 }).filter({ hasText: /UFMA|Big Labs|Smart Mobile Pro|Projetos próprios/ })).toHaveCount(5);
    await expect(page.getByRole("heading", { name: "Como trabalho" })).toBeVisible();
    await expect(page.getByRole("main")).toContainText("Uso assistentes de IA no desenvolvimento");
    await expect(page.getByRole("heading", { name: "Stack por evidência" })).toBeVisible();
    await expect(page.getByRole("main").getByRole("link", { name: "Fiado" }).first()).toHaveAttribute("href", "/pt/projetos/fiado/");
  });

  test("em inglês, a trajetória traz as datas em inglês", async ({ page }) => {
    await page.goto("/en/sobre/");
    await expect(page.getByRole("heading", { name: "Timeline" })).toBeVisible();
    await expect(page.getByText("Nov 2016 – Jun 2018")).toBeVisible();
    await expect(page.getByText("Jan 2026 – present")).toBeVisible();
  });
});

test.describe("Contato (conteúdo real)", () => {
  test("mostra disponibilidade, GitHub, LinkedIn e o e-mail ofuscado (com JavaScript)", async ({ page }) => {
    await page.goto("/pt/contato/");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Contato");
    await expect(page.getByRole("main")).toContainText("aberto a vagas de desenvolvedor júnior");
    await expectSafeExternal(page, GITHUB);
    await expectSafeExternal(page, LINKEDIN);
    await expect(page.locator(`a[href="mailto:${OWNER_EMAIL}"]`)).toBeVisible();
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

test.describe("rodapé", () => {
  for (const path of ["/pt/", "/pt/sobre/", "/pt/contato/"]) {
    test(`${path} tem rodapé com os links do GitHub e do LinkedIn`, async ({ page }) => {
      await page.goto(path);
      const footer = page.getByRole("contentinfo");
      await expect(footer).toContainText(/© \d{4} Mário Santos/);
      await expect(footer.locator(`a[href="${GITHUB}"]`)).toHaveAttribute("rel", "noopener noreferrer");
      await expect(footer.locator(`a[href="${LINKEDIN}"]`)).toHaveAttribute("rel", "noopener noreferrer");
    });
  }
});

test.describe("360 px de largura", () => {
  test.use({ viewport: { width: 360, height: 740 } });

  for (const path of ["pt", "en", "eo"].flatMap((lang) => [`/${lang}/sobre/`, `/${lang}/contato/`])) {
    test(`${path} não rola na horizontal`, async ({ page }) => {
      await page.goto(path);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      expect(overflow).toBeLessThanOrEqual(0);
    });
  }

  test("os links da navegação têm ao menos 44 px de altura", async ({ page }) => {
    await page.goto("/pt/");
    const nav = page.getByRole("banner").getByRole("navigation", { name: "Principal" });
    for (const name of ["Projetos", "Sobre", "Contato"]) {
      const box = await nav.getByRole("link", { name }).boundingBox();
      expect(box?.height ?? 0).toBeGreaterThanOrEqual(44);
    }
  });
});

test.describe("teclado", () => {
  test("o link para pular ao conteúdo funciona em /pt/sobre/", async ({ page }) => {
    await page.goto("/pt/sobre/");
    await page.keyboard.press("Tab");
    await expect(page.locator(":focus")).toHaveText("Pular para o conteúdo");
    await page.keyboard.press("Enter");
    await expect(page.locator("main#conteudo")).toBeFocused();
  });
});
