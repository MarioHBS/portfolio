import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import MdxContent from "@/components/Mdx/MdxContent";
import ProjectGallery from "@/components/ProjectGallery/ProjectGallery";
import ProjectLinks from "@/components/ProjectLinks/ProjectLinks";
import { loadProjects } from "@/content/load";
import { describePeriod } from "@/content/period";
import type { Project } from "@/content/schema";
import { splitBody } from "@/content/sections";
import { pageMetadata } from "@/i18n/metadata";
import { Link } from "@/i18n/navigation";
import { routing, type Locale } from "@/i18n/routing";
import styles from "./page.module.css";

type Props = { params: Promise<{ locale: string; slug: string }> };

/** Índice (a partir de 0) da seção "Stack, links e capturas", que recebe a stack e a galeria. */
const STACK_SECTION = 5;

/**
 * O `output: "export"` exige ao menos uma rota. Sem nenhum estudo de caso, esta rota sentinela é exportada
 * como página de erro `noindex`; `_` não é permitido em slug, então ela nunca colide com um projeto.
 */
const EMPTY_SLUG = "_vazio";

export const dynamicParams = false;

// Os slugs vêm só de `loadProjects`: assim o modo conservador não gera a página de um projeto oculto.
export async function generateStaticParams() {
  const params = (
    await Promise.all(
      routing.locales.map(async (locale) =>
        (await loadProjects(locale))
          .filter((project) => project.featured)
          .map((project) => ({ locale, slug: project.slug })),
      ),
    )
  ).flat();
  return params.length > 0 ? params : routing.locales.map((locale) => ({ locale, slug: EMPTY_SLUG }));
}

async function findCaseStudy(locale: Locale, slug: string): Promise<Project | undefined> {
  return (await loadProjects(locale)).find((project) => project.slug === slug && project.featured);
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const project = await findCaseStudy(locale, slug);
  if (!project) return {};
  return pageMetadata({ locale, path: `/projetos/${slug}/`, title: project.title, description: project.summary });
}

export default async function CaseStudyPage({ params }: Props) {
  const { locale, slug } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const project = await findCaseStudy(locale, slug);
  if (!project) notFound();

  const t = await getTranslations("Project");
  const projects = await getTranslations("Projects");
  const areas = await getTranslations("Areas");
  const types = await getTranslations("Types");
  const period = describePeriod(project.period);
  const { intro, sections } = splitBody(project.body);

  return (
    <article className={styles.page}>
      <p className={styles.back}>
        <Link href="/projetos">{t("back")}</Link>
      </p>

      <header className={styles.header}>
        <h1 className={styles.title}>{project.title}</h1>
        <p className={styles.summary}>{project.summary}</p>
        <dl className={styles.meta}>
          <div>
            <dt className={styles.metaLabel}>{t("meta.period")}</dt>
            <dd className={styles.metaValue}>
              {projects(`period.${period.kind}`, { start: period.start, end: period.end ?? period.start })}
            </dd>
          </div>
          <div>
            <dt className={styles.metaLabel}>{t("meta.type")}</dt>
            <dd className={styles.metaValue}>{types(project.type)}</dd>
          </div>
          <div>
            <dt className={styles.metaLabel}>{t("meta.areas")}</dt>
            <dd className={styles.metaValue}>
              <ul className={styles.areas}>
                {project.areas.map((area) => (
                  <li key={area}>{areas(area)}</li>
                ))}
              </ul>
            </dd>
          </div>
        </dl>
        <ProjectLinks links={project.links} variant="buttons" />
      </header>

      <div className={styles.reading}>
        {intro ? (
          <div className={styles.section}>
            <MdxContent source={intro} />
          </div>
        ) : null}
        {sections.map((source, index) => (
          <section key={index} className={styles.section}>
            <MdxContent source={source} />
            {index === STACK_SECTION ? (
              <>
                <h3>{t("stack")}</h3>
                <ul className={styles.tags}>
                  {project.stack.map((item) => (
                    <li key={item} className={styles.tag}>
                      {item}
                    </li>
                  ))}
                </ul>
                {project.screenshots.length > 0 ? (
                  <>
                    <h3>{t("screenshots")}</h3>
                    <ProjectGallery screenshots={project.screenshots} />
                  </>
                ) : null}
              </>
            ) : null}
          </section>
        ))}
      </div>
    </article>
  );
}
