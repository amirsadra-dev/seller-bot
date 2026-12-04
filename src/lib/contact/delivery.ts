export type ContactPayload = {
  name: string;
  phone: string;
  subject: string;
  message: string;
  submittedAt: string;
};

export type DeliveryResult =
  | { status: "delivered" }
  | { status: "not_configured" }
  | { status: "failed" };

const TIMEOUT_MS = 8_000;

/**
 * Delivery adapter for contact requests.
 *
 * The website has no database, so a submission is only ever considered accepted
 * when a delivery destination actually accepted it. The webhook URL is read from
 * a server-only environment variable and is never sent to the browser.
 *
 * If no destination is configured the caller must tell the visitor the service
 * is unavailable — never pretend the message was received.
 */
export async function deliverContact(
  payload: ContactPayload,
): Promise<DeliveryResult> {
  const url = process.env.CONTACT_WEBHOOK_URL?.trim();

  if (!url) return { status: "not_configured" };

  let target: URL;
  try {
    target = new URL(url);
  } catch {
    console.error("CONTACT_WEBHOOK_URL is not a valid URL; contact delivery disabled.");
    return { status: "failed" };
  }

  if (target.protocol !== "https:" && target.protocol !== "http:") {
    console.error("CONTACT_WEBHOOK_URL must use http(s); contact delivery disabled.");
    return { status: "failed" };
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), TIMEOUT_MS);

  try {
    const response = await fetch(target, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "user-agent": "SellerBotWebsite/1.0",
        ...(process.env.CONTACT_WEBHOOK_SECRET
          ? { "x-webhook-secret": process.env.CONTACT_WEBHOOK_SECRET }
          : {}),
      },
      body: JSON.stringify({ source: "seller-bot-website", ...payload }),
      signal: controller.signal,
      cache: "no-store",
      redirect: "error",
    });

    if (!response.ok) {
      console.error(`Contact webhook rejected the request with status ${response.status}.`);
      return { status: "failed" };
    }

    return { status: "delivered" };
  } catch (error) {
    console.error("Contact webhook delivery failed", error);
    return { status: "failed" };
  } finally {
    clearTimeout(timeout);
  }
}
