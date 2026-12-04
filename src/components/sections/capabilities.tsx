import Link from "next/link";

import { Icon } from "@/components/ui/icon";
import { SectionHeading } from "@/components/ui/section-heading";
import type { FeatureCard } from "@/content/features";
import { toPersianDigits } from "@/lib/utils/format";

/**
 * The capability set is presented as a module register: one ruled table with
 * a status column, the way a financial platform documents its own surface.
 * No icon-card grid, no repeated shadowed tiles.
 */
export function Capabilities({
  eyebrow,
  heading,
  subheading,
  features,
  index,
}: {
  eyebrow?: string | null;
  heading: string;
  subheading?: string | null;
  features: FeatureCard[];
  index?: number;
}) {
  return (
    <section id="capabilities" className="border-b border-line bg-paper">
      <div className="container-page section-y">
        <SectionHeading
          index={index}
          eyebrow={eyebrow}
          title={heading}
          description={subheading}
          meta={`${toPersianDigits(String(features.length))} ماژول فعال`}
        />

        <div className="mt-9 border-y border-line-strong bg-sheet">
          <div className="hidden grid-cols-[3.25rem_1fr_1.25fr_5.5rem] items-center gap-4 border-b border-line-strong bg-paper px-4 py-2 sm:grid">
            <span className="text-[0.5625rem] font-semibold text-ink-400">ردیف</span>
            <span className="text-[0.5625rem] font-semibold text-ink-400">ماژول</span>
            <span className="text-[0.5625rem] font-semibold text-ink-400">کارکرد</span>
            <span className="text-end text-[0.5625rem] font-semibold text-ink-400">وضعیت</span>
          </div>

          <ol>
            {features.map((feature, featureIndex) => (
              <li
                key={feature.id}
                className="group grid grid-cols-[2.25rem_1fr_auto] items-start gap-x-3 gap-y-2 border-b border-line px-4 py-4 transition-colors last:border-b-0 hover:bg-brass-50/50 sm:grid-cols-[3.25rem_1fr_1.25fr_5.5rem] sm:items-center sm:gap-4"
              >
                <span className="mt-0.5 text-[0.625rem] font-bold text-ink-300 tabular-nums sm:mt-0">
                  {toPersianDigits(String(featureIndex + 1).padStart(2, "0"))}
                </span>

                <div className="flex min-w-0 items-center gap-3">
                  <span className="hidden size-7 shrink-0 items-center justify-center border border-line-strong bg-paper text-seal-600 transition-colors duration-300 group-hover:border-seal-500 group-hover:text-seal-700 sm:inline-flex">
                    <Icon name={feature.icon} className="size-3.5" />
                  </span>
                  <h3 className="text-[0.875rem] font-bold text-ink-950 sm:text-[0.9375rem]">
                    {feature.title}
                  </h3>
                </div>

                <p className="col-start-2 text-[0.75rem] leading-6 text-ink-500 sm:col-start-auto sm:text-[0.8125rem] sm:leading-7">
                  {feature.description}
                </p>

                <span className="col-start-3 row-start-1 inline-flex items-center justify-end gap-1.5 text-[0.625rem] font-medium text-seal-700 sm:col-start-auto sm:row-start-auto">
                  <span aria-hidden="true" className="size-1.5 bg-seal-500" />
                  فعال
                </span>
              </li>
            ))}
          </ol>

          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-line-strong bg-paper px-4 py-2.5">
            <p className="text-[0.5625rem] text-ink-400">
              همهٔ ماژول‌ها در یک گردش کار واحد و با سابقهٔ مشترک اجرا می‌شوند.
            </p>
            <Link
              href="/features"
              className="text-[0.625rem] font-semibold text-seal-700 transition-colors hover:text-ink-950"
            >
              مشاهدهٔ جزئیات امکانات
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
