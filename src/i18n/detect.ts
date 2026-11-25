import { routing, type Locale } from "./routing";

/** Chave do `localStorage` onde o `LanguageSwitcher` guarda o idioma escolhido. */
export const LOCALE_STORAGE_KEY = "locale";

function isLocale(value: string | null | undefined): value is Locale {
  return routing.locales.some((locale) => locale === value);
}

/**
 * Idioma inicial da raiz `/`:
 * 1) a escolha salva, se for um idioma do site;
 * 2) senão, o primeiro idioma do navegador cujo subtag primário é um idioma do site;
 * 3) senão, o padrão (pt).
 */
export function resolveInitialLocale(input: {
  saved: string | null;
  languages: readonly string[];
}): Locale {
  if (isLocale(input.saved)) return input.saved;
  for (const language of input.languages) {
    const primary = language.toLowerCase().split("-")[0];
    if (isLocale(primary)) return primary;
  }
  return routing.defaultLocale;
}
