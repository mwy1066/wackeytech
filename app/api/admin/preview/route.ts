import { cookies } from "next/headers";
import { adminFailure,adminJson,readAdminBody,requireAdmin } from "../../../../lib/admin/supabase";
export async function POST(request:Request){try{await requireAdmin();const body=await readAdminBody(request,1000);(await cookies()).set("wt-draft-preview",body.enabled?"1":"0",{httpOnly:true,sameSite:"lax",secure:process.env.NODE_ENV==="production",path:"/",maxAge:body.enabled?3600:0});return adminJson({ok:true});}catch(error){return adminFailure(error);}}
