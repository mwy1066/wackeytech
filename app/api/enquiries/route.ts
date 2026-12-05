import { z } from "zod";
import { list, put } from "@vercel/blob";

const schema = z.object({
  name: z.string().trim().min(1, "Please enter your name.").max(100),
  email: z.string().trim().email("Please enter a valid email address.").max(254),
  company: z.string().trim().max(150).default(""),
  services: z.array(z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/).max(80)).min(1).max(30),
  timeline: z.enum(["Exploring options", "As soon as possible", "Within a month", "In 1–3 months", "I have a specific deadline"]),
  message: z.string().trim().min(20, "Please tell us a little more about your project (at least 20 characters).").max(5000),
  website: z.string().max(0, "Unable to accept this submission.").default(""),
});
const json = (data: unknown, status = 200) => Response.json(data, { status, headers: { "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" } });
export async function POST(request: Request) {
  if (!request.headers.get("content-type")?.startsWith("application/json")) return json({ error: "Please submit the project form as JSON." }, 415);
  const origin = request.headers.get("origin");
  const requestUrl = new URL(request.url);
  // Next.js can normalize request.url to localhost; Host reflects the browser's destination.
  const host = request.headers.get("host");
  if (host) requestUrl.host = host;
  if (origin && origin !== requestUrl.origin) return json({ error: "Please send your enquiry from this website." }, 403);
  if (Number(request.headers.get("content-length")) > 12000) return json({ error: "Your enquiry is too long." }, 413);
  let input: unknown;
  try { const body = await request.text(); if (body.length > 12000) return json({ error: "Your enquiry is too long." }, 413); input = JSON.parse(body); }
  catch { return json({ error: "We couldn’t read that enquiry. Please try again." }, 400); }
  const parsed = schema.safeParse(input);
  if (!parsed.success) return json({ error: parsed.error.issues[0]?.message || "Please check your enquiry details." }, 400);
  try {
    let allowedServices = ["web-development", "full-stack-development", "seo", "social-media-marketing"];
    if (process.env.WACKEYTECH_STAGING === "1") {
      if (parsed.data.services.some(service => !allowedServices.includes(service))) {
        return json({ error: "Please choose a service offered on this website." }, 400);
      }
      return json({ reference: `DEMO-${crypto.randomUUID().slice(0, 8).toUpperCase()}`, preview: true });
    }
    if (process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY) {
      const response = await fetch(`${process.env.NEXT_PUBLIC_SUPABASE_URL}/rest/v1/wt_published?id=eq.site&select=body`, { headers: { apikey: process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY }, cache: "no-store" });
      if (!response.ok) return json({ error: "We couldn’t check the available services. Please try again shortly." }, 503);
      const rows = await response.json() as Array<{body:{services:Array<{slug:string}>}}>;
      if (rows[0]) allowedServices = rows[0].body.services.map((service: { slug: string }) => service.slug);
    }
    if (parsed.data.services.some(service => !allowedServices.includes(service))) return json({ error: "Please choose a service offered on this website." }, 400);
    const identity = request.headers.get("x-vercel-forwarded-for")?.split(",")[0]?.trim() || request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
    const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(`wackeytech-enquiry:${identity}`));
    const clientKey = Array.from(new Uint8Array(digest)).map(b => b.toString(16).padStart(2, "0")).join("");
    const now = Date.now();
    // Read two time buckets to cover a sliding ten-minute window, regardless
    // of the storage API's result ordering. Never expose these private records.
    const bucket = Math.floor(now / 600000);
    const prefix = `enquiries/${clientKey}/${bucket}/`;
    const recent = await Promise.all([list({ prefix, limit: 1000 }), list({ prefix: `enquiries/${clientKey}/${bucket - 1}/`, limit: 1000 })]);
    if (recent.some(result => result.hasMore) || recent.flatMap(result => result.blobs).filter(blob => blob.uploadedAt.getTime() > now - 600000).length >= 5) return json({ error: "You’ve sent several enquiries recently. Please wait ten minutes before trying again." }, 429);
    const id = `WT-${crypto.randomUUID().replaceAll("-", "").slice(0, 12).toUpperCase()}`;
    const { name, email, company, services, timeline, message } = parsed.data;
    await put(`${prefix}${id}.json`, JSON.stringify({ id, name, email, company, services: [...new Set(services)], timeline, message, clientKey, createdAt: new Date(now).toISOString() }), { access: "private", contentType: "application/json", addRandomSuffix: false });
    return json({ reference: id }, 201);
  } catch { return json({ error: "We couldn’t save your enquiry right now. Please try again shortly." }, 503); }
}
