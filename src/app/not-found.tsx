import Link from "next/link";
import en from "../../messages/en.json";
import pt from "../../messages/pt-BR.json";
import styles from "./not-found.module.css";
import "@/styles/global.css";

const BLOCKS = [
  { locale: "pt", messages: pt.NotFound },
  { locale: "en", messages: en.NotFound },
] as const;

// O 404 estático não tem o provider do next-intl: mostra os dois idiomas, lidos direto dos catálogos.
export default function NotFound() {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <head>
        {/* eslint-disable-next-line @next/next/no-sync-scripts -- precisa bloquear a pintura (sem flash de tema) */}
        <script src="/theme-init.js" />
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
