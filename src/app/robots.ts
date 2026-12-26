import { SITE_URL } from "@/configuration";
import { MetadataRoute } from "next";
import { hadithSitemapIds } from "@/app/sitemaps/hadith/sitemap";

export const revalidate = 86400;

export default async function robots(): Promise<MetadataRoute.Robots> {
  const hadithIds = await hadithSitemapIds();
  const hadith = hadithIds.map(({ id }) => `${SITE_URL}/sitemaps/hadith/sitemap/${id}.xml`);
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/test", "/test/*"],
    },
    sitemap: [`${SITE_URL}/sitemap.xml`, ...hadith, `${SITE_URL}/sitemaps/jarh-tadil/sitemap.xml`],
    host: SITE_URL,
  };
}
