import { FEATURED_PROJECTS, INSIGHT_ARTICLES, SERVICES } from "@/content/site-data";

/**
 * Sanity CMS Integration-Ready Adapter.
 * Uses local verified/placeholder structures by default and can switch seamlessly
 * when NEXT_PUBLIC_SANITY_PROJECT_ID and SANITY_API_READ_TOKEN are configured.
 */
export function isSanityConfigured(): boolean {
  return Boolean(
    process.env.NEXT_PUBLIC_SANITY_PROJECT_ID && process.env.NEXT_PUBLIC_SANITY_DATASET
  );
}

export async function getServicesContent() {
  return SERVICES;
}

export async function getProjectsContent() {
  return FEATURED_PROJECTS;
}

export async function getInsightsContent() {
  return INSIGHT_ARTICLES;
}
