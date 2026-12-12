import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/metadata";

const PUBLIC_ROUTES = [
  "",
  "/about",
  "/platform",
  "/market",
  "/how-it-works",
  "/pricing",
  "/faq",
  "/contact",
  "/privacy",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl();
  const lastModified = new Date();

  return PUBLIC_ROUTES.map((route) => ({
    url: `${siteUrl}${route || "/"}`,
    lastModified,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1.0 : route === "/privacy" ? 0.3 : 0.8,
  }));
}
