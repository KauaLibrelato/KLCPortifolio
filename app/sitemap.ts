import type { MetadataRoute } from "next";
import { details } from "./content";
import { siteUrl } from "./seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteUrl },
    ...details.map(({ slug }) => ({ url: new URL(`projetos/${slug}/`, siteUrl).href })),
  ];
}
