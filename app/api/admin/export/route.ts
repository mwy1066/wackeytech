import { adminFailure,requireAdmin } from "../../../../lib/admin/supabase";
export async function GET(){try{
 const {db}=await requireAdmin();const result:Record<string,unknown[]>={};
 for(const table of ["wt_records","wt_leads","wt_content","wt_published","wt_content_versions","wt_activity"]){const rows:unknown[]=[];for(let page=0;;page++){const {data,error}=await db.from(table).select("*").order("id").range(page*500,page*500+499);if(error)throw error;rows.push(...data);if(data.length<500)break;}result[table]=rows;}
 return new Response(JSON.stringify({format:"wackeytech-records-v1",exportedAt:new Date().toISOString(),...result},null,2),{headers:{"Content-Type":"application/json","Content-Disposition":`attachment; filename="wackeytech-records-${new Date().toISOString().slice(0,10)}.json"`,"Cache-Control":"private, no-store","X-Content-Type-Options":"nosniff"}});
}catch(error){return adminFailure(error);}}
