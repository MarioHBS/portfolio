// Gera `public/og.png` (spec 008, §4.3) uma vez, com as fontes e os tokens do próprio site.
// Uso: `npm run build && node scripts/gerar-og.mjs`.
import { spawn } from "node:child_process";
import { readFileSync } from "node:fs";
import { chromium } from "@playwright/test";

const PORT = 3210;
const { home } = JSON.parse(readFileSync("content/site/en.json", "utf8"));

const server = spawn(process.execPath, ["node_modules/serve/build/main.js", "out", "-l", String(PORT), "--no-clipboard"], {
  stdio: "ignore",
});

async function waitForServer(url, deadline = Date.now() + 30000) {
  try {
    await fetch(url);
  } catch (error) {
    if (Date.now() > deadline) throw error;
    await new Promise((resolve) => setTimeout(resolve, 300));
    await waitForServer(url, deadline);
  }
}

try {
  const url = `http://localhost:${PORT}/pt/`;
  await waitForServer(url);
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, colorScheme: "light" });
  await page.goto(url, { waitUntil: "networkidle" });
  await page.evaluate(({ name, title }) => {
    const card = document.createElement("div");
    card.style.cssText =
      "position:fixed;inset:0;display:flex;flex-direction:column;justify-content:center;gap:28px;padding:0 96px;" +
      "background:var(--band);color:var(--band-ink);font-family:var(--font-display)";
    const heading = document.createElement("div");
    heading.style.cssText = "font-size:72px;font-weight:700;line-height:1.1";
    heading.textContent = name;
    const role = document.createElement("div");
    role.style.cssText = "font-size:36px;font-weight:500;color:var(--band-muted)";
    role.textContent = title;
    card.append(heading, role);
    document.body.replaceChildren(card);
  }, home);
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: "public/og.png" });
  await browser.close();
} finally {
  server.kill();
}
