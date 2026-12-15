import type { MetadataRoute } from "next";
import { POSTS, SERVICE_LIST } from "@/lib/content";
import { SITE_URL } from "@/lib/data";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/about", "/services", "/blog", "/faq", "/contact", "/privacy", "/terms"];
  return [
    ...pages.map((p) => ({ url: `${SITE_URL}${p}`, priority: p === "" ? 1 : 0.7 })),
    ...SERVICE_LIST.map((s) => ({ url: `${SITE_URL}/services/${s.slug}`, priority: 0.6 })),
    ...POSTS.map((p) => ({ url: `${SITE_URL}/blog/${p.slug}`, priority: 0.5 })),
  ];
}
