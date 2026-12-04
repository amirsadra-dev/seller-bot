import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";

import { deliverContact } from "@/lib/contact/delivery";
import { consumeRateLimit, retryMessage } from "@/lib/security/rate-limit";
import { ipKey } from "@/lib/security/client-ip";
import { contactSchema } from "@/lib/validation/contact";

export const dynamic = "force-dynamic";

const RATE_LIMIT = { limit: 5, windowSeconds: 60 * 60 } as const;

const VALIDATION_MESSAGE = "لطفاً موارد مشخص‌شده را اصلاح کنید.";
const UNAVAILABLE_MESSAGE =
  "سرویس دریافت پیام در این لحظه فعال نیست و درخواست شما ارسال نشد. لطفاً کمی بعد دوباره تلاش کنید.";
const FAILURE_MESSAGE =
  "ارسال درخواست انجام نشد. لطفاً چند دقیقهٔ دیگر دوباره تلاش کنید.";
const SUCCESS_MESSAGE =
  "درخواست شما ارسال شد. تیم ما در نخستین فرصت آن را بررسی می‌کند. تا آن زمان نیازی به ارسال دوباره نیست.";

function json(
  body: {
    ok: boolean;
    message: string;
    fieldErrors?: Record<string, string[] | undefined>;
  },
  status: number,
) {
  return NextResponse.json(body, {
    status,
    headers: { "Cache-Control": "no-store" },
  });
}

/** Rejects cross-site posts even though the endpoint is same-origin only. */
function isSameOrigin(request: NextRequest): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return true; // non-browser clients and same-origin form posts

  const host = request.headers.get("host");
  if (!host) return false;

  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

export async function POST(request: NextRequest) {
  if (!isSameOrigin(request)) {
    return json({ ok: false, message: "درخواست از مبدأ نامعتبر رد شد." }, 403);
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return json({ ok: false, message: VALIDATION_MESSAGE }, 400);
  }

  const parsed = contactSchema.safeParse(payload);

  if (!parsed.success) {
    return json(
      {
        ok: false,
        message: VALIDATION_MESSAGE,
        fieldErrors: z.flattenError(parsed.error).fieldErrors,
      },
      422,
    );
  }

  // Honeypot: a filled hidden field means an automated submission. Nothing is
  // delivered, and the response does not reveal the trap.
  if (parsed.data.website) {
    return json({ ok: true, message: SUCCESS_MESSAGE }, 200);
  }

  const limit = consumeRateLimit({
    key: `contact:${ipKey(request)}`,
    ...RATE_LIMIT,
  });

  if (!limit.allowed) {
    return json({ ok: false, message: retryMessage(limit.retryAfterSeconds) }, 429);
  }

  const delivery = await deliverContact({
    name: parsed.data.name,
    phone: parsed.data.phone,
    subject: parsed.data.subject,
    message: parsed.data.message,
    submittedAt: new Date().toISOString(),
  });

  if (delivery.status === "not_configured") {
    return json({ ok: false, message: UNAVAILABLE_MESSAGE }, 503);
  }

  if (delivery.status === "failed") {
    return json({ ok: false, message: FAILURE_MESSAGE }, 502);
  }

  return json({ ok: true, message: SUCCESS_MESSAGE }, 200);
}

export function GET() {
  return NextResponse.json(
    { ok: false, message: "Method not allowed" },
    { status: 405, headers: { Allow: "POST", "Cache-Control": "no-store" } },
  );
}
