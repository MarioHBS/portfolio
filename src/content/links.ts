import type { Project } from "./schema";

const KINDS = ["code", "demo", "store"] as const;

export type ProjectLink = { kind: (typeof KINDS)[number]; url: string };

/** Links de um projeto na ordem de exibição (código, demonstração, loja), só os que existem. */
export function projectLinks(links: Project["links"]): ProjectLink[] {
  return KINDS.flatMap((kind) => {
    const url = links[kind];
    return url ? [{ kind, url }] : [];
  });
}
