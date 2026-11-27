import type { ReactNode } from "react";
import styles from "./Diagram.module.css";

type Props = { title: string; caption?: string; children: ReactNode };

/**
 * Diagrama em SVG inline. O `title` é o nome acessível do desenho inteiro. O SVG encolhe para caber na
 * largura (precisa de `viewBox`); não há rolagem, por isso não há o que focar pelo teclado.
 */
export default function Diagram({ title, caption, children }: Props) {
  return (
    <figure className={styles.diagram}>
      <div role="img" aria-label={title} className={styles.drawing}>
        {children}
      </div>
      {caption ? <figcaption className={styles.caption}>{caption}</figcaption> : null}
    </figure>
  );
}
