import { afterEach, describe, expect, it, vi } from "vitest";
import { isConservativeMode } from "@/content/mode";

afterEach(() => vi.unstubAllEnvs());

describe("isConservativeMode", () => {
  it.each([
    ["true", true],
    [" TRUE ", true],
    ["True", true],
    ["false", false],
    ["", false],
    ["1", false],
    ["yes", false],
    ["on", false],
    [undefined, false],
  ])("valor %j liga o modo? %s", (value, expected) => {
    expect(isConservativeMode({ SITE_CONSERVATIVE_MODE: value })).toBe(expected);
  });

  it("sem argumento, lê process.env", () => {
    vi.stubEnv("SITE_CONSERVATIVE_MODE", "true");
    expect(isConservativeMode()).toBe(true);
    vi.stubEnv("SITE_CONSERVATIVE_MODE", "false");
    expect(isConservativeMode()).toBe(false);
  });

  it("ignora outras variáveis", () => {
    expect(isConservativeMode({ NEXT_PUBLIC_SITE_CONSERVATIVE_MODE: "true" })).toBe(false);
  });
});
