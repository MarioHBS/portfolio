import type { Project } from "./schema";

export type PeriodDescription = { kind: "single" | "range" | "ongoing"; start: number; end?: number };

/** Como escrever o período de um projeto (a tela usa `Projects.period.<kind>`). */
export function describePeriod({ start, end }: Project["period"]): PeriodDescription {
  if (end === undefined) return { kind: "ongoing", start };
  return { kind: end === start ? "single" : "range", start, end };
}
