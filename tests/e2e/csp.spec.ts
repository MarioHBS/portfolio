import { readFileSync } from "node:fs";
import { expect, test, type Page } from "@playwright/test";
import { sitemapPaths } from "./helpers/site";

type Header = { key: string; value: string };
const { headers } = JSON.parse(readFileSync("vercel.json", "utf8")) as { headers: { headers: Header[] }[] };
// `upgrade-insecure-requests` não faz sentido em http://localhost.
const HEADERS = Object.fromEntries(
  headers[0].headers.map(({ key, value }) => [key.toLowerCase(), value.replace("; upgrade-insecure-requests", "")]),
);

const SITES = [
  { name: "conteúdo real", dir: "out", base: "http://localhost:3200" },
  { name: "fixture com analytics", dir: "out-fixture", base: "http://localhost:3201" },
];

/** Aplica os cabeçalhos de `vercel.json` aos documentos e junta as violações de CSP. */
async function enforce(page: Page): Promise<string[]> {
  const violations: string[] = [];
  await page.exposeFunction("reportViolation", (violation: string) => violations.push(violation));
  await page.addInitScript(() => {
    document.addEventListener("securitypolicyviolation", (event) => {
      const report = (window as unknown as { reportViolation: (value: string) => void }).reportViolation;
      report(`${location.pathname}: ${event.violatedDirective} ${event.blockedURI}`);
    });
  });
  await page.route("**/*", async (route) => {
    if (route.request().resourceType() !== "document") return route.fallback();
    const response = await route.fetch();
    await route.fulfill({ response, headers: { ...response.headers(), ...HEADERS } });
  });
  await page.route("**/_vercel/**", (route) => route.fulfill({ contentType: "text/javascript", body: "" }));
  return violations;
}

for (const site of SITES) {
  test.describe(`CSP: ${site.name}`, () => {
    test.use({ baseURL: site.base });

    test("nenhuma rota viola a política", async ({ page }) => {
      // Percorre todas as rotas esperando a rede parar.
      test.setTimeout(180_000);
      const violations = await enforce(page);
      for (const path of [...sitemapPaths(site.dir), "/404.html"]) {
        const response = await page.goto(path, { waitUntil: "networkidle" });
        if (path !== "/404.html") expect(response?.headers()["content-security-policy"], path).toBeTruthy();
      }
      expect(violations).toEqual([]);
    });

    test("tema, filtro, troca de idioma e navegação interna não violam a política", async ({ page }) => {
      const violations = await enforce(page);
      await page.goto("/pt/");
      await page.getByRole("banner").getByRole("button").click();
      await page.getByRole("banner").getByRole("link", { name: "Projetos" }).click();
      await expect(page).toHaveURL(/\/pt\/projetos\/$/);
      await page.getByRole("group", { name: "Área" }).locator("label").nth(1).click();
      await page.getByRole("banner").getByRole("link", { name: "English" }).click();
      await expect(page).toHaveURL(/\/en\/projetos\/$/);
      await page.getByRole("main").getByRole("article").first().getByRole("link").first().click();
      await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
      await page.waitForLoadState("networkidle");
      expect(violations).toEqual([]);
    });
  });
}

test("a política realmente bloqueia um host externo", async ({ page }) => {
  const violations = await enforce(page);
  await page.goto("/pt/");
  await page.evaluate(() => {
    const script = document.createElement("script");
    script.src = "https://exemplo.invalid/x.js";
    document.head.append(script);
  });
  await expect.poll(() => violations.length).toBeGreaterThan(0);
});
