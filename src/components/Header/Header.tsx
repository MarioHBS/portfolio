import { getTranslations } from "next-intl/server";
import LanguageSwitcher from "@/components/LanguageSwitcher/LanguageSwitcher";
import ThemeToggle from "@/components/ThemeToggle/ThemeToggle";
import { Link } from "@/i18n/navigation";
import styles from "./Header.module.css";

export default async function Header() {
  const t = await getTranslations("Common");

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link href="/" className={styles.brand}>
          {t("siteName")}
        </Link>
        <nav aria-label={t("nav.label")} className={styles.nav}>
          <Link href="/projetos" className={styles.link}>
            {t("nav.projects")}
          </Link>
        </nav>
        <div className={styles.controls}>
          <LanguageSwitcher />
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
