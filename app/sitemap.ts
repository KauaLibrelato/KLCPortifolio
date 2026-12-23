import { paths } from "./paths";
import type { MetadataRoute } from "next";
import { details } from "./content";
import { siteUrl } from "./seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [false, true].flatMap(en => {
    const route = paths(en);
    return [route.home, route.links, ...details.map(({ slug }) => route.project(slug))]
      .map(path => ({ url: new URL(path, siteUrl).href }));
  });
}
