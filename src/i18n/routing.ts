import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["pt", "en"],
  defaultLocale: "pt",
  localePrefix: "always",
});

export type Locale = (typeof routing.locales)[number];

/** Valor do atributo `lang` do `<html>` em cada idioma. */
export const HTML_LANG: Record<Locale, string> = { pt: "pt-BR", en: "en" };

/** Nome do arquivo em `messages/` de cada idioma. */
export const MESSAGES_FILE: Record<Locale, string> = { pt: "pt-BR", en: "en" };
