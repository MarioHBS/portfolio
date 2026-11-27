import type { ComponentProps } from "react";
import Diagram from "@/components/Diagram/Diagram";
import ExternalLink from "@/components/ExternalLink/ExternalLink";
import { classifyHref } from "@/content/href";
import { Link } from "@/i18n/navigation";
import styles from "./components.module.css";

/** Bloco de código: rola sozinho quando é largo e recebe foco, para o teclado conseguir rolar. */
function Pre(props: ComponentProps<"pre">) {
  return <pre {...props} className={styles.pre} tabIndex={0} />;
}

/** Link do Markdown. Formato fora do permitido derruba o build (`checkContent` já recusa antes). */
function Anchor({ href = "", children }: ComponentProps<"a">) {
  switch (classifyHref(href)) {
    case "external":
      return <ExternalLink href={href}>{children}</ExternalLink>;
    case "internal":
      return <Link href={href}>{children}</Link>;
    default:
      throw new Error(`Link fora dos formatos permitidos no corpo de um estudo de caso: "${href}"`);
  }
}

export const mdxComponents = { Diagram, a: Anchor, pre: Pre };
