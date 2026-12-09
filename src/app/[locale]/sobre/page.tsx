import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { loadProjects, loadSite } from "@/content/load";
import { Link } from "@/i18n/navigation";
import { pageMetadata } from "@/i18n/metadata";
import { routing } from "@/i18n/routing";
import styles from "./page.module.css";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const t = await getTranslations({ locale, namespace: "About" });
  const meta = await getTranslations({ locale, namespace: "Metadata" });
  return pageMetadata({ locale, path: "/sobre/", title: t("title"), description: meta("description.about") });
}

export default async function AboutPage({ params }: Props) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  const t = await getTranslations("About");
  const areas = await getTranslations("Areas");
  const { about } = await loadSite(locale);
  const projects = new Map((await loadProjects(locale)).map((project) => [project.slug, project]));

  return (
    <div className={styles.page}>
      <div className={styles.content}>
        <h1 className={styles.title}>{t("title")}</h1>
        <p className={styles.summary}>{about.summary}</p>

        {about.timeline.length > 0 ? (
          <section className={styles.section}>
            <h2 className={styles.heading}>{t("timeline.title")}</h2>
            <ol className={styles.timeline}>
              {about.timeline.map((entry) => (
                <li key={`${entry.period}-${entry.title}`} className={styles.entry}>
                  <p className={styles.period}>{entry.period}</p>
                  <h3 className={styles.entryTitle}>{entry.title}</h3>
                  <p className={styles.entryText}>{entry.description}</p>
                </li>
              ))}
            </ol>
          </section>
        ) : null}

        <section className={styles.section}>
          <h2 className={styles.heading}>{t("method.title")}</h2>
          <p>{about.method.text}</p>
          {about.method.aiStatement ? <p>{about.method.aiStatement}</p> : null}
        </section>

        {about.stack.length > 0 ? (
          <section className={styles.section}>
            <h2 className={styles.heading}>{t("stack.title")}</h2>
            {about.stack.map((group) => (
              <div key={group.area} className={styles.group}>
                <h3 className={styles.groupTitle}>{areas(group.area)}</h3>
                <ul className={styles.items}>
                  {group.items.map((item) => {
                    const evidence = item.evidence.flatMap((slug) => projects.get(slug) ?? []);
                    return (
                      <li key={item.name}>
                        <span className={styles.itemName}>{item.name}</span>
                        {evidence.length > 0 ? (
                          <>
                            <span className="visually-hidden">{t("stack.evidence")}</span>
                            <ul className={styles.evidence}>
                              {evidence.map((project) => (
                                <li key={project.slug}>
                                  {project.featured ? (
                                    <Link href={`/projetos/${project.slug}`}>{project.title}</Link>
                                  ) : (
                                    project.title
                                  )}
                                </li>
                              ))}
                            </ul>
                          </>
                        ) : null}
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </section>
        ) : null}
      </div>
    </div>
  );
}
