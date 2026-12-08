import type { MetadataRoute } from "next";
import { getAllPostSlugs } from "./queries";
import { BLOG_PATH, SITE_URL } from "./config";

// Merge into app/sitemap.ts:  return [...existingEntries, ...(await getBlogSitemapEntries())]
export async function getBlogSitemapEntries(): Promise<MetadataRoute.Sitemap> {
  const posts = (await getAllPostSlugs()).filter((p) => !p.noindex);
  const newest = posts.map((p) => +new Date(p.updated_at)).sort((a, b) => b - a)[0];

  return [
    {
      url: `${SITE_URL}${BLOG_PATH}`,
      lastModified: newest ? new Date(newest) : new Date(),
      changeFrequency: "weekly",
      priority: 0.7,
    },
    ...posts.map((p) => ({
      url: `${SITE_URL}${BLOG_PATH}/${p.slug}`,
      lastModified: new Date(p.updated_at),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
