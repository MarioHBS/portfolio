import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import EmailLink from "@/components/EmailLink/EmailLink";
import ExternalLink from "@/components/ExternalLink/ExternalLink";
import { encodeEmail } from "@/content/email";
import { loadSite } from "@/content/load";
import { pageMetadata } from "@/i18n/metadata";
import { routing } from "@/i18n/routing";
import styles from "./page.module.css";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const t = await getTranslations({ locale, namespace: "Contact" });
  const meta = await getTranslations({ locale, namespace: "Metadata" });
  return pageMetadata({ locale, path: "/contato/", title: t("title"), description: meta("description.contact") });
}

export default async function ContactPage({ params }: Props) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  const t = await getTranslations("Contact");
  const common = await getTranslations("Common");
  const { contact } = await loadSite(locale);

  return (
    <div className={styles.page}>
      <div className={styles.content}>
        <h1 className={styles.title}>{t("title")}</h1>
        <p className={styles.availability}>{contact.availability}</p>
        <ul className={styles.list} aria-label={t("links.title")}>
          {contact.email ? (
            <li className={styles.item}>
              <span className={styles.label}>{t("email.label")}</span>
              <EmailLink encoded={encodeEmail(contact.email)} fallback={t("email.hidden")} />
            </li>
          ) : null}
          <li className={styles.item}>
            <ExternalLink href={contact.github}>{common("links.github")}</ExternalLink>
          </li>
          {contact.linkedin ? (
            <li className={styles.item}>
              <ExternalLink href={contact.linkedin}>{common("links.linkedin")}</ExternalLink>
            </li>
          ) : null}
        </ul>
      </div>
    </div>
  );
}
