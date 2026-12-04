import { ScanLine, ShieldCheck } from "lucide-react";

import { SectionHeading } from "@/components/ui/section-heading";
import type { SectionItem } from "@/content/pages";
import { toPersianDigits } from "@/lib/utils/format";

export function SecuritySection({
  eyebrow,
  heading,
  subheading,
  body,
  items,
  index,
}: {
  eyebrow?: string | null;
  heading: string;
  subheading?: string | null;
  body?: string | null;
  items: SectionItem[];
  index?: number;
}) {
  return (
    <section className="relative overflow-hidden border-b border-ink-800 bg-ink-950 py-16 text-paper lg:py-24">
      <div
        aria-hidden="true"
        className="guilloche-light pointer-events-none absolute inset-x-0 top-0 h-24 opacity-[0.1]"
      />
      <div className="container-page relative grid gap-12 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-5">
          <SectionHeading
            tone="dark"
            index={index}
            eyebrow={eyebrow ?? "کنترل و اعتبارسنجی"}
            title={heading}
            description={subheading}
          />

          <ul className="mt-7 flex flex-wrap gap-1.5">
            {["رقم کنترلی کد ملی", "ساختار شبا", "اثر انگشت SHA-256"].map((item) => (
              <li
                key={item}
                className="inline-flex items-center gap-1.5 border border-white/15 px-2 py-1 text-[0.625rem] font-medium text-paper/60"
              >
                <span aria-hidden="true" className="size-1 bg-brass-400" />
                {item}
              </li>
            ))}
          </ul>

          {body ? (
            <div className="mt-8 border-s-2 border-brass-400/70 bg-white/[0.035] p-4">
              <p className="text-[0.8125rem] leading-7 text-paper/55">{body}</p>
            </div>
          ) : null}

          <p className="mt-7 flex items-center gap-2 text-[0.625rem] text-paper/35">
            <ShieldCheck className="size-3.5 text-seal-300" aria-hidden="true" />
            نتیجهٔ هر کنترل در سابقهٔ پرونده ثبت می‌شود.
          </p>
        </div>

        <div className="lg:col-span-7">
          <div className="border border-white/15 bg-white/[0.02]">
            <div className="flex items-center justify-between gap-3 border-b border-white/15 bg-white/[0.04] px-4 py-2.5 sm:px-5">
              <p className="flex items-center gap-2 text-[0.6875rem] font-semibold text-paper/75">
                <ScanLine className="size-3.5 text-seal-300" aria-hidden="true" />
                ماتریس کنترل عملیاتی
              </p>
              <span className="micro-label text-paper/35">
                {toPersianDigits(String(items.length).padStart(2, "0"))} CONTROL
              </span>
            </div>

            <div className="hidden grid-cols-[2rem_1fr_4.5rem] gap-4 border-b border-white/10 px-4 py-2 text-[0.5rem] font-semibold text-paper/30 sm:grid sm:px-5">
              <span>#</span>
              <span>کنترل</span>
              <span className="text-end">اجرا</span>
            </div>

            <ul className="divide-y divide-white/10">
              {items.map((item, itemIndex) => {
                const isHuman =
                  item.title.includes("بازبینی") || item.title.includes("تأیید");

                return (
                  <li
                    key={item.title}
                    className="group grid grid-cols-[2rem_1fr] gap-x-4 gap-y-1 px-4 py-3.5 transition-colors hover:bg-white/[0.04] sm:grid-cols-[2rem_1fr_4.5rem] sm:items-center sm:px-5"
                  >
                    <span className="text-[0.5625rem] font-bold text-paper/30 tabular-nums">
                      {toPersianDigits(String(itemIndex + 1).padStart(2, "0"))}
                    </span>
                    <div className="min-w-0">
                      <h3 className="text-[0.8125rem] font-semibold text-paper/90">
                        {item.title}
                      </h3>
                      {item.description ? (
                        <p className="mt-0.5 text-[0.6875rem] leading-6 text-paper/40">
                          {item.description}
                        </p>
                      ) : null}
                    </div>
                    <span
                      className={[
                        "col-start-2 mt-1 inline-flex w-fit items-center gap-1.5 border px-1.5 py-0.5 text-[0.5rem] font-medium sm:col-start-auto sm:mt-0 sm:justify-self-end",
                        isHuman
                          ? "border-brass-300/35 text-brass-200"
                          : "border-seal-300/30 text-seal-200",
                      ].join(" ")}
                    >
                      <span
                        aria-hidden="true"
                        className={`size-1 ${isHuman ? "bg-brass-300" : "bg-seal-300"}`}
                      />
                      {isHuman ? "انسانی" : "خودکار"}
                    </span>
                  </li>
                );
              })}
            </ul>

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/15 bg-white/[0.04] px-4 py-2.5 text-[0.5rem] text-paper/30 sm:px-5">
              <span>کنترل خودکار پیش از تخصیص · بازبینی انسانی پیش از تأیید نهایی</span>
              <span className="tabular-nums">لایهٔ ۰۲ از ۰۳</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
