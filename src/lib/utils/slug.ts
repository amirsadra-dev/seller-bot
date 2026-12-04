export const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

/**
 * URL slugs are intentionally lowercase Latin so Persian content keeps clean,
 * shareable and canonical URLs. Persian titles therefore need an explicit slug.
 */
export function slugify(input: string): string {
  return input
    .toLowerCase()
    .replace(/['"”“’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

export function isValidSlug(value: string): boolean {
  return SLUG_PATTERN.test(value) && value.length <= 80;
}
