import { adminFailure,adminJson,AdminError,assertSameOrigin,requireAdmin } from "../../../../lib/admin/supabase";
export async function GET(){try{const {db}=await requireAdmin();const {data,error}=await db.storage.from("wt-media").list("",{limit:1000,sortBy:{column:"created_at",order:"desc"}});if(error)throw error;return adminJson({files:(data??[]).map(f=>({name:f.name,url:db.storage.from("wt-media").getPublicUrl(f.name).data.publicUrl,created_at:f.created_at}))});}catch(error){return adminFailure(error);}}
export async function POST(request:Request){try{
 const {db}=await requireAdmin();assertSameOrigin(request);
 if(Number(request.headers.get("content-length"))>4300000)throw new AdminError("Choose an image smaller than 4 MB.",413);
 const form=await request.formData();const file=form.get("file");if(!(file instanceof File)||file.size>4194304)throw new AdminError("Choose an image smaller than 4 MB.");
 const bytes=new Uint8Array(await file.arrayBuffer());let type="";let ext="";
 if(bytes.length>24&&[137,80,78,71,13,10,26,10].every((b,i)=>bytes[i]===b)){type="image/png";ext="png";}
 else if(bytes.length>12&&bytes[0]===255&&bytes[1]===216&&bytes[2]===255){type="image/jpeg";ext="jpg";}
 else if(bytes.length>12&&new TextDecoder().decode(bytes.slice(0,4))==="RIFF"&&new TextDecoder().decode(bytes.slice(8,12))==="WEBP"){type="image/webp";ext="webp";}
 if(!type)throw new AdminError("Upload a PNG, JPEG or WebP image.");
 const path=`${crypto.randomUUID()}.${ext}`;const {error}=await db.storage.from("wt-media").upload(path,bytes,{contentType:type,upsert:false,cacheControl:"31536000"});if(error)throw error;
 return adminJson({name:path,url:db.storage.from("wt-media").getPublicUrl(path).data.publicUrl},201);
}catch(error){return adminFailure(error);}}
