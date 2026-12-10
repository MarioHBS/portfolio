import Image from "next/image";
import { getTranslations } from "next-intl/server";
import type { Project } from "@/content/schema";
import { Link } from "@/i18n/navigation";
import styles from "./ProjectCard.module.css";

type Props = {
  project: Project;
  /** Capa visível já na abertura da página: carrega de imediato, para não atrasar o LCP. */
  eager?: boolean;
};

/** Cartão de projeto: capa, título (que é o link para o estudo de caso), resumo, áreas e stack. */
export default async function ProjectCard({ project, eager = false }: Props) {
  const areas = await getTranslations("Areas");
  const cover = project.screenshots[0];

  return (
    <article className={styles.card}>
      {cover ? (
        <Image
          src={cover.src}
          width={cover.width}
          height={cover.height}
          alt={cover.alt}
          loading={eager ? "eager" : "lazy"}
          fetchPriority={eager ? "high" : undefined}
          sizes="(min-width: 48rem) 22rem, 100vw"
          className={styles.cover}
        />
      ) : null}
      <div className={styles.body}>
        <h3 className={styles.title}>
          <Link href={`/projetos/${project.slug}`} className={styles.link}>
            {project.title}
          </Link>
        </h3>
        <p className={styles.summary}>{project.summary}</p>
        <ul className={styles.tags}>
          {project.areas.map((area) => (
            <li key={area} className={styles.tag}>
              {areas(area)}
            </li>
          ))}
          {project.stack.map((item) => (
            <li key={item} className={styles.tag}>
              {item}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
