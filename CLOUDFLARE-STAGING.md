# Cloudflare staging for WackeyTech
This branch targets only the `wackeytech-staging` Worker, not the production domain. It renders the homepage polish and public pages with repository-default content. Staging is marked noindex. Admin and authentication routes are disabled, and the public enquiry form returns a demo reference without saving or sending any data. Do not configure production database or Blob credentials on this Worker.

## Verify before deploy
```sh
npm ci
npm test
WACKEYTECH_STAGING=1 npm run build:vinext
WACKEYTECH_STAGING=1 npm run start:vinext -- --host 127.0.0.1 --port 4809
# In a second shell:
node tests/cloudflare-staging-smoke.mjs
```

Use the owning Cloudflare account to authorize the CLI, run `npm run deploy:vinext -- --dry-run`, then `npm run deploy:vinext`. The staging URL is `https://wackeytech-staging.mwy1066.workers.dev`. Re-run the smoke test there by setting `WACKEYTECH_STAGING_ORIGIN` once the deployment is available.

## Separate production work
Keep the current Vercel deployment in place until the Cloudflare version has production-grade enquiry storage and historical enquiry checks, verified Supabase content and owner-only authentication, and a rollback plan. Replacing Vercel Blob with private R2 would require preserving existing records and adapting both submission and admin reads. That migration, DNS, and custom domains are outside this staging branch.
