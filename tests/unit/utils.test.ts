import { describe, expect, it } from "vitest";

import {
  estimateReadingMinutes,
  formatPersianDate,
  toIsoDate,
  toLatinDigits,
  toPersianDigits,
} from "@/lib/utils/format";
import { isValidSlug, slugify } from "@/lib/utils/slug";

describe("digit normalisation", () => {
  it("converts Latin digits to Persian", () => {
    expect(toPersianDigits("2026")).toBe("۲۰۲۶");
    expect(toPersianDigits(42)).toBe("۴۲");
  });

  it("converts Persian and Arabic-Indic digits back to Latin", () => {
    expect(toLatinDigits("۰۹۱۲۳۴۵۶۷۸۹")).toBe("09123456789");
    expect(toLatinDigits("٠٩١٢")).toBe("0912");
  });

  it("leaves other characters untouched", () => {
    expect(toLatinDigits("شبا ۱۲۳")).toBe("شبا 123");
  });
});

describe("Persian date formatting", () => {
  it("renders a Jalali date for a valid ISO string", () => {
    const formatted = formatPersianDate("2026-12-01T10:00:00.000Z");
    expect(formatted).toMatch(/[۰-۹]/);
    expect(formatted).toContain("۱۴۰۵");
  });

  it("returns an empty string for invalid input", () => {
    expect(formatPersianDate("not-a-date")).toBe("");
    expect(toIsoDate("not-a-date")).toBe("");
  });

  it("produces a machine-readable ISO timestamp", () => {
    expect(toIsoDate("2026-12-01T10:00:00.000Z")).toBe("2026-12-01T10:00:00.000Z");
  });
});

describe("reading time", () => {
  it("never returns less than one minute", () => {
    expect(estimateReadingMinutes("کوتاه")).toBe(1);
  });

  it("rounds based on roughly 200 words per minute", () => {
    const words = Array.from({ length: 400 }, () => "واژه").join(" ");
    expect(estimateReadingMinutes(words)).toBe(2);
  });
});

describe("slugs", () => {
  it("builds lowercase latin slugs", () => {
    expect(slugify("  Banking Capacity Transfer  ")).toBe("banking-capacity-transfer");
  });

  it("rejects Persian and uppercase characters", () => {
    expect(isValidSlug("انتقال-امتیاز")).toBe(false);
    expect(isValidSlug("Uppercase")).toBe(false);
    expect(isValidSlug("valid-slug-2")).toBe(true);
  });
});
