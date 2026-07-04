import type { MetadataRoute } from "next";
import { SAMPLE_LOGINS } from "@/lib/leetcode/samples";

const BASE = "https://leetfut.fun";



export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: BASE, changeFrequency: "weekly", priority: 1 },
    ...SAMPLE_LOGINS.map((login) => ({
      url: `${BASE}/${login}`,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
  ];
}
