"use client";

import Link from "next/link";
import { useEffect } from "react";
import { LOCALE_STORAGE_KEY, resolveInitialLocale } from "@/i18n/detect";
import { LANGUAGE_NAMES } from "@/i18n/languages";
import styles from "./page.module.css";

// Sem middleware (exportação estática), a raiz decide o idioma no cliente (ADR-006).
export default function RootRedirectPage() {
  useEffect(() => {
    let saved: string | null = null;
    try {
      saved = localStorage.getItem(LOCALE_STORAGE_KEY);
    } catch {
      // Sem armazenamento: vale o idioma do navegador.
    }
    const locale = resolveInitialLocale({ saved, languages: navigator.languages });
    window.location.replace(`/${locale}/`);
  }, []);

  // Também serve sem JavaScript: o HTML estático já traz os links de todos os idiomas.
  return (
    <main className={styles.page}>
      <p>
        <Link href="/pt/" prefetch={false}>
          {LANGUAGE_NAMES.pt}
        </Link>{" "}
        ·{" "}
        <Link href="/en/" prefetch={false}>
          {LANGUAGE_NAMES.en}
        </Link>{" "}
        ·{" "}
        <Link href="/eo/" prefetch={false}>
          {LANGUAGE_NAMES.eo}
        </Link>
      </p>
    </main>
  );
}
