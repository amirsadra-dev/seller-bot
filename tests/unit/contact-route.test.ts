import { NextRequest } from "next/server";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { POST } from "@/app/api/contact/route";

let ipSuffix = 0;

const validPayload = {
  name: "سارا احمدی",
  phone: "09121112233",
  subject: "آشنایی با سامانه",
  message: "سلام، برای آشنایی با سامانه درخواست ارتباط دارم.",
  consent: true,
  website: "",
};

function request(
  payload: unknown,
  options?: { ip?: string; origin?: string; raw?: string },
) {
  const headers: Record<string, string> = {
    "content-type": "application/json",
    "x-forwarded-for": options?.ip ?? `203.0.113.${++ipSuffix}`,
  };
  if (options?.origin) headers.origin = options.origin;

  return new NextRequest("http://localhost:3000/api/contact", {
    method: "POST",
    headers,
    body: options?.raw ?? JSON.stringify(payload),
  });
}

describe("POST /api/contact", () => {
  beforeEach(() => {
    vi.stubEnv("CONTACT_WEBHOOK_URL", "");
    vi.stubEnv("CONTACT_WEBHOOK_SECRET", "");
  });

  afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
  });

  it("returns Persian field errors for invalid input", async () => {
    const response = await POST(request({ ...validPayload, phone: "12345" }));
    const body = await response.json();

    expect(response.status).toBe(422);
    expect(body.ok).toBe(false);
    expect(body.fieldErrors.phone[0]).toContain("موبایل");
  });

  it("rejects malformed JSON", async () => {
    const response = await POST(request(null, { raw: "not-json" }));
    expect(response.status).toBe(400);
  });

  it("does not claim success when no delivery destination is configured", async () => {
    const response = await POST(request(validPayload));
    const body = await response.json();

    expect(response.status).toBe(503);
    expect(body.ok).toBe(false);
    expect(body.message).toContain("ارسال نشد");
  });

  it("delivers the request to the configured webhook", async () => {
    vi.stubEnv("CONTACT_WEBHOOK_URL", "https://hooks.example.com/contact");
    const fetchMock = vi.fn().mockResolvedValue(new Response("", { status: 200 }));
    vi.stubGlobal("fetch", fetchMock);

    const response = await POST(request(validPayload));
    const body = await response.json();

    expect(response.status).toBe(200);
    expect(body.ok).toBe(true);
    expect(fetchMock).toHaveBeenCalledTimes(1);

    const [url, init] = fetchMock.mock.calls[0] as [string, RequestInit];
    expect(String(url)).toBe("https://hooks.example.com/contact");
    const sent = JSON.parse(String(init.body));
    expect(sent.name).toBe(validPayload.name);
    expect(sent.phone).toBe(validPayload.phone);
    expect(sent.source).toBe("seller-bot-website");
    expect(init.method).toBe("POST");
  });

  it("reports a failure when the webhook rejects the request", async () => {
    vi.stubEnv("CONTACT_WEBHOOK_URL", "https://hooks.example.com/contact");
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response("", { status: 500 })));

    const response = await POST(request(validPayload));
    const body = await response.json();

    expect(response.status).toBe(502);
    expect(body.ok).toBe(false);
  });

  it("reports a failure when the webhook is unreachable", async () => {
    vi.stubEnv("CONTACT_WEBHOOK_URL", "https://hooks.example.com/contact");
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("network down")));

    const response = await POST(request(validPayload));
    expect(response.status).toBe(502);
  });

  it("silently drops honeypot submissions without calling the webhook", async () => {
    vi.stubEnv("CONTACT_WEBHOOK_URL", "https://hooks.example.com/contact");
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);

    const response = await POST(request({ ...validPayload, website: "spam" }));

    expect(response.status).toBe(200);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("rejects cross-origin requests", async () => {
    const response = await POST(
      request(validPayload, { origin: "https://evil.example" }),
    );
    expect(response.status).toBe(403);
  });

  it("rate limits repeated submissions from the same address", async () => {
    const ip = "198.18.0.77";
    let last: Response | null = null;

    for (let index = 0; index < 6; index += 1) {
      last = await POST(request(validPayload, { ip }));
    }

    expect(last?.status).toBe(429);
    expect((await last?.json())?.message).toContain("بیش از حد مجاز");
  });
});
