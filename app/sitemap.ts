import type { MetadataRoute } from "next";
import { profile, projects } from "@/lib/portfolio";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", "/about", "/work", "/contact", ...projects.map(({ slug }) => `/work/${slug}`)];
  return paths.map((path) => ({ url: new URL(path, profile.siteUrl).href }));
}
