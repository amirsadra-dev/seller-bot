import type { ReactNode } from "react";

import { cn } from "@/lib/utils/cn";
import { toPersianDigits } from "@/lib/utils/format";

/**
 * A heading hung from a document rule: the docket number, the page's own label
 * and the section title sit in one block, so the rule carries structure rather
 * than decoration.
 */
export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "start",
  tone = "light",
  index,
  meta,
  className,
  children,
}: {
  eyebrow?: string | null;
  title: string;
  description?: string | null;
  align?: "center" | "start";
  tone?: "light" | "dark";
  index?: number | string;
  meta?: ReactNode;
  className?: string;
  children?: ReactNode;
}) {
  const centered = align === "center";

  return (
    <div
      className={cn(
        "flex flex-col",
        centered ? "items-center text-center" : "items-start text-start",
        className,
      )}
    >
      <div
        className={cn(
          "flex w-full flex-wrap items-center justify-between gap-3 border-b pb-3",
          tone === "dark" ? "border-white/15" : "border-line-strong",
          centered && "justify-center",
        )}
      >
        <div className="flex items-center gap-3">
          {index !== undefined ? (
            <span
              className={cn(
                "docket-no",
                tone === "dark" && "border-white/20 bg-transparent text-seal-200",
              )}
            >
              {toPersianDigits(String(index).padStart(2, "0"))}
            </span>
          ) : (
            <span
              aria-hidden="true"
              className={cn(
                "size-2",
                tone === "dark" ? "bg-seal-300" : "bg-seal-600",
              )}
            />
          )}
          {eyebrow ? (
            <span
              className={cn(
                "text-[0.75rem] font-semibold",
                tone === "dark" ? "text-seal-200" : "text-seal-700",
              )}
            >
              {eyebrow}
            </span>
          ) : null}
        </div>

        {meta ? (
          <span
            className={cn(
              "text-[0.6875rem] font-medium tabular-nums",
              tone === "dark" ? "text-white/40" : "text-ink-400",
            )}
          >
            {meta}
          </span>
        ) : null}
      </div>

      <h2
        className={cn(
          "mt-6 max-w-3xl text-title font-extrabold text-balance",
          tone === "dark" ? "text-paper" : "text-ink-950",
        )}
      >
        {title}
      </h2>

      {description ? (
        <p
          className={cn(
            "mt-4 max-w-2xl text-lead",
            tone === "dark" ? "text-white/60" : "text-ink-500",
          )}
        >
          {description}
        </p>
      ) : null}

      {children}
    </div>
  );
}
