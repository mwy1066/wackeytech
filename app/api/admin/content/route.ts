import { adminFailure,adminJson,AdminError,readAdminBody,requireAdmin } from "../../../../lib/admin/supabase";
import { contentSchema,defaultContent } from "../../../../lib/admin/content-model";
export async function GET(){try{const {db}=await requireAdmin();const {data,error}=await db.from("wt_content").select("*").eq("id","site").maybeSingle();if(error)throw error;const {data:versions}=await db.from("wt_content_versions").select("id,created_at,body").eq("content_id","site").order("created_at",{ascending:false}).limit(10);return adminJson({content:data??{id:"site",draft:defaultContent,revision:0,published_at:null},versions:versions??[]});}catch(error){return adminFailure(error);}}
export async function POST(request:Request){try{
 const {db}=await requireAdmin();const body=await readAdminBody(request);const revision=Number(body.revision);if(!Number.isInteger(revision)||revision<0)throw new AdminError("Reload this draft.");
 if(body.action==="publish"){const {data,error}=await db.rpc("wt_publish_content",{content_key:"site",expected_revision:revision});if(error)throw new AdminError("The draft changed. Reload it before publishing.",409);return adminJson({content:data});}
 const parsed=contentSchema.safeParse(body.draft);if(!parsed.success)throw new AdminError(parsed.error.issues.map(i=>`${i.path.join(" · ")}: ${i.message}`).slice(0,3).join(" "));
 const result=revision===0?await db.from("wt_content").insert({id:"site",draft:parsed.data}).select().single():await db.from("wt_content").update({draft:parsed.data}).eq("id","site").eq("revision",revision).select().maybeSingle();
 if(result.error?.code==="23505"||!result.data&&!result.error)throw new AdminError("A newer draft exists. Reload before saving.",409);if(result.error)throw result.error;return adminJson({content:result.data});
}catch(error){return adminFailure(error);}}
