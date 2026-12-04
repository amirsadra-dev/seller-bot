import { ArrowLeft, MessagesSquare, Stamp } from "lucide-react";

import { ButtonLink } from "@/components/ui/button";

export function CtaBand({
  heading,
  subheading,
  cta,
}: {
  heading: string;
  subheading?: string | null;
  cta: { href: string; label: string; external: boolean };
}) {
  return (
    <section className="bg-paper py-14 lg:py-20">
      <div className="container-page">
        <div className="relative overflow-hidden bg-ink-950 text-paper">
          <div
            aria-hidden="true"
            className="guilloche-light pointer-events-none absolute inset-x-0 top-0 h-20 opacity-[0.12]"
          />
          <div aria-hidden="true" className="h-1 w-full bg-brass-500" />

          <div className="relative grid gap-10 p-6 sm:p-10 lg:grid-cols-12 lg:gap-14 lg:p-12">
            <div className="lg:col-span-7">
              <p className="flex items-center gap-2.5 text-[0.6875rem] font-semibold text-brass-300">
                <span aria-hidden="true" className="size-1.5 bg-brass-400" />
                قدم بعدی
              </p>

              <h2 className="mt-5 max-w-2xl text-title font-extrabold text-balance text-paper">
                {heading}
              </h2>

              {subheading ? (
                <p className="mt-4 max-w-xl text-[0.9375rem] leading-8 text-paper/55">
                  {subheading}
                </p>
              ) : null}

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <ButtonLink
                  href={cta.href}
                  external={cta.external}
                  size="lg"
                  variant="paper"
                  className="group w-full sm:w-auto"
                >
                  {cta.label}
                  <ArrowLeft
                    className="size-4 transition-transform duration-200 group-hover/button:-translate-x-0.5"
                    aria-hidden="true"
                  />
                </ButtonLink>
                <ButtonLink
                  href="/contact"
                  size="lg"
                  variant="onNavy"
                  className="w-full sm:w-auto"
                >
                  ارسال درخواست
                </ButtonLink>
              </div>
            </div>

            <div className="flex flex-col justify-between gap-6 border-t border-white/12 pt-6 lg:col-span-5 lg:border-s lg:border-t-0 lg:ps-10 lg:pt-1">
              <div className="space-y-4">
                {[
                  {
                    label: "فرم درخواست",
                    value: "ثبت اطلاعات و ارسال برای بررسی",
                  },
                  {
                    label: "کانال رسمی",
                    value: "پیگیری از طریق گفتگوی مستقیم در بله",
                  },
                  {
                    label: "پاسخ‌گویی",
                    value: "پس از بررسی درخواست انجام می‌شود",
                  },
                ].map((row) => (
                  <div
                    key={row.label}
                    className="grid grid-cols-[5.5rem_1fr] gap-3 border-b border-white/10 pb-3 last:border-b-0 last:pb-0"
                  >
                    <p className="text-[0.625rem] text-paper/35">{row.label}</p>
                    <p className="text-[0.75rem] leading-6 text-paper/65">{row.value}</p>
                  </div>
                ))}
              </div>

              <div className="flex items-end justify-between gap-4">
                <div className="flex items-center gap-2 text-[0.625rem] text-paper/40">
                  <MessagesSquare className="size-3.5 text-seal-300" aria-hidden="true" />
                  Seller Bot / Operations
                </div>
                <div
                  className="stamp shrink-0 text-brass-300/80"
                  style={{ transform: "rotate(-6deg)" }}
                  aria-hidden="true"
                >
                  <Stamp className="mb-0.5 size-3" />
                  <span className="text-[0.5rem]">نمونهٔ سامانه</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
