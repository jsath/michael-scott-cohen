import type { MetadataRoute } from "next";
import { companies } from "@/lib/company-pages";
import { tools } from "@/lib/tools";
import { insights } from "@/lib/insights";
import { CONTENT_DATES, SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const core: MetadataRoute.Sitemap = [
    {
      url: `${SITE_URL}/`,
      lastModified: CONTENT_DATES.home,
      changeFrequency: "weekly",
      priority: 1,
      images: [`${SITE_URL}/images/michael-hero-latest.jpg`],
    },
    {
      url: `${SITE_URL}/ideas`,
      lastModified: "2026-12-14",
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/about`,
      lastModified: CONTENT_DATES.about,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/newsletter`,
      lastModified: CONTENT_DATES.newsletter,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/insights`,
      lastModified: "2026-12-14",
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/companies`,
      lastModified: CONTENT_DATES.seoExpansion,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/book`,
      lastModified: CONTENT_DATES.book,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/book-resources`,
      lastModified: "2026-12-09",
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/media`,
      lastModified: CONTENT_DATES.about,
      changeFrequency: "monthly",
      priority: 0.6,
    },
  ];

  return [
    ...core,
    ...["/tools",...tools.map(t=>"/tools/"+t.slug)].map(path=>({url:SITE_URL+path,lastModified:path === "/tools" ? "2026-12-14" : CONTENT_DATES.founderGuide,priority:0.85})),
    ...insights.map((item) => ({
      url: `${SITE_URL}/insights/${item.slug}`,
      lastModified: item.updated ?? item.published,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...companies.map((item) => ({
      url: `${SITE_URL}/companies/${item.slug}`,
      lastModified: item.slug === "cyndra" ? CONTENT_DATES.cyndra : CONTENT_DATES.seoExpansion,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
