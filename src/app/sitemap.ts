import type { MetadataRoute } from "next";
import { SITE } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE.url, changeFrequency: "monthly", priority: 1 },
    { url: `${SITE.url}/museum`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE.url}/film`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE.url}/story`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE.url}/orchards`, changeFrequency: "monthly", priority: 0.8 },
    ...["valley", "fruit", "work", "people", "maps"].map((p) => ({ url: `${SITE.url}/orchards/${p}`, changeFrequency: "monthly" as const, priority: 0.6 })),
    { url: `${SITE.url}/library`, changeFrequency: "monthly", priority: 0.7 },
  ];
}
