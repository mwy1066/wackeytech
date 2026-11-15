import { createServerClient } from "@supabase/ssr";
import { createClient } from "@supabase/supabase-js";
import { cookies } from "next/headers";

export function databaseConfig() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) throw new Error("The dashboard database is not connected yet.");
  return { url, key };
}
export async function adminDatabase() {
  const { url, key } = databaseConfig();
  const jar = await cookies();
  return createServerClient(url, key, { cookies: {
    getAll: () => jar.getAll(),
    setAll(values) { try { values.forEach(({ name, value, options }) => jar.set(name, value, options)); } catch { /* The proxy refreshes cookies for server-rendered pages. */ } },
  } });
}
export function publicDatabase() {
  const { url, key } = databaseConfig();
  return createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
}
export class AdminError extends Error { constructor(message: string, public status = 400) { super(message); } }
export async function requireAdmin() {
  const db = await adminDatabase();
  const { data: { user }, error } = await db.auth.getUser();
  if (error || !user || !user.email_confirmed_at) throw new AdminError("Please sign in to your owner account.", 401);
  const { data, error: membershipError } = await db.from("wt_admin_members").select("user_id").eq("user_id", user.id).maybeSingle();
  if (membershipError) throw new AdminError("Owner access could not be checked. Please try again.", 503);
  if (!data) throw new AdminError("This account does not have WackeyTech admin access.", 403);
  return { db, user };
}
export function adminJson(data: unknown, status = 200) {
  return Response.json(data, { status, headers: { "Cache-Control": "private, no-store", "X-Content-Type-Options": "nosniff", "X-Robots-Tag": "noindex, nofollow" } });
}
export function adminFailure(error: unknown) {
  if (error instanceof AdminError) return adminJson({ error: error.message }, error.status);
  return adminJson({ error: "The request could not be completed. Please try again." }, 503);
}
export function assertSameOrigin(request: Request) {
  const url = new URL(request.url);
  const host = request.headers.get("host");
  if (host) url.host = host;
  if (request.headers.get("origin") !== url.origin || request.headers.get("sec-fetch-site") === "cross-site") throw new AdminError("Please make this change from the WackeyTech dashboard.", 403);
}
export async function readAdminBody(request: Request, limit = 500000) {
  assertSameOrigin(request);
  if (!request.headers.get("content-type")?.startsWith("application/json")) throw new AdminError("Please send JSON.", 415);
  if (Number(request.headers.get("content-length")) > limit) throw new AdminError("This request is too large.", 413);
  const text = await request.text();
  if (text.length > limit) throw new AdminError("This request is too large.", 413);
  try { return JSON.parse(text); } catch { throw new AdminError("The request could not be read."); }
}
