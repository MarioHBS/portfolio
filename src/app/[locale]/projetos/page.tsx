import { getTranslations, setRequestLocale } from "next-intl/server";
import styles from "./page.module.css";

type Props = { params: Promise<{ locale: string }> };

// Placeholder: a etapa projetos substitui esta página pela lista de projetos.
export default async function ProjectsPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("Projects");

  return (
    <div className={styles.page}>
      <h1 className={styles.title}>{t("title")}</h1>
      <p>{t("status")}</p>
    </div>
  );
}
