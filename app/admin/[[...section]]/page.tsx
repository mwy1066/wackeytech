import { redirect,notFound } from "next/navigation";
import { AdminError,requireAdmin } from "../../../lib/admin/supabase";
import { AdminShell } from "../ui/shell";
import { Overview,RecordsPanel,LeadsPanel,ActivityPanel,MediaPanel } from "../ui/dashboard";
import { WebsiteEditor } from "../ui/website-editor";
export default async function AdminPage({params}:{params:Promise<{section?:string[]}>}){
 const {section=[]}=await params;const tab=section[0]??"overview";
 if(section.length>1||!["overview","clients","projects","quotations","invoices","enquiries","website","media","activity"].includes(tab))notFound();
 let email="";try{const {user}=await requireAdmin();email=user.email??"";}catch(error){if(error instanceof AdminError&&error.status===401)redirect("/admin/login");return <main className="admin-access-error"><h1>Admin access unavailable</h1><p>{error instanceof AdminError?error.message:"The dashboard connection is temporarily unavailable."}</p><a href="/admin/login">Return to sign in</a></main>;}
 return <AdminShell tab={tab} email={email}>{tab==="overview"?<Overview/>:tab==="website"?<WebsiteEditor/>:tab==="media"?<MediaPanel/>:tab==="enquiries"?<LeadsPanel/>:tab==="activity"?<ActivityPanel/>:<RecordsPanel kind={tab as "clients"|"projects"|"quotations"|"invoices"}/>}</AdminShell>;
}
