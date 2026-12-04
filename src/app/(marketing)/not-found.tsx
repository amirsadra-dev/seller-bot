import Link from "next/link";

import { ButtonLink } from "@/components/ui/button";

export default function MarketingNotFound() {
  return (
    <section className="relative overflow-hidden py-20 lg:py-28">
      <div
        aria-hidden="true"
        className="guilloche pointer-events-none absolute inset-x-0 top-0 h-24 opacity-[0.07]"
      />
      <div className="container-page relative">
        <div className="mx-auto max-w-2xl border border-line-strong bg-sheet">
          <div className="flex items-center justify-between border-b border-line-strong bg-paper px-6 py-2.5">
            <p className="micro-label text-ink-500" dir="ltr">
              FILE NOT FOUND
            </p>
            <span className="docket-no bg-sheet">۴۰۴</span>
          </div>

          <div className="p-6 sm:p-10">
            <p className="flex items-center gap-2 text-[0.625rem] font-semibold text-brass-700">
              <span aria-hidden="true" className="size-1.5 bg-brass-500" />
              مسیر نامعتبر
            </p>
            <h1 className="mt-3 text-title font-extrabold text-ink-950">
              این صفحه پیدا نشد
            </h1>
            <p className="mt-4 text-[0.9375rem] leading-8 text-ink-500">
              ممکن است نشانی تغییر کرده باشد یا مطلب موردنظر هنوز منتشر نشده باشد.
              از مسیرهای زیر می‌توانید ادامه دهید.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <ButtonLink href="/" size="lg" variant="primary">
                بازگشت به خانه
              </ButtonLink>
              <ButtonLink href="/blog" size="lg" variant="outline">
                مطالعهٔ مقالات
              </ButtonLink>
            </div>

            <p className="mt-8 border-t border-line pt-5 text-[0.8125rem] text-ink-400">
              اگر به یک صفحهٔ داخلی نیاز دارید، از{" "}
              <Link
                href="/contact"
                className="font-medium text-seal-700 underline decoration-seal-400/50 underline-offset-4"
              >
                فرم تماس
              </Link>{" "}
              استفاده کنید.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
