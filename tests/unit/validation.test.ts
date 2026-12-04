import { describe, expect, it } from "vitest";

import { CONTACT_SUBJECTS, contactSchema } from "@/lib/validation/contact";

const validInput = {
  name: "سارا احمدی",
  phone: "09123456789",
  subject: CONTACT_SUBJECTS[0],
  message: "برای آشنایی با سامانه درخواست جلسه دارم.",
  consent: true,
  website: "",
};

describe("contact validation", () => {
  it("accepts a complete submission", () => {
    const result = contactSchema.safeParse(validInput);
    expect(result.success).toBe(true);
  });

  it("normalises Persian digits in the phone number", () => {
    const result = contactSchema.safeParse({ ...validInput, phone: "۰۹۱۲۳۴۵۶۷۸۹" });
    expect(result.success).toBe(true);
    if (result.success) expect(result.data.phone).toBe("09123456789");
  });

  it("rejects landline-style or short numbers", () => {
    for (const phone of ["02188776655", "0912345", "091234567890"]) {
      expect(contactSchema.safeParse({ ...validInput, phone }).success).toBe(false);
    }
  });

  it("rejects too-short messages and names", () => {
    expect(contactSchema.safeParse({ ...validInput, message: "سلام" }).success).toBe(false);
    expect(contactSchema.safeParse({ ...validInput, name: "س" }).success).toBe(false);
  });

  it("requires consent and a known subject", () => {
    expect(contactSchema.safeParse({ ...validInput, consent: false }).success).toBe(false);
    expect(contactSchema.safeParse({ ...validInput, subject: "نامشخص" }).success).toBe(false);
  });
});
