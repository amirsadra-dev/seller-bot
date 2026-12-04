"use client";

import { useEffect } from "react";
import { AlertCircle } from "lucide-react";

import { Button, ButtonLink } from "@/components/ui/button";

export default function MarketingError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="py-20 lg:py-28">
      <div className="container-page">
        <div className="mx-auto max-w-2xl border border-line-strong bg-sheet">
          <div className="flex items-center justify-between border-b border-line-strong bg-paper px-6 py-2.5">
            <p className="micro-label text-ink-500" dir="ltr">
              SYSTEM / INTERRUPTED
            </p>
            <span className="inline-flex items-center gap-1.5 border border-rust-200 bg-rust-50 px-2 py-0.5 text-[0.5625rem] font-semibold text-rust-700">
              <AlertCircle className="size-2.5" aria-hidden="true" />
              متوقف شد
            </span>
          </div>

          <div className="p-6 sm:p-10">
            <h1 className="text-title font-extrabold text-ink-950">
              نمایش این صفحه ممکن نشد
            </h1>
            <p className="mt-4 text-[0.9375rem] leading-8 text-ink-500">
              خطایی در دریافت محتوا رخ داده است. می‌توانید دوباره تلاش کنید؛ اگر مشکل
              ادامه داشت، از فرم تماس اطلاع بدهید.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button onClick={reset} size="lg" variant="primary">
                تلاش دوباره
              </Button>
              <ButtonLink href="/contact" size="lg" variant="outline">
                گزارش مشکل
              </ButtonLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
