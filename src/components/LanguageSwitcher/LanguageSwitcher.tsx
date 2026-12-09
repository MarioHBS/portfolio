"use client";

import { useLocale, useTranslations } from "next-intl";
import { LOCALE_STORAGE_KEY } from "@/i18n/detect";
import { LANGUAGE_NAMES } from "@/i18n/languages";
import { usePathname, Link } from "@/i18n/navigation";
import { routing, type Locale } from "@/i18n/routing";
import styles from "./LanguageSwitcher.module.css";

function rememberLocale(locale: Locale) {
  try {
    localStorage.setItem(LOCALE_STORAGE_KEY, locale);
  } catch {
    // Sem armazenamento: a troca de idioma funciona, só não é lembrada.
  }
}

/** Troca de idioma preservando a rota; lembra a escolha para a raiz `/`. */
export default function LanguageSwitcher() {
  const t = useTranslations("Common.language");
  const current = useLocale();
  const pathname = usePathname();

  return (
    <nav aria-label={t("label")} className={styles.switcher}>
      {routing.locales.map((locale) => (
        <Link
          key={locale}
          href={pathname}
          locale={locale}
          lang={locale}
          prefetch={false}
          // O nome começa pelo texto visível (WCAG 2.5.3).
          aria-label={`${locale.toUpperCase()} – ${LANGUAGE_NAMES[locale]}`}
          aria-current={locale === current ? "true" : undefined}
          className={styles.link}
          onClick={() => rememberLocale(locale)}
        >
          {locale.toUpperCase()}
        </Link>
      ))}
    </nav>
  );
}
