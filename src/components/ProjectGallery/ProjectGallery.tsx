import Image from "next/image";
import type { Project } from "@/content/schema";
import styles from "./ProjectGallery.module.css";

/** Capturas de um projeto, com texto alternativo e carregamento preguiçoso (padrão do `next/image`). */
export default function ProjectGallery({ screenshots }: { screenshots: Project["screenshots"] }) {
  if (screenshots.length === 0) return null;

  // Só quando todas as capturas são em retrato: capturas de celular não podem ocupar a largura inteira.
  const portrait = screenshots.every((shot) => shot.height > shot.width);

  return (
    <div className={styles.gallery} data-layout={portrait ? "portrait" : undefined}>
      {screenshots.map((shot) => (
        <figure key={shot.src} className={styles.figure}>
          <Image
            src={shot.src}
            width={shot.width}
            height={shot.height}
            alt={shot.alt}
            sizes="(min-width: 48rem) 44rem, 100vw"
            className={styles.image}
          />
        </figure>
      ))}
    </div>
  );
}
