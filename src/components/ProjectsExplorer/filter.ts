import { AREAS, PROJECT_TYPES, type Area, type ProjectType } from "@/content/taxonomy";

export type Filter = { area: Area | "all"; type: ProjectType | "all" };

export const NO_FILTER: Filter = { area: "all", type: "all" };

type Filterable = { areas: readonly Area[]; type: ProjectType };

/** As duas dimensões valem juntas (E). */
export function matchesFilter(item: Filterable, filter: Filter): boolean {
  return (
    (filter.area === "all" || item.areas.includes(filter.area)) &&
    (filter.type === "all" || filter.type === item.type)
  );
}

export function isFiltering(filter: Filter): boolean {
  return filter.area !== "all" || filter.type !== "all";
}

/** Só as áreas e os tipos que ocorrem nos itens, na ordem de `AREAS` e `PROJECT_TYPES`. */
export function availableOptions(items: readonly Filterable[]): { areas: Area[]; types: ProjectType[] } {
  return {
    areas: AREAS.filter((area) => items.some((item) => item.areas.includes(area))),
    types: PROJECT_TYPES.filter((type) => items.some((item) => item.type === type)),
  };
}
