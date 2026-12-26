import type { MetadataRoute } from "next";

import { site } from "@/content/site";

// Keep /_next/ crawlable: Google needs the CSS and JS to render the page.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      { userAgent: ["AhrefsBot", "SemrushBot"], allow: "/", crawlDelay: 10 },
    ],
    sitemap: `${site.url}/sitemap.xml`,
  };
}
