import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import ProjectCard from "@/components/ProjectCard/ProjectCard";
import ProjectRow from "@/components/ProjectRow/ProjectRow";
import ProjectsExplorer, { type ExplorerItem } from "@/components/ProjectsExplorer/ProjectsExplorer";
import { loadProjects } from "@/content/load";
import type { Project } from "@/content/schema";
import { routing } from "@/i18n/routing";
import styles from "./page.module.css";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Projects" });
  return { title: t("title") };
}

function toItem(project: Project): ExplorerItem {
  return {
    id: project.slug,
    areas: project.areas,
    type: project.type,
    node: project.featured ? <ProjectCard project={project} /> : <ProjectRow project={project} />,
  };
}

export default async function ProjectsPage({ params }: Props) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  const t = await getTranslations("Projects");
  const projects = await loadProjects(locale);

  return (
    <div className={styles.page}>
      <h1 className={styles.title}>{t("title")}</h1>
      {projects.length === 0 ? (
        <p>{t("empty")}</p>
      ) : (
        <>
          <p>{t("intro")}</p>
          <ProjectsExplorer
            cards={projects.filter((project) => project.featured).map(toItem)}
            rows={projects.filter((project) => !project.featured).map(toItem)}
          />
        </>
      )}
    </div>
  );
}
