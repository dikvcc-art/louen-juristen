import type { MetadataRoute } from "next";

const baseUrl = "https://www.louenjuristen.nl";

const routes = [
  "",
  "/diensten",
  "/voor-particulieren",
  "/voor-ondernemers",
  "/voor-creators",
  "/tarieven",
  "/over-mij",
  "/contact",
  "/algemene-voorwaarden",
  "/privacyverklaring",
  "/cookieverklaring",
  "/disclaimer",
  "/klachtenregeling",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: route === "" ? 1 : 0.7,
  }));
}
