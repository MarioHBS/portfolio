import type { Metadata } from "next";
import type { ReactNode } from "react";
import { getTranslations } from "next-intl/server";
import ThemeScript from "@/components/ThemeScript/ThemeScript";
import { loadSite } from "@/content/load";
import { resolveSiteUrl } from "@/content/site-url";
import { pageMetadata } from "@/i18n/metadata";
import { routing } from "@/i18n/routing";
import "@/styles/global.css";

// A raiz é o endereço que vai no currículo, e o robô de prévia não segue o redirecionamento do
// cliente: ela leva os metadados do Início no idioma padrão.
export async function generateMetadata(): Promise<Metadata> {
  const locale = routing.defaultLocale;
  const t = await getTranslations({ locale, namespace: "Metadata" });
  const { home } = await loadSite(locale);
  const page = await pageMetadata({ locale, path: "/", title: t("title"), description: home.positioning, canonical: "/" });
  return { metadataBase: new URL(resolveSiteUrl()), ...page };
}

// Só a raiz `/` usa este layout: uma página que redireciona para /pt/, /en/ ou /eo/.
export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <head>
        <ThemeScript />
      </head>
      <body>{children}</body>
    </html>
  );
}
