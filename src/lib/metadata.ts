import type { Metadata } from "next";
import { SITE_CONFIG } from "./site-content";

export function getSiteUrl(): string {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (configured) {
    return configured.replace(/\/+$/, "");
  }
  const vercelUrl = process.env.VERCEL_URL?.trim();
  if (vercelUrl) {
    return `https://${vercelUrl.replace(/\/+$/, "")}`;
  }
  return "http://localhost:3000";
}

export function isIndexingAllowed(): boolean {
  const vercelEnv = process.env.VERCEL_ENV;
  if (vercelEnv && vercelEnv !== "production") {
    return false;
  }
  if (process.env.NEXT_PUBLIC_INDEXING_ENABLED === "false") {
    return false;
  }
  if (process.env.NEXT_PUBLIC_INDEXING_ENABLED === "true") {
    return true;
  }
  return vercelEnv === "production";
}

export function buildPageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  const siteUrl = getSiteUrl();
  const canonicalUrl = path === "/" ? siteUrl : `${siteUrl}${path}`;
  const fullTitle =
    path === "/" ? `${SITE_CONFIG.brandName} — ${SITE_CONFIG.tagline}` : `${title} | ${SITE_CONFIG.brandName}`;

  return {
    title: path === "/" ? { absolute: fullTitle } : title,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: fullTitle,
      description,
      url: canonicalUrl,
      siteName: SITE_CONFIG.brandName,
      locale: SITE_CONFIG.locale,
      type: "website",
      images: [
        {
          url: `${siteUrl}/og-default.svg`,
          width: 1200,
          height: 630,
          alt: `${SITE_CONFIG.brandName} — ${title}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [`${siteUrl}/og-default.svg`],
    },
  };
}
