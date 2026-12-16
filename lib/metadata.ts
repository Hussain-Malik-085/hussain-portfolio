import type { Metadata } from "next";
import { profile } from "./portfolio";

export function pageMetadata(title: string, description: string, path: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title: `${title} | ${profile.name}`, description, url: path, siteName: profile.name, type: "website", images: ["/opengraph-image"] },
  };
}
