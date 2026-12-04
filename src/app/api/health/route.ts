import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";
export const revalidate = 0;

/**
 * Liveness endpoint used by Docker and the reverse proxy. The site has no
 * database, so a served response means the application is ready. No configuration
 * or version details are exposed.
 */
export function GET() {
  return NextResponse.json(
    {
      status: "ok",
      uptimeSeconds: Math.round(process.uptime()),
    },
    { headers: { "Cache-Control": "no-store" } },
  );
}
