// Builds de variante (spec 003, §4.10): exportam o site com o conteúdo da fixture, para os testes
// provarem cartões, e-mail, evidências e o modo conservador, que o conteúdo real ainda não tem.
// Uso: node scripts/build-variant.mjs <fixture|fixture-conservative>
import { spawnSync } from "node:child_process";
import { cpSync, existsSync, rmSync } from "node:fs";

const FIXTURE_ROOT = "tests/fixtures/content-valid";

const VARIANTS = {
  fixture: { dist: "out-fixture", conservative: "false" },
  "fixture-conservative": { dist: "out-fixture-conservative", conservative: "true" },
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
    SITE_CONTENT_DIR: `${FIXTURE_ROOT}/content`,
    SITE_CONSERVATIVE_MODE: variant.conservative,
    NEXT_DIST_DIR: variant.dist,
  },
});
if (result.status !== 0) process.exit(result.status ?? 1);

// As capturas da fixture ficam fora de `public/`: entram na saída depois do build.
const publicDir = `${FIXTURE_ROOT}/public`;
if (existsSync(publicDir)) cpSync(publicDir, variant.dist, { recursive: true });
