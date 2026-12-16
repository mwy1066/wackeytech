import { cache } from "react";
import type { Metadata } from "next";
import { cookies } from "next/headers";
import { publicDatabase, requireAdmin } from "./admin/supabase";
import { contentSchema, defaultContent } from "./admin/content-model";
export const getPublishedSiteContent = cache(async () => {
 // Keep the portfolio reviewable when its preview database is not available.
 // Production and authenticated draft reads keep their existing behavior.
 try {
  const {data,error} = await publicDatabase().from("wt_published").select("body").eq("id","site").maybeSingle();
  if(error) throw new Error("Website content is temporarily unavailable.");
  return data ? contentSchema.parse(data.body) : defaultContent;
 } catch (error) {
  if (process.env.VERCEL_ENV === "preview" || process.env.WACKEYTECH_STAGING === "1") return defaultContent;
  throw error;
 }
});
export const getSiteContent = cache(async () => {
 if ((await cookies()).get("wt-draft-preview")?.value === "1") {
  let access;try{access=await requireAdmin();}catch{return getPublishedSiteContent();}
  const {db}=access;
  const {data,error} = await db.from("wt_content").select("draft").eq("id","site").maybeSingle();
  if(error) throw new Error("The website draft is unavailable.");
  return data ? contentSchema.parse(data.draft) : defaultContent;
 }
 return getPublishedSiteContent();
});
export async function pageMetadata(path: string): Promise<Metadata> {
 const content=await getSiteContent(); const seo=content.seo[path];
 return { title:seo?.title,description:seo?.description,alternates:{canonical:path},openGraph:{title:seo?.title,description:seo?.description,images:[{url:content.settings.socialImage,width:1200,height:630}]},twitter:{card:"summary_large_image",images:[content.settings.socialImage]} };
}
