import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { getReadSitemapEntries } from "@/lib/reads";
import { WORK_PROJECTS } from "@/lib/work-projects";

// Regenerate hourly so posts published in Sanity appear in the sitemap without
// a redeploy. Without this the sitemap is frozen at build time.
export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // Build/deploy time: the honest <lastmod> for pages with no per-page tracking.
  const now = new Date();

  let reads: { slug: string; updatedAt?: string }[] = [];
  try {
    reads = await getReadSitemapEntries();
  } catch {
    // ignore
  }

  // Freshest child date, so the /reads index reflects when its content last changed.
  const newestRead = (): Date => {
    const dates = reads.map((r) => r.updatedAt).filter(Boolean) as string[];
    return dates.length ? new Date(dates.reduce((a, b) => (a > b ? a : b))) : now;
  };

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, lastModified: now, changeFrequency: "monthly", priority: 1 },
    { url: `${SITE_URL}/offerings`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/work`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/reads`, lastModified: newestRead(), changeFrequency: "weekly", priority: 0.7 },
    { url: `${SITE_URL}/contact`, lastModified: now, changeFrequency: "yearly", priority: 0.5 },
  ];

  // Custom project pages, registered in lib/work-projects.ts.
  const projectPages: MetadataRoute.Sitemap = WORK_PROJECTS.map((p) => ({
    url: `${SITE_URL}/work/${p.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const posts: MetadataRoute.Sitemap = reads.map((e) => ({
    url: `${SITE_URL}/reads/${e.slug}`,
    lastModified: e.updatedAt ? new Date(e.updatedAt) : now,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  return [...staticRoutes, ...projectPages, ...posts];
}
