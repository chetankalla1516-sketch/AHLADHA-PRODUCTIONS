import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://ahladhaproductions.com";
  const routes = [
    "",
    "/about",
    "/services",
    "/packages",
    "/portfolio",
    "/booking",
    "/testimonials",
    "/blog",
    "/contact",
    "/faq",
    "/privacy",
    "/terms",
  ];
  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date().toISOString(),
    changeFrequency: "monthly",
    priority: route === "" ? 1 : 0.8,
  }));
}
