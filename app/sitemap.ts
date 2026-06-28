import { SEO_CONFIG } from "@/lib/seo";
import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/about", "/tokenomics", "/community", "/roadmap"];

  return routes.map((route) => ({
    url: `${SEO_CONFIG.siteUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "hourly" : "weekly",
    priority: route === "" ? 1 : 0.8,
  }));
}
