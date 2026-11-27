import { getTranslations } from "next-intl/server";
import ExternalLink from "@/components/ExternalLink/ExternalLink";
import { projectLinks } from "@/content/links";
import type { Project } from "@/content/schema";
import styles from "./ProjectLinks.module.css";

type Props = { links: Project["links"]; variant: "buttons" | "inline" };

/** Links externos de um projeto (código, demonstração, loja); sem link, não renderiza nada. */
export default async function ProjectLinks({ links, variant }: Props) {
  const items = projectLinks(links);
  if (items.length === 0) return null;
  const t = await getTranslations("Projects");

  return (
    <ul className={variant === "buttons" ? styles.buttons : styles.inline}>
      {items.map(({ kind, url }) => (
        <li key={kind}>
          <ExternalLink href={url} className={variant === "buttons" ? styles.button : undefined}>
            {t(`links.${kind}`)}
          </ExternalLink>
        </li>
      ))}
    </ul>
  );
}
