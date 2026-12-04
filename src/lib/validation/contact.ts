import { z } from "zod";

import { toLatinDigits } from "@/lib/utils/format";

export const CONTACT_SUBJECTS = [
  "آشنایی با سامانه",
  "همکاری و هم‌افزایی",
  "پشتیبانی",
  "سایر",
] as const;

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "نام را کامل‌تر وارد کنید.")
    .max(80, "نام نمی‌تواند بیش از ۸۰ نویسه باشد."),
  phone: z
    .string()
    .trim()
    .transform(toLatinDigits)
    .refine((value) => /^09\d{9}$/.test(value), {
      message: "شمارهٔ موبایل باید با ۰۹ شروع شود و ۱۱ رقم باشد.",
    }),
  subject: z.enum(CONTACT_SUBJECTS, {
    message: "موضوع درخواست را انتخاب کنید.",
  }),
  message: z
    .string()
    .trim()
    .min(10, "توضیحات را کمی کامل‌تر بنویسید (حداقل ۱۰ نویسه).")
    .max(2000, "توضیحات نمی‌تواند بیش از ۲۰۰۰ نویسه باشد."),
  consent: z.boolean().refine((value) => value, {
    message: "برای ارسال درخواست، پذیرش سیاست حریم خصوصی لازم است.",
  }),
  // Honeypot: real visitors never fill this hidden field. It is accepted by
  // validation and silently discarded by the route so bots get no feedback.
  website: z.string().max(200).optional(),
});

export type ContactInput = z.infer<typeof contactSchema>;
