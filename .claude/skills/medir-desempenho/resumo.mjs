// Resume os relatórios do Lighthouse de uma pasta: nota, métricas e velocidade da máquina.
// Uso: node .claude/skills/medir-desempenho/resumo.mjs <pasta com lhr-*.json>
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const dir = process.argv[2] ?? ".lighthouseci";
const median = (values) => [...values].sort((a, b) => a - b)[Math.floor(values.length / 2)];
const pages = new Map();

for (const name of readdirSync(dir).filter((f) => f.startsWith("lhr-") && f.endsWith(".json"))) {
  const report = JSON.parse(readFileSync(join(dir, name), "utf8"));
  const value = (id) => report.audits[id].numericValue;
  const path = new URL(report.requestedUrl).pathname;
  const run = {
    score: report.categories.performance.score,
    lcp: value("largest-contentful-paint"),
    tbt: value("total-blocking-time"),
    machine: report.environment.benchmarkIndex,
  };
  pages.set(path, [...(pages.get(path) ?? []), run]);
}

if (pages.size === 0) {
  console.error(`Nenhum relatório lhr-*.json em ${dir}`);
  process.exit(1);
}

for (const [path, runs] of [...pages].sort()) {
  const mid = (key) => median(runs.map((run) => run[key]));
  console.log(
    `${path}  nota ${mid("score")}  LCP ${Math.round(mid("lcp"))} ms  TBT ${Math.round(mid("tbt"))} ms  ` +
      `máquina ${Math.round(mid("machine"))}  (${runs.length} rodadas)`,
  );
}
