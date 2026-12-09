import { getLocale, getTranslations } from "next-intl/server";
import ExternalLink from "@/components/ExternalLink/ExternalLink";
import { isAnalyticsEnabled } from "@/content/analytics";
import { loadSite } from "@/content/load";
import type { Locale } from "@/i18n/routing";
import styles from "./Footer.module.css";

const ANALYTICS_PRIVACY_URL = "https://vercel.com/docs/analytics/privacy-policy";

export default async function Footer() {
  const t = await getTranslations("Common");
  const locale = (await getLocale()) as Locale;
  const { contact } = await loadSite(locale);

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <p className={styles.copyright}>{t("footer.copyright", { year: new Date().getFullYear(), name: t("siteName") })}</p>
        <ul className={styles.links}>
          <li>
            <ExternalLink href={contact.github} className={styles.link}>
              {t("links.github")}
            </ExternalLink>
          </li>
          {contact.linkedin ? (
            <li>
              <ExternalLink href={contact.linkedin} className={styles.link}>
                {t("links.linkedin")}
              </ExternalLink>
            </li>
          ) : null}
        </ul>
        {isAnalyticsEnabled() ? (
          <p className={styles.note}>
            {t("footer.analytics")}{" "}
            <ExternalLink href={ANALYTICS_PRIVACY_URL} className={styles.link}>
              {t("footer.analyticsDetails")}
            </ExternalLink>
          </p>
        ) : null}
      </div>
    </footer>
  );
}
