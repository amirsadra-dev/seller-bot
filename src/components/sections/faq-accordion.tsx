import { Plus } from "lucide-react";

import type { FaqEntry } from "@/content/faq";
import { toPersianDigits } from "@/lib/utils/format";

/**
 * A native <details> accordion: keyboard accessible, works without JavaScript
 * and adds no client bundle.
 */
export function FaqAccordion({ items }: { items: FaqEntry[] }) {
  if (items.length === 0) return null;

  return (
    <div className="border-y border-line-strong">
      {items.map((item, index) => (
        <details key={item.id} className="group border-b border-line last:border-b-0">
          <summary className="flex cursor-pointer list-none items-start gap-3 py-4 focus-visible:outline-none focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-seal-600 sm:items-center sm:gap-5 [&::-webkit-details-marker]:hidden">
            <span
              aria-hidden="true"
              className="mt-0.5 hidden w-6 shrink-0 text-[0.625rem] font-bold text-ink-300 tabular-nums transition-colors group-open:text-brass-600 sm:block"
            >
              {toPersianDigits(String(index + 1).padStart(2, "0"))}
            </span>

            <h3 className="flex-1 text-[0.875rem] font-semibold text-ink-950 transition-colors group-open:text-seal-700 sm:text-[0.9375rem]">
              {item.question}
            </h3>

            <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center border border-line-strong bg-sheet text-ink-500 transition-[transform,background-color,border-color,color] duration-300 group-open:rotate-45 group-open:border-ink-950 group-open:bg-ink-950 group-open:text-paper">
              <Plus className="size-3" aria-hidden="true" />
            </span>
          </summary>

          <div className="pb-5 sm:ps-11 sm:pe-11">
            <p className="text-[0.8125rem] leading-8 text-ink-500 sm:text-[0.875rem]">
              {item.answer}
            </p>
          </div>
        </details>
      ))}
    </div>
  );
}
