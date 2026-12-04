import { SectionHeading } from "@/components/ui/section-heading";
import type { SectionItem } from "@/content/pages";
import { toPersianDigits } from "@/lib/utils/format";

export function ValueGrid({
  eyebrow,
  heading,
  subheading,
  items,
  index,
}: {
  eyebrow?: string | null;
  heading: string;
  subheading?: string | null;
  items: SectionItem[];
  index?: number;
}) {
  return (
    <section className="border-b border-line bg-sheet">
      <div className="container-page section-y grid gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-32">
            <SectionHeading
              index={index}
              eyebrow={eyebrow}
              title={heading}
              description={subheading}
            />

            <div className="mt-7 border-s-2 border-seal-500 ps-4">
              <p className="text-[0.6875rem] font-semibold text-ink-700">
                اصل حاکم بر طراحی
              </p>
              <p className="mt-1 text-[0.75rem] leading-7 text-ink-400">
                هر سفارش یک پروندهٔ قابل پیگیری است؛ نه پیامی که در گفتگو گم شود.
              </p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-8">
          <div className="flex items-center justify-between gap-3 border-b border-line-strong pb-2.5">
            <p className="text-[0.5625rem] font-semibold text-ink-400">اصل عملیاتی</p>
            <p className="text-[0.5625rem] font-semibold text-ink-400">اثر در سامانه</p>
          </div>

          <ol>
            {items.map((item, itemIndex) => (
              <li
                key={item.title}
                className="group grid grid-cols-[2.5rem_1fr] gap-4 border-b border-line py-5 transition-colors last:border-b-0 hover:bg-brass-50/40 sm:gap-6 sm:py-6"
              >
                <span className="pt-0.5 text-[0.75rem] font-bold text-ink-300 tabular-nums transition-colors group-hover:text-brass-600">
                  {toPersianDigits(String(itemIndex + 1).padStart(2, "0"))}
                </span>
                <div className="max-w-xl">
                  <h3 className="text-[1rem] font-bold text-ink-950 sm:text-[1.0625rem]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-[0.8125rem] leading-7 text-ink-500">
                    {item.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
