import Link from "next/link";
import ThemeScript from "@/components/ThemeScript/ThemeScript";
import en from "../../messages/en.json";
import eo from "../../messages/eo.json";
import pt from "../../messages/pt-BR.json";
import styles from "./not-found.module.css";
import "@/styles/global.css";

const BLOCKS = [
  { locale: "pt", messages: pt.NotFound },
  { locale: "en", messages: en.NotFound },
  { locale: "eo", messages: eo.NotFound },
] as const;

// O 404 estático não tem o provider do next-intl: mostra os idiomas do site, lidos direto dos catálogos.
export default function NotFound() {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <head>
        <title>{`${pt.NotFound.title} · ${pt.Common.siteName}`}</title>
        <ThemeScript />
      </head>
      <body>
        <main className={styles.page}>
          {BLOCKS.map(({ locale, messages }) => (
            <section key={locale} lang={locale} className={styles.block}>
              <h1 className={styles.title}>{messages.title}</h1>
              <p>{messages.body}</p>
              <Link href={`/${locale}/`} prefetch={false}>
                {messages.home}
              </Link>
            </section>
          ))}
        </main>
      </body>
    </html>
  );
}
