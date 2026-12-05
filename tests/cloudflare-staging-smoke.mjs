import assert from "node:assert/strict";
const host = new URL(process.env.WACKEYTECH_STAGING_ORIGIN || "http://127.0.0.1:4809").origin;
for (const [route, marker] of Object.entries({
  "/": "id=\"selected-work\"",
  "/services": "WackeyTech staging preview",
  "/work": "Salman Traders",
  "/work/salman-traders": "Salman Traders",
  "/contact": "What can we help with?",
})) {
  const res = await fetch(host + route);
  const body = await res.text();
  assert.equal(res.status, 200, route);
  assert.ok(body.includes(marker), route + " is missing " + marker);
  assert.ok(res.headers.get("x-robots-tag")?.includes("noindex"), route + " is not marked noindex");
  console.log("200/noindex", route);
}
for (const route of ["/admin", "/admin/login", "/api/admin/leads", "/auth/callback"]) {
  const res = await fetch(host + route, { redirect: "manual" });
  assert.equal(res.status, 404, route);
  console.log("Disabled", route);
}
const valid = { name: "Worker smoke test", email: "staging-test@example.com", company: "Demo only", services: ["web-development"], timeline: "Exploring options", message: "A fake project fixture for staging verification.", website: "" };
async function enquiry(origin, body) {
  return fetch(host + "/api/enquiries", { method: "POST", headers: { "content-type": "application/json", origin }, body: JSON.stringify(body) });
}
const good = await enquiry(host, valid);
const receipt = await good.json();
assert.equal(good.status, 200);
assert.equal(receipt.preview, true);
assert.match(receipt.reference, /^DEMO-/);
assert.equal((await enquiry(host, { ...valid, services: ["not-a-service"] })).status, 400);
assert.equal((await enquiry("https://example.com", valid)).status, 403);
console.log("Demo success, invalid service and origin checks passed.");
for (const part of ["home", "catalogue", "product", "documents"]) {
  const res = await fetch(host + "/salman-traders-" + part + ".jpg");
  assert.equal(res.status, 200, part);
  assert.ok((await res.arrayBuffer()).byteLength > 10000, part);
  console.log("Image served", part);
}
assert.match(await (await fetch(host + "/robots.txt")).text(), /Disallow: \//);
