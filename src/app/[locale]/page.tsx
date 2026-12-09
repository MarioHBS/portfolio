import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import ExternalLink from "@/components/ExternalLink/ExternalLink";
import ProjectCard from "@/components/ProjectCard/ProjectCard";
import { CV } from "@/content/cv";
import { pickHighlights } from "@/content/highlights";
import { loadProjects, loadSite } from "@/content/load";
import { pageMetadata } from "@/i18n/metadata";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import styles from "./page.module.css";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const { home } = await loadSite(locale);
  return pageMetadata({ locale, path: "/", description: home.positioning });
}

export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  const t = await getTranslations("Home");
  const common = await getTranslations("Common");
  const { home, contact } = await loadSite(locale);
  const highlights = pickHighlights(await loadProjects(locale));
  const cv = CV[locale];

  return (
    <>
      <section className={`band ${styles.hero}`}>
        <div className={styles.inner}>
          <div className={styles.intro}>
            <h1 className={styles.title}>{home.name}</h1>
            <p className={styles.role}>{home.title}</p>
            <p className={styles.positioning}>{home.positioning}</p>
            <ul className={styles.actions}>
              <li>
                <a href={`/cv/${cv.file}`} className={styles.button} download type="application/pdf" hrefLang={cv.language}>
                  {t("cv.download")}
                </a>
              </li>
              <li>
                <ExternalLink href={contact.github} className={styles.button}>
                  {common("links.github")}
                </ExternalLink>
              </li>
              {contact.linkedin ? (
                <li>
                  <ExternalLink href={contact.linkedin} className={styles.button}>
                    {common("links.linkedin")}
                  </ExternalLink>
                </li>
              ) : null}
            </ul>
            <p className={styles.availability}>{home.availability}</p>
          </div>
          {home.facts.length > 0 ? (
            <div className={styles.facts}>
              <h2 className="visually-hidden">{t("facts.title")}</h2>
              <dl className={styles.factList}>
                {home.facts.map((fact) => (
                  <div key={fact.label} className={styles.fact}>
                    <dt className={styles.factLabel}>{fact.label}</dt>
                    <dd className={styles.factValue}>{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ) : null}
        </div>
      </section>

      {highlights.length > 0 ? (
        <section className={styles.highlights}>
          <h2 className={styles.highlightsTitle}>{t("highlights.title")}</h2>
          <ul className={styles.cards}>
            {highlights.map((project) => (
              <li key={project.slug}>
                <ProjectCard project={project} />
              </li>
            ))}
          </ul>
          <p>
            <Link href="/projetos">{t("highlights.all")}</Link>
          </p>
        </section>
      ) : null}
    </>
  );
}
