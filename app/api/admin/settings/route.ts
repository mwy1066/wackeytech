import { requireAdmin,adminFailure,adminJson } from "../../../../lib/admin/supabase";
import { getPublishedSiteContent } from "../../../../lib/site-content";
export async function GET(){try{await requireAdmin();return adminJson({settings:(await getPublishedSiteContent()).settings});}catch(error){return adminFailure(error);}}
