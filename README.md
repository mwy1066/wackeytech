# WackeyTech

The WackeyTech agency website, prepared for Vercel using Next.js 16, React 19,
TypeScript and private Vercel Blob storage for project enquiries.

## Local development

Use Node.js 24 LTS. Install dependencies with `npm ci`, then run `npm run dev`.
Run `npm run build` to verify a production build.
Run `npm test` to check enquiry validation and same-origin protection.

On this Windows computer, double-click `Start-WackeyTech.cmd` to start the
local website at http://127.0.0.1:3000 using the separate Node 24.22.3 runtime
installed under `%LOCALAPPDATA%\WackeyTech\node`. Keep that window open while
working. It does not change the system-wide Node version. On another computer,
install Node 24 and use the npm commands above; `.nvmrc` and `.node-version`
record the tested version for compatible version managers.

The scoped Zod override in `package.json` patches the version used by
`@vercel/cli-config` without downgrading `@vercel/blob`. Review the override
when the Blob dependency chain updates to a patched Zod version itself.

## Hosting

The Vercel project is `wackeytech` in the `mwy1066-9954` team. The framework is
Next.js, the install command is `npm ci`, and the build command is `npm run build`.
No output directory override is needed. Vercel supplies the website hostname
for metadata and the sitemap. After connecting a custom domain, set `SITE_URL`
to its HTTPS URL and redeploy.

The connected private Blob store is `wackeytech-enquiries`. Storage access is
server-only using credentials supplied by the Vercel project connection. The enquiry endpoint validates input, checks
the request origin, includes a spam honeypot and applies a basic rate limit
of five submissions per connection in ten minutes. This is a best-effort
rate limit; simultaneous requests can exceed it. Enquiries are JSON records
in the private store, visible through the hosting dashboard, never a public API.
Email notifications are not configured.
The public contact email is `mwy1066@gmail.com` and WhatsApp is
`+92 349 7726506`; both are maintained in `lib/contact.ts`.

Local enquiry testing needs the server-only storage connection in the ignored
`.env.local` file. This computer has the existing project's development
connection configured, so `Start-WackeyTech.cmd` or `npm run dev` can use it.
Never copy `.env.local` into a ZIP, source control, or a public directory.
On another computer, link the existing `wackeytech` project with the Vercel CLI
and pull its development environment using `vercel env pull .env.local`.
Use `vercel dev` if the connection uses short-lived Vercel OIDC credentials.
Without valid storage credentials, the form reports a storage error instead
of claiming a submission was saved.

The earlier ChatGPT-hosted version remains a separate deployment. Existing
records in that version are not migrated automatically.

## Editing

- `app/data.ts`: service text, FAQs and process copy.
- `app/page.tsx`: homepage sections.
- `app/components/`: shared interface, forms and interactions.
- `app/globals.css` and `app/finish.css`: styling.
- `app/brand.css`: responsive sizing and placement of the approved logo.
- `public/brand/`: approved logo artwork, browser PNG icon, and phone icon.
- `app/components/chrome.tsx`: shared header and footer logo references.
- `app/layout.tsx`: favicon and social-sharing image metadata.
- `app/api/enquiries/route.ts`: server-side enquiry validation and persistence.
- `public/`: optimized illustrations, logo icon and social sharing image.

The Salman Traders project display is an illustrative interface study, not
a screenshot or a claim of measured business results.
