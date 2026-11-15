import assert from "node:assert/strict";
import test from "node:test";
import { POST } from "../app/api/enquiries/route.ts";

const validEnquiry = {
  name: "Local verification",
  email: "test@example.invalid",
  services: ["web-development"],
  timeline: "Exploring options",
  message: "A clearly labelled local verification enquiry.",
};

const cases = [
  { name: "rejects non-JSON content", headers: { "content-type": "text/plain" }, expected: 415 },
  { name: "rejects malformed JSON", body: "{", expected: 400 },
  { name: "rejects a different website's origin", headers: { origin: "https://other.example" }, expected: 403 },
  { name: "rejects an oversized body", body: "x".repeat(12001), expected: 413 },
  { name: "requires a name", input: { ...validEnquiry, name: "" }, expected: 400 },
  { name: "requires a valid email", input: { ...validEnquiry, email: "invalid" }, expected: 400 },
  { name: "requires a selected service", input: { ...validEnquiry, services: [] }, expected: 400 },
  { name: "rejects an unknown service", input: { ...validEnquiry, services: ["unknown"] }, expected: 400 },
  { name: "requires a useful project description", input: { ...validEnquiry, message: "short" }, expected: 400 },
  { name: "rejects a filled spam honeypot", input: { ...validEnquiry, website: "spam.example" }, expected: 400 },
  {
    name: "accepts the visible local host when Next.js normalizes the request URL",
    url: "http://localhost:3000/api/enquiries",
    headers: { host: "127.0.0.1:3000", origin: "http://127.0.0.1:3000" },
    input: {},
    expected: 400,
  },
  {
    name: "does not trust a forwarded host over the actual destination",
    headers: { host: "127.0.0.1:3000", "x-forwarded-host": "other.example", origin: "http://other.example" },
    expected: 403,
  },
  {
    name: "accepts the HTTPS production host before validating the body",
    url: "https://internal.example/api/enquiries",
    headers: { host: "wackeytech.vercel.app", origin: "https://wackeytech.vercel.app" },
    input: {},
    expected: 400,
  },
];

for (const item of cases) {
  test(item.name, async () => {
    const response = await POST(new Request(item.url ?? "http://127.0.0.1:3000/api/enquiries", {
      method: "POST",
      headers: { "content-type": "application/json", ...item.headers },
      body: item.body ?? JSON.stringify(item.input ?? validEnquiry),
    }));
    assert.equal(response.status, item.expected);
    assert.equal(response.headers.get("cache-control"), "no-store");
    assert.equal(response.headers.get("x-content-type-options"), "nosniff");
    assert.equal(typeof (await response.json()).error, "string");
  });
}
