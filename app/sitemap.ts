import type { MetadataRoute } from "next";
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://kemisto.com/become-a-partner",
      changeFrequency: "monthly",
      priority: 0.6,
    },
    { url: "https://kemisto.com", changeFrequency: "monthly", priority: 1 },
  ];
}
