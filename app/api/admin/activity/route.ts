import { adminFailure,adminJson,requireAdmin } from "../../../../lib/admin/supabase";
export async function GET(){try{const {db}=await requireAdmin();const {data,error}=await db.from("wt_activity").select("*").order("created_at",{ascending:false}).limit(100);if(error)throw error;return adminJson({activity:data});}catch(error){return adminFailure(error);}}
