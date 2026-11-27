// Sem `zod` de propósito: o componente de filtros roda no cliente e importa daqui.

/** Áreas do filtro da lista de projetos (os rótulos de tela ficam em `messages/`). */
export const AREAS = ["backend-dados", "web", "mobile", "dados-ia"] as const;
export type Area = (typeof AREAS)[number];

/** Tipos de projeto do filtro da lista. */
export const PROJECT_TYPES = ["produto", "cliente", "estudo"] as const;
export type ProjectType = (typeof PROJECT_TYPES)[number];
