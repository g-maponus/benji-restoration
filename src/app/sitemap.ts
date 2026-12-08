import type { MetadataRoute } from "next";
import { business } from "@/lib/business";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: business.url, changeFrequency: "monthly", priority: 1 },
    { url: `${business.url}/projects`, changeFrequency: "monthly", priority: 0.8 },
  ];
}
