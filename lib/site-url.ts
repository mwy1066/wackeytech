const configuredUrl = process.env.SITE_URL;
const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;

export const siteUrl = (configuredUrl || (vercelHost ? `https://${vercelHost}` : "http://localhost:3000")).replace(/\/$/, "");
