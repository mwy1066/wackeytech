import { z } from "zod";
const text = (max = 500) => z.string().trim().max(max);
const required = (max = 500) => text(max).min(1, "Please fill in all required fields.");
const date = z.union([z.literal(""), z.string().regex(/^\d{4}-\d{2}-\d{2}$/).refine(v => !Number.isNaN(Date.parse(v)) && new Date(v).toISOString().startsWith(v), "Enter a valid date.")]);
const amount = z.string().regex(/^\d{1,10}(\.\d{1,2})?$/, "Use a positive amount with up to two decimal places.");
const optionalId = z.union([z.literal(""), z.uuid()]);
export const currencies = ["PKR", "USD", "GBP", "EUR", "AED", "CAD", "AUD"] as const;
const currency = z.enum(currencies);
export const kinds = ["clients", "projects", "quotations", "invoices"] as const;
export type RecordKind = typeof kinds[number];
export const clientSchema = z.object({ name: required(150), company: text(200), email: z.union([z.literal(""), z.email().max(254)]), phone: text(60), address: text(1000), notes: text(10000), status: z.enum(["active", "inactive"]) }).strict();
export const projectSchema = z.object({ title: required(200), clientId: z.uuid("Select a client."), status: z.enum(["planned", "in_progress", "review", "on_hold", "completed", "cancelled"]), startDate: date, dueDate: date, budget: amount, currency, notes: text(10000), milestones: z.array(z.object({ id: z.uuid(), title: required(300), dueDate: date, complete: z.boolean() })).max(100) }).strict().refine(v => !v.startDate || !v.dueDate || v.dueDate >= v.startDate, "The due date must follow the start date.");
export const documentSchema = z.object({ title: required(200), clientId: z.uuid("Select a client."), projectId: optionalId, issueDate: date.refine(Boolean, "Enter an issue date."), dueDate: date, currency, status: z.enum(["draft", "sent", "accepted", "declined", "issued", "void"]), items: z.array(z.object({ description: required(1000), quantity: amount.refine(v => Number(v) > 0 && Number(v) <= 100000, "Enter a quantity greater than zero."), rate: amount })).min(1).max(100), discount: amount, taxRate: amount.refine(v => Number(v) <= 100, "Tax rate cannot exceed 100%."), notes: text(10000), terms: text(10000), payments: z.array(z.object({ id: z.uuid(), amount: amount.refine(v => Number(v) > 0), date: date.refine(Boolean), reference: text(300) })).max(500) }).strict().refine(v => !v.dueDate || v.dueDate >= v.issueDate, "The due date must follow the issue date.");
export type ClientData = z.infer<typeof clientSchema>;
export type ProjectData = z.infer<typeof projectSchema>;
export type DocumentData = z.infer<typeof documentSchema>;
export type BusinessData = ClientData | ProjectData | DocumentData;
export type BusinessRecord = { id: string; kind: RecordKind; data: BusinessData & { clientSnapshot?: ClientData }; revision: number; reference: number; archived: boolean; client_id: string | null; source_id: string | null; created_at: string; updated_at: string };
export function minorUnits(value: string): number {
  if (!/^\d{1,10}(\.\d{1,2})?$/.test(value)) throw new Error("Invalid money amount.");
  const [whole, fraction = ""] = value.split(".");
  return Number(whole) * 100 + Number(fraction.padEnd(2, "0"));
}
export function documentTotals(doc: Pick<DocumentData, "items" | "discount" | "taxRate" | "payments">) {
  const subtotal = doc.items.reduce((sum, item) => sum + lineTotal(item), 0);
  const discount = minorUnits(doc.discount);
  if (!Number.isSafeInteger(subtotal) || discount > subtotal) throw new Error("Discount cannot exceed the subtotal.");
  const tax = Number((BigInt(subtotal-discount)*BigInt(minorUnits(doc.taxRate))+BigInt(5000))/BigInt(10000));
  const total = subtotal - discount + tax;
  if(!Number.isSafeInteger(total))throw new Error("The document total is too large.");
  const paid = doc.payments.reduce((sum, item) => sum + minorUnits(item.amount), 0);
  if (paid > total) throw new Error("Recorded payments cannot exceed the invoice total.");
  return { subtotal, discount, tax, total, paid, balance: total - paid };
}
export function lineTotal(item:{quantity:string;rate:string}) {const value=Number((BigInt(minorUnits(item.rate))*BigInt(minorUnits(item.quantity))+BigInt(50))/BigInt(100));if(!Number.isSafeInteger(value))throw new Error("The line amount is too large.");return value;}
export function documentNumber(record: Pick<BusinessRecord, "kind" | "reference">) { return `${record.kind === "invoices" ? "INV" : "QT"}-${String(record.reference).padStart(5, "0")}`; }
export function money(value: number, currencyCode = "PKR") { return new Intl.NumberFormat("en-PK", { style: "currency", currency: currencyCode, maximumFractionDigits: 2 }).format(value / 100); }
export function recordLabel(record: BusinessRecord) { return "name" in record.data ? record.data.name : record.data.title; }
export function invoiceStatus(doc: DocumentData) { if (doc.status === "draft" || doc.status === "void") return doc.status; const totals = documentTotals(doc); if (!totals.balance) return "paid"; if (doc.dueDate && doc.dueDate < new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Karachi" })) return "overdue"; return totals.paid ? "part_paid" : "issued"; }
export function blankRecord(kind: RecordKind, clientId = ""): BusinessData {
  if (kind === "clients") return { name: "", company: "", email: "", phone: "", address: "", notes: "", status: "active" };
  if (kind === "projects") return { title: "", clientId, status: "planned", startDate: "", dueDate: "", budget: "0", currency: "PKR", notes: "", milestones: [] };
  return { title: kind === "invoices" ? "Project invoice" : "Project quotation", clientId, projectId: "", issueDate: new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Karachi" }), dueDate: "", currency: "PKR", status: "draft", items: [{ description: "", quantity: "1", rate: "0" }], discount: "0", taxRate: "0", notes: "", terms: "", payments: [] };
}
