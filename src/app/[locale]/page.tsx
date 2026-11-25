import { getTranslations, setRequestLocale } from "next-intl/server";
import styles from "./page.module.css";

type Props = { params: Promise<{ locale: string }> };

export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("Home");

  return (
    <section className={`band ${styles.hero}`}>
      <div className={styles.inner}>
        <h1 className={styles.title}>{t("title")}</h1>
        <p className={styles.role}>{t("role")}</p>
        <p className={styles.status}>{t("status")}</p>
      </div>
    </section>
  );
}
