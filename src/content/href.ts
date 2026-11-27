import { SLUG_PATTERN } from "./schema";

const PAGES = new Set(["/projetos", "/sobre", "/contato"]);
const PROJECT_PREFIX = "/projetos/";

/** Slug citado num link `/projetos/<slug>` (barra final opcional), ou `null` se o link não for desse formato. */
export function projectSlugOf(href: string): string | null {
  if (!href.startsWith(PROJECT_PREFIX)) return null;
  const slug = href.slice(PROJECT_PREFIX.length).replace(/\/$/, "");
  return SLUG_PATTERN.test(slug) ? slug : null;
}

/**
 * Formatos de link aceitos no corpo de um estudo de caso: `https://` (externo) e os caminhos das páginas do
 * site, sem o prefixo de idioma (interno). Todo o resto, inclusive âncora e `mailto:`, é inválido.
 */
export function classifyHref(href: string): "external" | "internal" | "invalid" {
  if (href.startsWith("https://")) return URL.canParse(href) ? "external" : "invalid";
  return PAGES.has(href) || projectSlugOf(href) !== null ? "internal" : "invalid";
}
