import { defineConfig, devices } from "@playwright/test";

const PORT = 3200;

// O e2e roda sobre o site já construído (`npm run build` gera `out/`).
export default defineConfig({
  testDir: "tests/e2e",
  testMatch: "**/*.spec.ts",
  reporter: process.env.CI ? [["list"], ["html", { open: "never" }]] : [["list"]],
  use: {
    baseURL: `http://localhost:${PORT}`,
    locale: "pt-BR",
  },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
  webServer: {
    command: `npx serve out -l ${PORT} --no-clipboard`,
    url: `http://localhost:${PORT}/pt/`,
    reuseExistingServer: !process.env.CI,
    timeout: 60000,
  },
});
