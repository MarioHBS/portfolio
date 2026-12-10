// Builds de variante (spec 003, §4.10 e spec 005, §4.9): exportam o site com o conteúdo da fixture
// (cartões, e-mail, evidências, modo conservador) e com o conteúdo real em modo conservador.
// Uso: node scripts/build-variant.mjs <fixture|fixture-conservative|real-conservative>
import { spawnSync } from "node:child_process";
import { cpSync, existsSync, rmSync } from "node:fs";

const FIXTURE_ROOT = "tests/fixtures/content-valid";

// `content` fixa a pasta de conteúdo de cada variante: nenhuma herda `SITE_CONTENT_DIR` do shell.
// `fixturePublic`: só a fixture traz capturas fora de `public/`; o conteúdo real usa as de `public/`.
const VARIANTS = {
  fixture: { analytics: "true", dist: "out-fixture", conservative: "false", content: `${FIXTURE_ROOT}/content`, fixturePublic: true },
  "fixture-conservative": {
    dist: "out-fixture-conservative",
    conservative: "true",
    content: `${FIXTURE_ROOT}/content`,
    fixturePublic: true,
  },
  "real-conservative": { dist: "out-conservative", conservative: "true", content: "content", fixturePublic: false },
};

const name = process.argv[2];
const variant = VARIANTS[name];
if (!variant) {
  console.error(`Variante desconhecida: ${name ?? "(nenhuma)"}. Use: ${Object.keys(VARIANTS).join(" ou ")}.`);
  process.exit(1);
}

rmSync(variant.dist, { recursive: true, force: true });

const result = spawnSync(process.execPath, ["node_modules/next/dist/bin/next", "build"], {
  stdio: "inherit",
  env: {
    ...process.env,
    // Fixos para o resultado não depender do shell (spec 008, §4.5).
    VERCEL: "",
    VERCEL_PROJECT_PRODUCTION_URL: "",
    SITE_URL: "https://exemplo.test",
    SITE_ANALYTICS: variant.analytics ?? "false",
    SITE_CONTENT_DIR: variant.content,
    SITE_CONSERVATIVE_MODE: variant.conservative,
    NEXT_DIST_DIR: variant.dist,
  },
});
if (result.status !== 0) process.exit(result.status ?? 1);

// As capturas da fixture ficam fora de `public/`: entram na saída depois do build.
const publicDir = `${FIXTURE_ROOT}/public`;
if (variant.fixturePublic && existsSync(publicDir)) cpSync(publicDir, variant.dist, { recursive: true });
