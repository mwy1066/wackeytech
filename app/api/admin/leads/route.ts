import { get,list } from "@vercel/blob";
import { z } from "zod";
import { adminFailure,adminJson,AdminError,readAdminBody,requireAdmin } from "../../../../lib/admin/supabase";
const leadSchema=z.object({id:z.string().regex(/^WT-[A-F0-9]{12}$/),name:z.string().max(100),email:z.email(),company:z.string().max(150),services:z.array(z.string()).max(30),timeline:z.string().max(100),message:z.string().max(5000),createdAt:z.string()});
export async function GET(request:Request){try{
 const {db}=await requireAdmin();const cursor=new URL(request.url).searchParams.get("cursor")??undefined;
 const result=await list({prefix:"enquiries/",limit:50,...(cursor?{cursor}:{})});
 const rows=await Promise.all(result.blobs.map(async blob=>{const item=await get(blob.pathname,{access:"private",useCache:false});if(!item||item.statusCode!==200)throw new Error("Enquiry read failed.");const value=await new Response(item.stream).json();return leadSchema.parse(value);}));
 const ids=rows.map(r=>r.id);const {data,error}=ids.length?await db.from("wt_leads").select("*").in("id",ids):{data:[],error:null};if(error)throw error;
 return adminJson({leads:rows.map(row=>({...row,...data?.find(m=>m.id===row.id),data:row,status:data?.find(m=>m.id===row.id)?.status??"new",notes:data?.find(m=>m.id===row.id)?.notes??"",revision:data?.find(m=>m.id===row.id)?.revision??0})).sort((a,b)=>b.createdAt.localeCompare(a.createdAt)),cursor:result.hasMore?result.cursor:null});
}catch(error){return adminFailure(error);}}
export async function POST(request:Request){try{
 const {db}=await requireAdmin();const input=await readAdminBody(request,35000);
 const parsed=z.object({id:z.string().regex(/^WT-[A-F0-9]{12}$/),revision:z.number().int().nonnegative(),status:z.enum(["new","contacted","qualified","won","lost","archived"]),notes:z.string().max(20000),client_id:z.union([z.uuid(),z.null()]),data:leadSchema}).safeParse(input);
 if(!parsed.success)throw new AdminError("Check the enquiry details.");
 const {id,revision,...value}=parsed.data;
 if(value.client_id){const {data}=await db.from("wt_records").select("id").eq("id",value.client_id).eq("kind","clients").maybeSingle();if(!data)throw new AdminError("Select an existing client.");}
 const result=revision===0?await db.from("wt_leads").insert({id,...value}).select().single():await db.from("wt_leads").update(value).eq("id",id).eq("revision",revision).select().maybeSingle();
 if(result.error?.code==="23505"||!result.data&&!result.error)throw new AdminError("This enquiry changed. Reload before saving.",409);if(result.error)throw result.error;return adminJson({lead:result.data});
}catch(error){return adminFailure(error);}}
