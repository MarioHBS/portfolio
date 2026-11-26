import { getTranslations } from "next-intl/server";
import LanguageSwitcher from "@/components/LanguageSwitcher/LanguageSwitcher";
import NavLinks from "@/components/NavLinks/NavLinks";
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
        <NavLinks
          label={t("nav.label")}
          items={[
            { href: "/projetos", label: t("nav.projects") },
            { href: "/sobre", label: t("nav.about") },
            { href: "/contato", label: t("nav.contact") },
          ]}
        />
        <div className={styles.controls}>
          <LanguageSwitcher />
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
