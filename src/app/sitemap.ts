import type { MetadataRoute } from "next";

import { site } from "@/lib/site";
import { suites, suiteHref } from "@/lib/suites";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.url, changeFrequency: "monthly", priority: 1 },
    { url: `${site.url}/dining`, changeFrequency: "monthly", priority: 0.8 },
    ...suites.map((s) => ({ url: `${site.url}${suiteHref(s)}`, changeFrequency: "monthly" as const, priority: 0.8 })),
  ];
}
