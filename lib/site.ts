import type { Metadata } from "next";

// One production origin for canonical URLs, robots and sitemap. Never infer it from requests.
export const SITE_URL = "https://seller-margin-lab.vercel.app";
export function pageMetadata(title: string, description: string, pathname: string): Metadata {
  return { title, description, alternates: { canonical: SITE_URL + pathname },
    openGraph: { title, description, url: SITE_URL + pathname, siteName: "셀러 실마진 계산기", locale: "ko_KR", type: "website" },
    twitter: { card: "summary", title, description } };
}
