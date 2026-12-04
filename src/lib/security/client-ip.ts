import { createHash } from "node:crypto";

import type { NextRequest } from "next/server";

/**
 * Client IP as seen by the reverse proxy. Used only as a rate-limit key, never
 * for authorization or logging of raw addresses.
 */
export function getClientIp(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

/** Rate-limit keys never contain the raw address. */
export function ipKey(request: NextRequest): string {
  return createHash("sha256").update(getClientIp(request)).digest("hex").slice(0, 32);
}
