import { loadProjects } from "@/content/load";
import { HTML_LANG, routing, type Locale } from "@/i18n/routing";

const STATIC_PATHS = ["/", "/projetos/", "/sobre/", "/contato/"];

/** Caminhos do site sem o prefixo de idioma. Os estudos de caso seguem o modo conservador. */
export async function listPaths(locale: Locale): Promise<string[]> {
  const featured = (await loadProjects(locale)).filter((project) => project.featured);
  return [...STATIC_PATHS, ...featured.map((project) => `/projetos/${project.slug}/`)];
}

export function localePath(locale: Locale, path: string): string {
  return `/${locale}${path}`;
}

/** `hreflang` de uma página. `x-default` do Início é a raiz, que escolhe o idioma no cliente. */
export function languageAlternates(path: string): Record<string, string> {
  return {
    ...Object.fromEntries(routing.locales.map((locale) => [HTML_LANG[locale], localePath(locale, path)])),
    "x-default": path === "/" ? "/" : localePath(routing.defaultLocale, path),
  };
}
