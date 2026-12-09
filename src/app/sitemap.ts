import type { MetadataRoute } from "next";
import { languageAlternates, listPaths, localePath } from "@/content/routes";
import { resolveSiteUrl } from "@/content/site-url";
import { routing } from "@/i18n/routing";

export const dynamic = "force-static";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const site = resolveSiteUrl();
  const entries = await Promise.all(
    routing.locales.map(async (locale) =>
      (await listPaths(locale)).map((path) => ({
        url: `${site}${localePath(locale, path)}`,
        alternates: {
          languages: Object.fromEntries(
            Object.entries(languageAlternates(path)).map(([language, href]) => [language, `${site}${href}`]),
          ),
        },
      })),
    ),
  );
  return entries.flat();
}
