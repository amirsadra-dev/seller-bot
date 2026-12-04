import Link from "next/link";
import { ChevronLeft } from "lucide-react";

export type Crumb = { label: string; href?: string };

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  const all: Crumb[] = [{ label: "خانه", href: "/" }, ...items];

  return (
    <nav aria-label="مسیر صفحه">
      <ol className="flex flex-wrap items-center gap-2 text-[0.75rem] text-ink-400">
        {all.map((crumb, index) => {
          const isLast = index === all.length - 1;
          return (
            <li key={`${crumb.label}-${index}`} className="flex items-center gap-2">
              {crumb.href && !isLast ? (
                <Link
                  href={crumb.href}
                  className="rounded-xs transition-colors hover:text-ink-900"
                >
                  {crumb.label}
                </Link>
              ) : (
                <span
                  aria-current={isLast ? "page" : undefined}
                  className="font-medium text-ink-700"
                >
                  {crumb.label}
                </span>
              )}
              {!isLast ? (
                <ChevronLeft className="size-3 text-ink-300" aria-hidden="true" />
              ) : null}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
