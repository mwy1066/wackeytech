import type { MetadataRoute } from "next";
import { getSiteContent } from "../lib/site-content";
import { siteUrl } from "../lib/site-url";
export default async function sitemap(): Promise<MetadataRoute.Sitemap> { const {services,portfolio}=await getSiteContent();return ["", "/services", "/work", "/about", "/contact", "/privacy", ...portfolio.filter(p=>p.published).map(p=>`/work/${p.slug}`), ...services.map(s => `/services/${s.slug}`)].map(path => ({ url: `${siteUrl}${path}`, changeFrequency: "monthly" as const, priority: path === "" ? 1 : 0.7 })); }
