import { describe, expect, it } from "vitest";

import { serializeJsonLd } from "@/lib/seo/jsonld";
import { absoluteUrl, buildMetadata } from "@/lib/seo/metadata";
import { resolvePrimaryCta } from "@/content/site";

describe("metadata", () => {
  it("builds an absolute canonical URL", () => {
    const metadata = buildMetadata({ title: "امکانات", path: "/features" });
    expect(metadata.alternates?.canonical).toBe("http://localhost:3000/features");
    expect(metadata.openGraph?.url).toBe("http://localhost:3000/features");
  });

  it("falls back to the default description", () => {
    const metadata = buildMetadata({ title: "تماس", path: "/contact", description: "  " });
    expect(typeof metadata.description).toBe("string");
    expect((metadata.description as string).length).toBeGreaterThan(40);
  });

  it("marks noindex pages correctly", () => {
    const metadata = buildMetadata({ title: "پیش‌نویس", path: "/x", noIndex: true });
    expect(metadata.robots).toMatchObject({ index: false, follow: false });
  });

  it("never double-slashes absolute URLs", () => {
    expect(absoluteUrl("/blog/post")).toBe("http://localhost:3000/blog/post");
  });
});

describe("JSON-LD serialisation", () => {
  it("escapes characters that could close the script tag", () => {
    const payload = serializeJsonLd({
      name: "</script><script>alert(1)</script>",
      ampersand: "a & b",
    });

    expect(payload).not.toContain("</script>");
    expect(payload).toContain("\\u003c/script\\u003e");
    expect(payload).toContain("\\u0026");
  });

  it("stays valid JSON", () => {
    const payload = serializeJsonLd({ a: 1, b: [true, null] });
    expect(JSON.parse(payload)).toEqual({ a: 1, b: [true, null] });
  });
});

describe("primary CTA resolution", () => {
  const base = {
    primaryLabel: "شروع گفتگو",
    secondaryLabel: "نحوه عملکرد",
    contactLabel: "تماس با ما",
  };

  it("uses the bot URL only when it is configured", () => {
    expect(
      resolvePrimaryCta({ ...base, botUrl: "https://ble.ir/example" }),
    ).toMatchObject({ href: "https://ble.ir/example", external: true });
  });

  it("falls back to the contact page instead of a dead link", () => {
    expect(resolvePrimaryCta({ ...base, botUrl: null })).toEqual({
      href: "/contact",
      label: "تماس با ما",
      external: false,
    });
  });
});
