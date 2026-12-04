/**
 * Shared Vitest setup. The application is fully static and has no database, so
 * only the public site URL needs to be deterministic for SEO assertions.
 */
process.env.SITE_URL = process.env.SITE_URL ?? "http://localhost:3000";
