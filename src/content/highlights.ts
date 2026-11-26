import type { Project } from "./schema";

/** Quantidade de projetos em destaque no Início (BRIEFING.md §4.1). */
export const HIGHLIGHT_COUNT = 3;

/** Só os projetos `featured`, na ordem recebida (`loadProjects` já ordena por `order` e slug), até `count`. */
export function pickHighlights(projects: Project[], count: number = HIGHLIGHT_COUNT): Project[] {
  return projects.filter((project) => project.featured).slice(0, count);
}
