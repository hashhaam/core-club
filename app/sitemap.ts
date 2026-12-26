import type { MetadataRoute } from "next";

import { site } from "@/content/site";

/** Add every new public page here. */
const routes = ["", "/pre-register", "/contact"];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({ url: `${site.url}${route}` }));
}
