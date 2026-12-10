import type { MetadataRoute } from "next";
import { resolveSiteUrl } from "@/content/site-url";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/" }, sitemap: `${resolveSiteUrl()}/sitemap.xml` };
}
