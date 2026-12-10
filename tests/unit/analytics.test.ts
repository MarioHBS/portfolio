import { describe, expect, it } from "vitest";
import { isAnalyticsEnabled } from "@/content/analytics";

describe("isAnalyticsEnabled", () => {
  it("liga na Vercel ou com SITE_ANALYTICS=true", () => {
    expect(isAnalyticsEnabled({ VERCEL: "1" })).toBe(true);
    expect(isAnalyticsEnabled({ SITE_ANALYTICS: "true" })).toBe(true);
  });

  it("fica desligada no resto", () => {
    expect(isAnalyticsEnabled({})).toBe(false);
    expect(isAnalyticsEnabled({ VERCEL: "", SITE_ANALYTICS: "false" })).toBe(false);
  });
});
