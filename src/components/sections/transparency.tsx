import { Check, UserCheck } from "lucide-react";

import { SectionHeading } from "@/components/ui/section-heading";
import type { SectionItem } from "@/content/pages";
import { toPersianDigits } from "@/lib/utils/format";

function Register({
  title,
  caption,
  items,
  tone,
}: {
  title: string;
  caption: string;
  items: SectionItem[];
  tone: "auto" | "human";
}) {
  const isAuto = tone === "auto";

  return (
    <div className="flex flex-col border border-line bg-sheet">
      <header
        className={[
          "flex items-center justify-between gap-3 border-b px-4 py-3",
          isAuto ? "border-seal-200 bg-seal-50" : "border-line-strong bg-paper",
        ].join(" ")}
      >
        <div>
          <h3 className="text-[0.8125rem] font-bold text-ink-950">{title}</h3>
          <p className="mt-0.5 text-[0.5625rem] text-ink-400">{caption}</p>
        </div>
        <span className="inline-flex shrink-0 items-center gap-1.5 border border-line-strong bg-sheet px-2 py-0.5 text-[0.5625rem] font-semibold text-ink-700">
          {isAuto ? (
            <Check className="size-2.5 text-seal-600" aria-hidden="true" />
          ) : (
            <UserCheck className="size-2.5 text-brass-600" aria-hidden="true" />
          )}
          {toPersianDigits(String(items.length))} مورد
        </span>
      </header>

      <ul className="flex-1 divide-y divide-line-faint">
        {items.map((item, index) => (
          <li key={item.title} className="flex gap-3 px-4 py-3.5">
            <span
              aria-hidden="true"
              className="mt-0.5 w-4 shrink-0 text-[0.5625rem] font-bold text-ink-300 tabular-nums"
            >
              {toPersianDigits(String(index + 1).padStart(2, "0"))}
            </span>
            <div>
              <p className="text-[0.8125rem] font-medium text-ink-900">{item.title}</p>
              {item.description ? (
                <p className="mt-0.5 text-[0.75rem] leading-7 text-ink-500">
                  {item.description}
                </p>
              ) : null}
            </div>
          </li>
        ))}
      </ul>

      <div className="flex items-center justify-between border-t border-line px-4 py-2 text-[0.5rem] text-ink-400">
        <span>{isAuto ? "بدون نیاز به اقدام کاربر" : "نیازمند تصمیم مدیر"}</span>
        <span className={isAuto ? "text-seal-700" : "text-brass-700"}>
          {isAuto ? "اجرای خودکار" : "بازبینی انسانی"}
        </span>
      </div>
    </div>
  );
}

export function Transparency({
  eyebrow,
  heading,
  subheading,
  automated,
  manual,
  note,
  index,
}: {
  eyebrow?: string | null;
  heading: string;
  subheading?: string | null;
  automated: SectionItem[];
  manual: SectionItem[];
  note?: string | null;
  index?: number;
}) {
  return (
    <section className="border-b border-line bg-paper">
      <div className="container-page section-y">
        <SectionHeading
          index={index}
          eyebrow={eyebrow}
          title={heading}
          description={subheading}
          meta={`${toPersianDigits(String(automated.length + manual.length))} کنترل تفکیک‌شده`}
        />

        <div className="mt-9 grid gap-4 lg:grid-cols-2">
          <Register
            title="آنچه سامانه خودکار انجام می‌دهد"
            caption="پیش از تخصیص سفارش اجرا می‌شود"
            items={automated}
            tone="auto"
          />
          <Register
            title="آنچه نیازمند بازبینی انسانی است"
            caption="تصمیم نهایی با مدیر است"
            items={manual}
            tone="human"
          />
        </div>

        {note ? (
          <div className="mt-5 flex flex-col gap-2.5 border-t border-line pt-4 sm:flex-row sm:items-start">
            <p className="flex shrink-0 items-center gap-2 text-[0.625rem] font-semibold text-ink-700">
              <span aria-hidden="true" className="size-1.5 bg-brass-500" />
              یادداشت
            </p>
            <p className="max-w-3xl text-[0.75rem] leading-7 text-ink-500">{note}</p>
          </div>
        ) : null}
      </div>
    </section>
  );
}
