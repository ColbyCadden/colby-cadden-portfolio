import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { siteConfig } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteConfig.url, priority: 1 },
    { url: `${siteConfig.url}/projects`, priority: 0.8 },
    ...projects.map(({ slug }) => ({
      url: `${siteConfig.url}/projects/${slug}`,
      priority: 0.7,
    })),
  ];
}
