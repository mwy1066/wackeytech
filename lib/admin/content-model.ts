import { z } from "zod";
import { services, process, faqs } from "../../app/data";
import textDefaults from "./text-defaults.json";
import imageDefaults from "./image-defaults.json";
const short = z.string().trim().max(500);
const long = z.string().trim().max(15000);
const imagePath = z.string().max(1000).refine(v => /^\/(?!\/)[\w\-./?=&%]+$/.test(v) || /^https:\/\/mutvqalgihjktsrfgwuh\.supabase\.co\/storage\/v1\/object\/public\/wt-media\/[\w\-./]+$/.test(v), "Choose an uploaded image or an existing website image.");
const slug = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/).max(80);
const serviceSchema = z.object({ slug, number: short, icon: z.enum(["arrow","diagonal","web","stack","search","signal","check","plus","close","menu","globe","code","spark"]), name: short.min(1), short, description: long, tags: z.array(short).max(12), headline: short, lead: long, includes: z.array(z.tuple([short,long])).max(20), deliverable: long, fit: long });
const portfolioSchema = z.object({ slug, title: short.min(1), category: short, summary: long, image: z.union([z.literal(""),imagePath]), imageAlt: short, tags: z.array(short).max(12), published: z.boolean(), sections: z.array(z.object({ heading: short, text: long })).max(30) });
export const contentSchema = z.object({
 settings: z.object({ name: short.min(1), email: z.email().max(254), whatsapp: z.string().regex(/^\+[1-9]\d{7,14}$/), address: z.string().max(1500), currency: z.enum(["PKR","USD","GBP","EUR","AED","CAD","AUD"]), headerLogo: imagePath, footerLogo: imagePath, favicon: imagePath, socialImage: imagePath, invoiceLogo: imagePath }),
 text: z.record(z.string().max(160), z.string().max(15000)),
 images: z.record(z.string().max(160), z.object({ src: imagePath, alt: short })),
 services: z.array(serviceSchema).min(1).max(30).refine(v => new Set(v.map(s=>s.slug)).size===v.length,"Each service must have a unique page address."),
 process: z.array(z.object({title:short,text:long})).max(15),
 faqs: z.array(z.tuple([short,long])).max(50),
 portfolio: z.array(portfolioSchema).max(100).refine(v => new Set(v.map(s=>s.slug)).size===v.length,"Each portfolio project must have a unique page address."),
 seo: z.record(z.string().max(160),z.object({title:short,description:z.string().max(500)})),
}).strict();
export type SiteContent = z.infer<typeof contentSchema>;
export const defaultContent: SiteContent = {
 settings: { name:"WackeyTech",email:"mwy1066@gmail.com",whatsapp:"+923497726506",address:"",currency:"PKR",headerLogo:"/brand/wackeytech-wordmark-white.svg",footerLogo:"/brand/wackeytech-logo-white.svg",favicon:"/favicon.svg?v=4",socialImage:"/og.png?v=4",invoiceLogo:"/brand/wackeytech-wordmark.svg" },
 text:textDefaults, images:imageDefaults, services:JSON.parse(JSON.stringify(services)),process:JSON.parse(JSON.stringify(process)),faqs:JSON.parse(JSON.stringify(faqs)),
 portfolio:[{slug:"salman-traders",title:"A complex catalogue. A clearer experience.",category:"Solar & equipment",summary:"A product-led website for Salman Traders, connecting solar equipment, brand discovery, and content management in one place.",image:"",imageAlt:"Illustrative Salman Traders catalogue interface study",tags:["Web development","Product catalogue","Admin dashboard"],published:true,sections:[{heading:"A clearer way to explore products",text:"A website and product catalogue project for Salman Traders, connecting product discovery, brand navigation, and content management."},{heading:"An illustrative interface study",text:"The project visual is an illustrative interface study. It is not a screenshot or a claim of measured business results."}]}],
 seo:{"/":{title:"WackeyTech — Big ideas. Exceptionally built.",description:"Web development, full-stack applications, SEO and social media marketing. WackeyTech helps businesses build a clearer, more useful digital presence."},"/about":{title:"About",description:"WackeyTech is an independent digital studio with an engineering mindset and a practical approach to websites, applications and digital growth."},"/contact":{title:"Let’s Talk",description:"Tell WackeyTech about your website, application, SEO or social media project. Start with a simple project enquiry."},"/services":{title:"Services",description:"Explore WackeyTech’s web development, full-stack development, SEO and social media marketing services."},"/work":{title:"Our Work",description:"Explore WackeyTech’s website and application projects."},"/privacy":{title:"Privacy notice",description:"How WackeyTech handles your information."}},
};
