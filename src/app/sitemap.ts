import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { FEATURED_PROJECTS, INSIGHT_ARTICLES, SERVICES } from "@/content/site-data";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.domain;
  const now = new Date();

  const staticRoutes = [
    "",
    "/remote-chillers",
    "/cold-rooms",
    "/engineering",
    "/solutions",
    "/about",
    "/services",
    "/industries",
    "/projects",
    "/insights",
    "/careers",
    "/contact",
    "/request-a-quote",
    "/privacy-policy",
    "/cookie-policy",
    "/terms",
  ].map((route) => ({
    url: `${base}${route}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: route === "" ? 1.0 : 0.8,
  }));

  const serviceRoutes = SERVICES.map((s) => ({
    url: `${base}/services/${s.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.85,
  }));

  const projectRoutes = FEATURED_PROJECTS.map((p) => ({
    url: `${base}/projects/${p.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.65,
  }));

  const insightRoutes = INSIGHT_ARTICLES.map((a) => ({
    url: `${base}/insights/${a.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.65,
  }));

  return [...staticRoutes, ...serviceRoutes, ...projectRoutes, ...insightRoutes];
}
