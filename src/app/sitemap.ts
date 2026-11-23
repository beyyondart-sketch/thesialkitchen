import type { MetadataRoute } from "next";
import { site, navigation } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [...navigation.map((n) => n.href), "/reservations", "/privacy", "/accessibility"];
  const now = new Date();
  return routes.map((route) => ({
    url: `${site.url}${route === "/" ? "" : route}`,
    lastModified: now,
    changeFrequency: route === "/menu" ? "weekly" : "monthly",
    priority: route === "/" ? 1 : route === "/menu" || route === "/reservations" ? 0.9 : 0.7,
  }));
}
