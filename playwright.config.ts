import { existsSync } from "node:fs";
import { defineConfig, devices } from "@playwright/test";

// O e2e roda sobre sites já construídos: `npm run build` gera `out/` e `npm run build:variants`
// gera `out-fixture/` (modo normal) e `out-fixture-conservative/` (modo conservador), ambos com a fixture.
const SITES = [
  { dir: "out", port: 3200 },
  { dir: "out-fixture", port: 3201 },
  { dir: "out-fixture-conservative", port: 3202 },
];

for (const site of SITES) {
  if (!existsSync(site.dir)) {
    throw new Error(`Falta a pasta ${site.dir}/. Rode \`npm run build && npm run build:variants\` antes do e2e.`);
  }
}

export default defineConfig({
  testDir: "tests/e2e",
  testMatch: "**/*.spec.ts",
  reporter: process.env.CI ? [["list"], ["html", { open: "never" }]] : [["list"]],
  use: {
    baseURL: `http://localhost:${SITES[0].port}`,
    locale: "pt-BR",
  },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
  webServer: SITES.map((site) => ({
    command: `npx serve ${site.dir} -l ${site.port} --no-clipboard`,
    url: `http://localhost:${site.port}/pt/`,
    reuseExistingServer: !process.env.CI,
    timeout: 60000,
  })),
});
