import { NextResponse } from "next/server";
import { adminDatabase } from "../../../lib/admin/supabase";
export async function GET(request: Request){
 const url=new URL(request.url); const host=request.headers.get("host");if(host)url.host=host;
 const next=url.searchParams.get("next")==="/admin/password"?"/admin/password":"/admin";
 const code=url.searchParams.get("code");const token=url.searchParams.get("token_hash");const type=url.searchParams.get("type");
 const db=await adminDatabase();
 const result=code?await db.auth.exchangeCodeForSession(code):token&&(type==="recovery"||type==="email")?await db.auth.verifyOtp({token_hash:token,type}):{error:true};
 const response=NextResponse.redirect(new URL(result.error?"/admin/login?error=link":next,url.origin));
 response.headers.set("Cache-Control","private, no-store");return response;
}
