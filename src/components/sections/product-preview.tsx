import { Check, FileText, ScanLine, ShieldCheck, Stamp, UserCheck } from "lucide-react";

/**
 * A conceptual order docket, not a product screenshot: fields describe the
 * workflow itself, so nothing invented (balances, volumes, fees) is shown.
 * This sheet is the page's signature element and the only piece of heavy
 * ornament in the design.
 */
export function ProductPreview() {
  const fields = [
    { label: "فروشنده", value: "پروفایل ثبت‌شده" },
    { label: "ظرفیت", value: "کنترل‌شده پیش از تخصیص" },
    { label: "نرخ کارمزد", value: "بر پایهٔ نرخ ثبت‌شده" },
    { label: "رسید", value: "در انتظار تأیید مدیر" },
  ];

  const steps = [
    { label: "ثبت سفارش", state: "done" as const },
    { label: "تخصیص به فروشنده", state: "done" as const },
    { label: "ارسال رسید", state: "active" as const },
    { label: "بازبینی مدیریتی", state: "pending" as const },
  ];

  return (
    <div className="relative mx-auto w-full max-w-[29rem] lg:max-w-none">
      {/* Offset frame: the docket sits on the page like a filed sheet. */}
      <div
        aria-hidden="true"
        className="absolute -inset-x-3 -bottom-3 -top-3 hidden border border-line-strong/70 sm:block"
      />

      <div className="enter-sheet relative">
        <article className="sheet relative overflow-hidden shadow-sheet">
          <header className="flex items-center justify-between gap-3 border-b border-dashed border-line-strong bg-paper px-5 py-3">
            <p className="flex items-center gap-2 text-[0.6875rem] font-bold text-ink-700">
              <FileText className="size-3.5 text-seal-600" aria-hidden="true" />
              برگهٔ سفارش
            </p>
            <span className="text-[0.625rem] text-ink-400 tabular-nums">
              شمارهٔ نمونه ۰۱۴
            </span>
          </header>

          <div className="ledger-lines relative px-5 pt-5 pb-6 sm:px-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[0.625rem] font-medium text-ink-400">نمونهٔ مفهومی</p>
                <p className="mt-1 text-[1.0625rem] font-extrabold text-ink-950">
                  گردش کار سفارش
                </p>
              </div>
              <span className="inline-flex shrink-0 items-center gap-1.5 border border-seal-300/70 bg-seal-50 px-2 py-1 text-[0.5625rem] font-semibold text-seal-700">
                <span aria-hidden="true" className="size-1 bg-seal-600" />
                در بازبینی
              </span>
            </div>

            <dl className="mt-5 divide-y divide-line-faint border-y border-line-faint bg-sheet/70">
              {fields.map((field) => (
                <div
                  key={field.label}
                  className="flex items-baseline justify-between gap-4 px-[0.6rem] py-2.5"
                >
                  <dt className="text-[0.625rem] text-ink-400">{field.label}</dt>
                  <dd className="text-[0.6875rem] font-medium text-ink-700">
                    {field.value}
                  </dd>
                </div>
              ))}
            </dl>

            <ol className="mt-5 space-y-2.5">
              {steps.map((step, index) => (
                <li key={step.label} className="flex items-center gap-2.5">
                  <span
                    aria-hidden="true"
                    className={[
                      "flex size-4 shrink-0 items-center justify-center border",
                      step.state === "done"
                        ? "border-seal-600 bg-seal-600 text-paper"
                        : step.state === "active"
                          ? "border-seal-600 bg-sheet text-seal-700"
                          : "border-line-strong bg-sheet text-ink-300",
                    ].join(" ")}
                  >
                    {step.state === "done" ? (
                      <Check className="size-2.5" />
                    ) : (
                      <span className="text-[0.5rem] font-bold">
                        {["۱", "۲", "۳", "۴"][index]}
                      </span>
                    )}
                  </span>
                  <p
                    className={[
                      "text-[0.75rem]",
                      step.state === "pending"
                        ? "text-ink-400"
                        : "font-medium text-ink-800",
                    ].join(" ")}
                  >
                    {step.label}
                  </p>
                  {step.state === "active" ? (
                    <span className="ms-auto text-[0.5625rem] text-seal-700">
                      در انتظار
                    </span>
                  ) : null}
                  {step.state === "done" ? (
                    <span className="ms-auto text-[0.5625rem] text-ink-400">انجام شد</span>
                  ) : null}
                </li>
              ))}
            </ol>

            <div className="mt-5 flex flex-wrap gap-1.5 border-t border-line-faint pt-4">
              {[
                { label: "اعتبارسنجی شبا", Icon: ShieldCheck },
                { label: "کنترل تکرار", Icon: ScanLine },
                { label: "بازبینی انسانی", Icon: UserCheck },
              ].map(({ label, Icon }) => (
                <span
                  key={label}
                  className="inline-flex items-center gap-1 border border-line bg-sheet px-1.5 py-1 text-[0.5625rem] font-medium text-ink-600"
                >
                  <Icon className="size-2.5 text-seal-600" aria-hidden="true" />
                  {label}
                </span>
              ))}
            </div>
          </div>

          <footer className="flex items-end justify-between gap-4 border-t border-line-strong px-5 py-4 sm:px-6">
            <div className="min-w-0 flex-1">
              <p className="text-[0.5625rem] text-ink-400">امضای مدیر</p>
              <span
                aria-hidden="true"
                className="mt-5 block border-b border-dashed border-line-strong"
              />
            </div>

            <div className="enter-stamp stamp shrink-0 text-seal-700">
              <Stamp className="mb-0.5 size-3.5" aria-hidden="true" />
              <span className="text-[0.5625rem]">مهر تأیید</span>
              <span className="text-[0.5rem] font-medium opacity-75">نمونه</span>
            </div>
          </footer>
        </article>
      </div>

      <div className="float-slow absolute -start-4 bottom-14 hidden w-36 border border-line bg-sheet p-3 shadow-lift sm:block">
        <p className="text-[0.5625rem] font-medium text-ink-400">پیگیری</p>
        <p className="mt-1 text-[0.8125rem] font-bold text-ink-950">
          ۶ گام با سابقه
        </p>
        <p className="mt-0.5 text-[0.5625rem] leading-5 text-ink-500">
          هر تغییر وضعیت ثبت می‌شود
        </p>
      </div>
    </div>
  );
}
