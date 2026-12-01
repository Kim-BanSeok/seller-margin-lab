import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { articles } from "@/lib/articles";
export default function sitemap(): MetadataRoute.Sitemap {
 // Draft operator/privacy pages are reachable via navigation but not submitted for indexing.
 return ["/", "/guide", "/learn", ...articles.map(a => "/learn/"+a.slug)].map(p => ({ url: SITE_URL+p }));
}
