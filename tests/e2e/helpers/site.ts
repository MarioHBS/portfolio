import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

/** Caminhos de página de uma saída, lidos do `sitemap.xml` (a origem do arquivo é outra). */
export function sitemapPaths(dir: string): string[] {
  const file = join(dir, "sitemap.xml");
  if (!existsSync(file)) throw new Error(`Falta ${file}. Rode \`npm run build && npm run build:variants\`.`);
  return [...readFileSync(file, "utf8").matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
}
