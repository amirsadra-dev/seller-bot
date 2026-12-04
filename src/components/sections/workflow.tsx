import { ArrowLeft } from "lucide-react";

import { ButtonLink } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import type { WorkflowStepView } from "@/content/features";
import { toPersianDigits } from "@/lib/utils/format";

export function Workflow({
  eyebrow,
  heading,
  subheading,
  body,
  steps,
  index,
}: {
  eyebrow?: string | null;
  heading: string;
  subheading?: string | null;
  body?: string | null;
  steps: WorkflowStepView[];
  index?: number;
}) {
  const humanSteps = steps.filter((step) => step.note?.includes("انسانی")).length;

  return (
    <section id="workflow" className="border-b border-line bg-sheet">
      <div className="container-page section-y">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-32">
              <SectionHeading
                index={index}
                eyebrow={eyebrow}
                title={heading}
                description={subheading}
              />

              <dl className="mt-8 grid grid-cols-2 border-y border-line-strong">
                <div className="border-e border-line px-1 py-4">
                  <dt className="text-[0.5625rem] font-semibold text-ink-400">گام‌های فرایند</dt>
                  <dd className="mt-1.5 text-[1.5rem] font-extrabold leading-none text-ink-950 tnum">
                    {toPersianDigits(String(steps.length).padStart(2, "0"))}
                  </dd>
                </div>
                <div className="px-4 py-4">
                  <dt className="text-[0.5625rem] font-semibold text-ink-400">
                    بازبینی انسانی
                  </dt>
                  <dd className="mt-1.5 text-[1.5rem] font-extrabold leading-none text-ink-950 tnum">
                    {toPersianDigits(String(humanSteps).padStart(2, "0"))}
                  </dd>
                </div>
              </dl>

              <ButtonLink
                href="/how-it-works"
                variant="outline"
                size="md"
                className="group mt-6"
              >
                جزئیات کامل فرایند
                <ArrowLeft
                  className="size-4 transition-transform duration-200 group-hover/button:-translate-x-0.5"
                  aria-hidden="true"
                />
              </ButtonLink>

              {body ? (
                <p className="mt-7 border-s-2 border-brass-400/70 ps-3 text-[0.75rem] leading-7 text-ink-500">
                  {body}
                </p>
              ) : null}
            </div>
          </div>

          <div className="lg:col-span-8">
            <div className="flex items-center justify-between gap-3 border-b border-line-strong pb-2.5">
              <p className="flex items-center gap-2 text-[0.6875rem] font-semibold text-ink-700">
                <span aria-hidden="true" className="size-1.5 bg-seal-600" />
                مسیر اجرایی سفارش
              </p>
              <span className="text-[0.5625rem] text-ink-400">از ثبت تا وضعیت نهایی</span>
            </div>

            <ol className="relative ms-1 mt-6 border-s border-line-strong ps-7 sm:ps-9">
              {steps.map((step) => {
                const isHuman = step.note?.includes("انسانی") ?? false;

                return (
                  <li
                    key={step.id}
                    className="group relative pb-8 last:pb-1"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute -start-7 top-0 flex size-6 items-center justify-center border border-line-strong bg-sheet text-[0.5625rem] font-bold text-seal-700 tabular-nums transition-colors duration-300 group-hover:border-brass-500 group-hover:text-brass-700 sm:-start-9 sm:size-7"
                    >
                      {toPersianDigits(String(step.number).padStart(2, "0"))}
                    </span>

                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5">
                      <h3 className="text-[0.9375rem] font-bold text-ink-950 sm:text-[1rem]">
                        {step.title}
                      </h3>
                      {step.note ? (
                        <span
                          className={[
                            "inline-flex w-fit items-center gap-1.5 border px-1.5 py-0.5 text-[0.5625rem] font-medium",
                            isHuman
                              ? "border-ink-900/20 bg-ink-950 text-paper"
                              : "border-seal-200 bg-seal-50 text-seal-700",
                          ].join(" ")}
                        >
                          <span
                            aria-hidden="true"
                            className={`size-1 ${isHuman ? "bg-brass-300" : "bg-seal-600"}`}
                          />
                          {step.note}
                        </span>
                      ) : null}
                    </div>

                    <p className="mt-1.5 max-w-2xl text-[0.8125rem] leading-7 text-ink-500">
                      {step.description}
                    </p>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
