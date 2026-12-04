import { ArrowLeft, ShieldCheck } from "lucide-react";

import { OperationsConsole } from "@/components/sections/operations-console";
import { ButtonLink } from "@/components/ui/button";
import type { SectionItem } from "@/content/pages";
import { toPersianDigits } from "@/lib/utils/format";

export function Hero({
  heading,
  subheading,
  eyebrow,
  items,
}: {
  heading: string;
  subheading: string | null;
  eyebrow?: string | null;
  items: SectionItem[];
}) {
  const [lead, ...rest] = heading.split(" امتیاز ");
  const secondLine = rest.length > 0 ? `امتیاز ${rest.join(" امتیاز ")}` : null;

  return (
    <section className="relative overflow-hidden border-b border-line bg-paper">
      <div
        aria-hidden="true"
        className="paper-grain pointer-events-none absolute inset-0 opacity-[0.4]"
      />
      <div
        aria-hidden="true"
        className="guilloche pointer-events-none absolute -top-8 -start-28 h-48 w-[36rem] opacity-[0.08]"
      />

      <div className="container-page relative pb-12 pt-9 sm:pt-12 lg:pb-16 lg:pt-14">
        {/* Register head */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line-strong pb-3">
          <div className="flex items-center gap-3">
            <span className="docket-no">{toPersianDigits("01")}</span>
            <p className="text-[0.75rem] font-semibold text-seal-700">
              {eyebrow ?? "معرفی سامانه"}
            </p>
          </div>
          <p className="micro-label hidden text-ink-400 sm:block" dir="ltr">
            SELLERBOT / OPERATIONS DESK
          </p>
        </div>

        <div className="mt-9 grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          <div className="lg:col-span-7">
            <h1 className="max-w-[24ch] text-display font-extrabold text-ink-950">
              {secondLine ? (
                <>
                  {lead}{" "}
                  <span className="text-ink-800">{secondLine}</span>
                </>
              ) : (
                heading
              )}
            </h1>

            {subheading ? (
              <p className="mt-6 max-w-xl text-lead text-ink-500">{subheading}</p>
            ) : null}

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <ButtonLink href="/about" size="lg" variant="primary" className="group">
                آشنایی با سامانه
                <ArrowLeft
                  className="size-4 transition-transform duration-200 group-hover/button:-translate-x-0.5"
                  aria-hidden="true"
                />
              </ButtonLink>
              <ButtonLink href="/how-it-works" size="lg" variant="outline">
                مشاهده نحوه عملکرد
              </ButtonLink>
            </div>

            <ul className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-line pt-4 text-[0.6875rem] text-ink-500">
              {[
                "اعتبارسنجی شبا و کد ملی",
                "کنترل رسیدهای تکراری",
                "سابقهٔ کامل تغییرات",
              ].map((item) => (
                <li key={item} className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="size-3.5 text-seal-600" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5">
            <div className="border-t border-line-strong pt-4 lg:border-s lg:border-t-0 lg:ps-7 lg:pt-1">
              <div className="flex items-center justify-between gap-3">
                <p className="flex items-center gap-2 text-[0.6875rem] font-semibold text-ink-700">
                  <span aria-hidden="true" className="size-1.5 bg-brass-500" />
                  در نسخهٔ فعلی سامانه
                </p>
                <span className="micro-label text-ink-300">
                  {toPersianDigits(String(items.length).padStart(2, "0"))}
                </span>
              </div>

              {items.length > 0 ? (
                <ul className="mt-2">
                  {items.map((item, index) => (
                    <li
                      key={item.title}
                      className="flex items-baseline gap-3 border-b border-line-faint py-2.5 text-[0.8125rem] font-medium text-ink-700 last:border-b-0"
                    >
                      <span
                        aria-hidden="true"
                        className="w-4 shrink-0 text-[0.5625rem] font-bold text-ink-300 tabular-nums"
                      >
                        {toPersianDigits(String(index + 1).padStart(2, "0"))}
                      </span>
                      {item.title}
                    </li>
                  ))}
                </ul>
              ) : null}

              <p className="mt-5 border-s-2 border-brass-400/70 ps-3 text-[0.6875rem] leading-6 text-ink-400">
                گردش کار مشخص، کنترل ظرفیت پیش از تخصیص و تأیید نهایی توسط مدیر.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-10 lg:mt-12">
          <OperationsConsole />
        </div>
      </div>
    </section>
  );
}
