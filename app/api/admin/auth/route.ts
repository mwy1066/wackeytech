import { adminDatabase, adminFailure, adminJson, AdminError, readAdminBody, requireAdmin } from "../../../../lib/admin/supabase";
import { cookies } from "next/headers";
export async function POST(request: Request) {
 try {
  const input=await readAdminBody(request,6000); const db=await adminDatabase();
  if(input.action==="logout") {const {error}=await db.auth.signOut();if(error)throw new AdminError("Could not sign out. Please try again.",503);(await cookies()).delete("wt-draft-preview");return adminJson({ok:true});}
  if(input.action==="password") {
   await requireAdmin();
   if(typeof input.password!=="string"||input.password.length<12||input.password.length>128)throw new AdminError("Use a password with 12 to 128 characters.");
   const {error}=await db.auth.updateUser({password:input.password});
   if(error)throw new AdminError("The password could not be changed. Try a new recovery link.");
   return adminJson({ok:true});
  }
  if(typeof input.email!=="string"||input.email.length>254)throw new AdminError("Enter your email address.");
  if(input.action==="reset") {
   const origin=new URL(request.url);const host=request.headers.get("host");if(host)origin.host=host;
   const {error}=await db.auth.resetPasswordForEmail(input.email,{redirectTo:`${origin.origin}/auth/callback?next=/admin/password`});
   if(error)throw new AdminError("A recovery email could not be requested. Please try again shortly.");
   return adminJson({message:"If this email has an account, a password recovery link will arrive shortly."});
  }
  if(input.action!=="login"||typeof input.password!=="string"||input.password.length>128)throw new AdminError("Enter your email and password.");
  const {error}=await db.auth.signInWithPassword({email:input.email,password:input.password});
  if(error)throw new AdminError("Sign-in failed. Check your email, password and email verification.",401);
  try {await requireAdmin();} catch(error) {await db.auth.signOut();throw error;}
  return adminJson({ok:true});
 }catch(error){return adminFailure(error);}
}
