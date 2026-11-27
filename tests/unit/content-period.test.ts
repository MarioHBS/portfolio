import { describe, expect, it } from "vitest";
import { describePeriod } from "@/content/period";

describe("describePeriod", () => {
  it("sem end, está em andamento", () => {
    expect(describePeriod({ start: 2024 })).toEqual({ kind: "ongoing", start: 2024 });
  });

  it("com end igual a start, é um ano só", () => {
    expect(describePeriod({ start: 2024, end: 2024 })).toEqual({ kind: "single", start: 2024, end: 2024 });
  });

  it("com end maior, é um intervalo", () => {
    expect(describePeriod({ start: 2024, end: 2025 })).toEqual({ kind: "range", start: 2024, end: 2025 });
  });
});
