import Link from "next/link";
import { ArrowLeft, CircleDot } from "lucide-react";

import { Logo } from "@/components/layout/logo";
import { MobileNav } from "@/components/layout/mobile-nav";
import { ButtonLink } from "@/components/ui/button";
import type { NavigationLink } from "@/content/navigation";

export function Header({
  nav,
  cta,
}: {
  nav: NavigationLink[];
  cta: { href: string; label: string; external: boolean };
}) {
  return (
    <header className="sticky top-0 z-40">
      {/* Operations strip: context, not sales copy. */}
      <div className="relative hidden overflow-hidden bg-ink-950 md:block">
        <div aria-hidden="true" className="guilloche-light absolute inset-0 opacity-[0.1]" />
        <div className="container-page relative flex h-8 items-center justify-between gap-4 text-[0.625rem]">
          <p className="flex items-center gap-2 text-paper/50">
            <CircleDot className="size-2.5 text-brass-400" aria-hidden="true" />
            دفتر عملیات — مدیریت فروشندگان، ظرفیت و معاملات امتیاز
          </p>
          <div className="flex items-center gap-4">
            <span className="micro-label hidden text-paper/25 lg:block">
              PUBLIC SITE / v۲٫۰
            </span>
            <span aria-hidden="true" className="hidden h-3 w-px bg-white/15 lg:block" />
            <Link
              href="/contact"
              className="group inline-flex items-center gap-1.5 text-paper/50 transition-colors hover:text-paper"
            >
              پشتیبانی و ارتباط
              <ArrowLeft
                className="size-3 transition-transform duration-200 group-hover:-translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </div>

      <div className="border-b border-line-strong bg-sheet/95 backdrop-blur-md">
        <div className="container-page flex h-[4.5rem] items-center justify-between gap-6">
          <Logo />

          <nav aria-label="منوی اصلی" className="hidden xl:block">
            <ul className="flex items-stretch">
              {nav.map((item) => (
                <li key={item.id}>
                  <Link
                    href={item.href}
                    className="inline-flex h-[4.5rem] items-center px-3.5 text-[0.8125rem] font-medium text-ink-600 transition-colors hover:text-ink-950 focus-visible:outline-none focus-visible:outline-2 focus-visible:outline-offset-[-8px] focus-visible:outline-seal-600"
                  >
                    <span className="link-underline">{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2.5">
            <span aria-hidden="true" className="hidden h-6 w-px bg-line xl:block" />
            <ButtonLink
              href={cta.href}
              external={cta.external}
              size="md"
              variant="primary"
              className="hidden sm:inline-flex"
            >
              {cta.external ? cta.label : "درخواست ارتباط"}
              <ArrowLeft
                className="size-3.5 transition-transform duration-200 group-hover/button:-translate-x-0.5"
                aria-hidden="true"
              />
            </ButtonLink>
            <MobileNav nav={nav} cta={cta} />
          </div>
        </div>
      </div>
    </header>
  );
}
