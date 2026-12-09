import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { loadSite } from "@/content/load";
import { languageAlternates, localePath } from "@/content/routes";
import type { Locale } from "@/i18n/routing";

const OG_LOCALE: Record<Locale, string> = { pt: "pt_BR", en: "en_US", eo: "eo" };

type Page = {
  locale: Locale;
  /** Caminho sem o prefixo de idioma: `/`, `/sobre/`, `/projetos/<slug>/`. */
  path: string;
  /** Omitido no Início, que usa o título padrão do layout. */
  title?: string;
  description: string;
  /** Só a raiz `/` troca o canonical. */
  canonical?: string;
};

/** Metadados completos de uma página: a fusão do Next é rasa, então nada fica para o layout. */
export async function pageMetadata({ locale, path, title, description, canonical }: Page): Promise<Metadata> {
  const metadata = await getTranslations({ locale, namespace: "Metadata" });
  const common = await getTranslations({ locale, namespace: "Common" });
  const { home } = await loadSite(locale);
  const url = canonical ?? localePath(locale, path);

  return {
    ...(title ? { title } : {}),
    description,
    alternates: { canonical: url, languages: languageAlternates(path) },
    openGraph: {
      type: "website",
      title: title ?? metadata("title"),
      description,
      url,
      siteName: common("siteName"),
      locale: OG_LOCALE[locale],
      images: [{ url: "/og.png", width: 1200, height: 630, alt: home.name }],
    },
    twitter: { card: "summary_large_image" },
  };
}
