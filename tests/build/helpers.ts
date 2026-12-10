import { readdirSync, readFileSync } from "node:fs";
import { join, relative, sep } from "node:path";
import { resolveSiteUrl } from "../../src/content/site-url";

export const OUTPUTS = ["out", "out-conservative", "out-fixture", "out-fixture-conservative"];

/** Origem usada no build de cada saída: as variantes fixam a sua (scripts/build-variant.mjs). */
export function siteOrigin(dir: string): string {
  return dir === "out" ? resolveSiteUrl() : "https://exemplo.test";
}

export function files(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) =>
    entry.isDirectory() ? files(join(dir, entry.name)) : [join(dir, entry.name)],
  );
}

export function htmlFiles(dir: string): string[] {
  return files(dir).filter((file) => file.endsWith(".html"));
}

export function slashPath(dir: string, file: string): string {
  return relative(dir, file).split(sep).join("/");
}

/** HTML sem os `<script>`, que repetem textos e metadados serializados. */
export function markup(file: string): string {
  return readFileSync(file, "utf8").replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, "");
}

/** Atributos de cada tag `<name>`, com os nomes em minúsculas. */
export function tags(html: string, name: string): Record<string, string>[] {
  return [...html.matchAll(new RegExp(`<${name}\\b[^>]*>`, "g"))].map((tag) =>
    Object.fromEntries([...tag[0].matchAll(/([a-zA-Z:-]+)="([^"]*)"/g)].map((m) => [m[1].toLowerCase(), m[2]])),
  );
}

export function sitemapUrls(dir: string): URL[] {
  const xml = readFileSync(join(dir, "sitemap.xml"), "utf8");
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => new URL(match[1]));
}

/**
 * Referências externas proibidas num HTML ou CSS. `href` externo vale em <a> seguro (https,
 * rel="noopener noreferrer", target="_blank") e em canonical ou hreflang do próprio site.
 */
export function externalReferences(content: string, origin: string): string[] {
  const external: string[] = [];
  for (const tag of content.matchAll(/<[a-zA-Z][^>]*>/g)) {
    for (const match of tag[0].matchAll(/(src|href|action)="(https?:\/\/[^"]+)"/g)) {
      const [, attribute, url] = match;
      const safeLink =
        attribute === "href" &&
        /^<a\s/.test(tag[0]) &&
        tag[0].includes('rel="noopener noreferrer"') &&
        tag[0].includes('target="_blank"') &&
        new URL(url).protocol === "https:";
      const ownLink =
        attribute === "href" &&
        /^<link\s/.test(tag[0]) &&
        /\srel="(canonical|alternate)"/.test(tag[0]) &&
        new URL(url).origin === origin;
      if (!safeLink && !ownLink) external.push(`${attribute}=${url}`);
    }
  }
  for (const match of content.matchAll(/url\(\s*["']?(https?:\/\/[^)"']+)/g)) external.push(`url()=${match[1]}`);
  return external;
}
