import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://www.sitesphere.me";
  return [
    { url: `${base}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${base}/services`, changeFrequency: "monthly", priority: 0.9 },
    {
      url: `${base}/services/website-design`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${base}/services/local-seo`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${base}/services/google-business-profile`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${base}/services/custom-business-systems`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${base}/services/ugc-ads`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    { url: `${base}/portfolio`, changeFrequency: "monthly", priority: 0.8 },
  ];
}
