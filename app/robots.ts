import type { MetadataRoute } from "next";
import { siteUrl } from "../lib/site-url";
export default function robots(): MetadataRoute.Robots { if (process.env.WACKEYTECH_STAGING === "1") return { rules: { userAgent: "*", disallow: "/" } }; return { rules: { userAgent: "*", allow: "/", disallow: ["/api/","/admin/","/auth/"] }, sitemap: `${siteUrl}/sitemap.xml` }; }
