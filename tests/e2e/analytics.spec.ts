import { expect, test, type Page } from "@playwright/test";
import { sitemapPaths } from "./helpers/site";

const SITES = [
  { dir: "out", base: "http://localhost:3200", counts: false },
  { dir: "out-fixture", base: "http://localhost:3201", counts: true },
  { dir: "out-fixture-conservative", base: "http://localhost:3202", counts: false },
];

function watchRequests(page: Page): string[] {
  const urls: string[] = [];
  page.on("request", (request) => urls.push(request.url()));
  return urls;
}

for (const site of SITES) {
  test.describe(`rede: ${site.dir}`, () => {
    test.use({ baseURL: site.base });

    test(`só o próprio domínio, sem cookies, ${site.counts ? "com" : "sem"} contagem de visitas`, async ({ page }) => {
      // Percorre todas as rotas esperando a rede parar.
      test.setTimeout(180_000);
      await page.route("**/_vercel/**", (route) => route.fulfill({ contentType: "text/javascript", body: "" }));
      const urls = watchRequests(page);
      for (const path of sitemapPaths(site.dir)) await page.goto(path, { waitUntil: "networkidle" });

      expect(urls.filter((url) => !url.startsWith(`${site.base}/`) && !url.startsWith("data:"))).toEqual([]);
      expect(urls.some((url) => url.includes("/_vercel/insights/"))).toBe(site.counts);
      expect(await page.context().cookies()).toEqual([]);
    });
  });
}
