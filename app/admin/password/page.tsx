import { redirect } from "next/navigation";
import { requireAdmin } from "../../../lib/admin/supabase";
import { LoginForm } from "../ui/login-form";
export default async function Password(){try{await requireAdmin();}catch{redirect("/admin/login");}return <LoginForm passwordOnly/>;}
