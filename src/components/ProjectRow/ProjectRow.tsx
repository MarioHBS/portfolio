import { getTranslations } from "next-intl/server";
import ProjectLinks from "@/components/ProjectLinks/ProjectLinks";
import { projectLinks } from "@/content/links";
import { describePeriod } from "@/content/period";
import type { Project } from "@/content/schema";
import styles from "./ProjectRow.module.css";

/** Linha da tabela de projetos secundários: sem link no título, porque o projeto não tem página própria. */
export default async function ProjectRow({ project }: { project: Project }) {
  const t = await getTranslations("Projects");
  const period = describePeriod(project.period);

  return (
    <tr>
      <th scope="row" className={styles.name}>
        <span className={styles.title}>{project.title}</span>
        <span className={styles.summary}>{project.summary}</span>
        <span className={styles.stack}>{project.stack.join(", ")}</span>
      </th>
      <td className={styles.cell}>{t(`period.${period.kind}`, { start: period.start, end: period.end ?? period.start })}</td>
      <td className={styles.cell}>
        {projectLinks(project.links).length > 0 ? (
          <ProjectLinks links={project.links} variant="inline" />
        ) : (
          t("table.noLinks")
        )}
      </td>
    </tr>
  );
}
