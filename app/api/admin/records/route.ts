import { z } from "zod";
import { adminFailure,adminJson,AdminError,readAdminBody,requireAdmin } from "../../../../lib/admin/supabase";
import { clientSchema,projectSchema,documentSchema,documentTotals,kinds,type DocumentData } from "../../../../lib/admin/models";
export async function GET(request:Request){try{
 const {db}=await requireAdmin();const params=new URL(request.url).searchParams;
 const kind=z.enum(kinds).parse(params.get("kind"));const page=Math.max(0,Math.min(10000,Number(params.get("page"))||0));
 let query=db.from("wt_records").select("*",{count:"exact"}).eq("kind",kind).order("updated_at",{ascending:false}).range(page*100,page*100+99);
 if(params.get("id"))query=query.eq("id",z.uuid().parse(params.get("id")));
 const {data,error,count}=await query;if(error)throw error;return adminJson({records:data,total:count,page});
}catch(error){return adminFailure(error);}}
export async function POST(request:Request){try{
 const {db}=await requireAdmin();const body=await readAdminBody(request,180000);const kind=z.enum(kinds).parse(body.kind);
 const id=body.id?z.uuid().parse(body.id):undefined; const revision=z.number().int().nonnegative().parse(body.revision??0);
 let existing=null;
 if(id){const {data,error}=await db.from("wt_records").select("*").eq("id",id).eq("kind",kind).single();if(error||!data)throw new AdminError("This record was not found.",404);existing=data;if(data.revision!==revision)throw new AdminError("This record changed in another window. Reload before saving.",409);}
 if(body.action==="archive"||body.action==="restore"){
  if(!id)throw new AdminError("Select a saved record.");
  const {data,error}=await db.from("wt_records").update({archived:body.action==="archive"}).eq("id",id).eq("revision",revision).select().maybeSingle();
  if(error)throw error;if(!data)throw new AdminError("This record changed. Please reload.",409);return adminJson({record:data});
 }
 if(body.action==="convert"){
  if(!existing||kind!=="quotations"||existing.data.status!=="accepted")throw new AdminError("Accept the saved quotation before creating its invoice.");
  const {data:prior}=await db.from("wt_records").select("*").eq("kind","invoices").eq("source_id",id!).maybeSingle();if(prior)return adminJson({record:prior});
  const converted={...existing.data,status:"draft",payments:[],title:existing.data.title,issueDate:new Date().toLocaleDateString("en-CA",{timeZone:"Asia/Karachi"}),dueDate:""};
  const {data,error}=await db.from("wt_records").insert({kind:"invoices",data:converted,client_id:existing.client_id,project_id:existing.project_id,source_id:id}).select().single();
  if(error?.code==="23505")throw new AdminError("An invoice was already created for this quotation. Open Invoices.",409);if(error)throw error;return adminJson({record:data},201);
 }
 const schema=kind==="clients"?clientSchema:kind==="projects"?projectSchema:documentSchema;
 const parsed=schema.safeParse(body.data);if(!parsed.success)throw new AdminError(parsed.error.issues[0]?.message||"Check the record fields.");
 const value=parsed.data;let clientId:string|null=null;let projectId:string|null=null;let snapshot=undefined;
 if("clientId" in value){clientId=value.clientId;const {data:client,error}=await db.from("wt_records").select("data,archived").eq("id",clientId).eq("kind","clients").maybeSingle();if(error||!client)throw new AdminError("Select an existing client.");if(client.archived&&existing?.client_id!==clientId)throw new AdminError("Restore this client before creating new records.");snapshot=existing?.client_id===clientId&&existing.data.clientSnapshot?existing.data.clientSnapshot:client.data;}
 if("projectId" in value&&value.projectId){projectId=value.projectId;const {data:project}=await db.from("wt_records").select("id").eq("id",projectId).eq("kind","projects").eq("client_id",clientId!).maybeSingle();if(!project)throw new AdminError("The project must belong to the selected client.");}
 if(kind==="quotations"||kind==="invoices"){
  const doc=value as DocumentData;
  const allowed=kind==="quotations"?["draft","sent","accepted","declined"]:["draft","issued","void"];
  if(!allowed.includes(doc.status))throw new AdminError("Choose a valid document status.");
  if(kind==="quotations"&&doc.payments.length)throw new AdminError("Record payments against an invoice.");
  if(doc.status==="draft"&&doc.payments.length)throw new AdminError("Issue the invoice before recording payments.");
  try{documentTotals(doc);}catch(e){throw new AdminError(e instanceof Error?e.message:"Check document totals.");}
 }
 const payload={kind,data:{...value,...(snapshot?{clientSnapshot:snapshot}:{})},client_id:clientId,project_id:projectId};
 const result=id?await db.from("wt_records").update(payload).eq("id",id).eq("revision",revision).select().maybeSingle():await db.from("wt_records").insert(payload).select().single();
 if(result.error)throw result.error;if(!result.data)throw new AdminError("This record changed. Please reload.",409);return adminJson({record:result.data},id?200:201);
}catch(error){if(error instanceof z.ZodError)return adminJson({error:"Check the selected record and fields."},400);return adminFailure(error);}}
