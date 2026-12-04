"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { ArrowLeft, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { Logo } from "@/components/layout/logo";
import { ButtonLink } from "@/components/ui/button";
import { toPersianDigits } from "@/lib/utils/format";

type NavLink = { id: string; label: string; href: string; isExternal: boolean };

export function MobileNav({
  nav,
  cta,
}: {
  nav: NavLink[];
  cta: { href: string; label: string; external: boolean };
}) {
  const pathname = usePathname();

  return (
    <Dialog.Root>
      <Dialog.Trigger asChild>
        <button
          type="button"
          aria-label="باز کردن منو"
          className="inline-flex size-11 items-center justify-center rounded-xs border border-line-strong bg-sheet text-ink-900 transition-colors hover:border-ink-900/40 hover:bg-white focus-visible:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-seal-600 xl:hidden"
        >
          <Menu className="size-[1.1rem]" aria-hidden="true" />
        </button>
      </Dialog.Trigger>

      <Dialog.Portal>
        <Dialog.Overlay className="sheet-overlay fixed inset-0 z-50 bg-ink-950/60" />
        <Dialog.Content className="sheet-panel fixed inset-y-0 start-0 z-50 flex w-[88%] max-w-sm flex-col border-e border-line bg-sheet focus:outline-none">
          <div className="flex items-center justify-between border-b border-line-strong px-5 py-4">
            <Logo />
            <Dialog.Close asChild>
              <button
                type="button"
                aria-label="بستن منو"
                className="inline-flex size-11 items-center justify-center rounded-xs border border-transparent text-ink-500 transition-colors hover:border-line-strong hover:bg-paper hover:text-ink-900"
              >
                <X className="size-5" aria-hidden="true" />
              </button>
            </Dialog.Close>
          </div>

          <Dialog.Title className="sr-only">منوی اصلی</Dialog.Title>
          <Dialog.Description className="sr-only">
            پیمایش سریع میان بخش‌های وب‌سایت
          </Dialog.Description>

          <nav aria-label="منوی موبایل" className="flex-1 overflow-y-auto py-2">
            <ul className="divide-y divide-line-faint">
              {nav.map((item, index) => {
                const active =
                  item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
                return (
                  <li key={item.id}>
                    <Dialog.Close asChild>
                      <Link
                        href={item.href}
                        aria-current={active ? "page" : undefined}
                        className={`flex items-center gap-3.5 px-5 py-3.5 transition-colors ${
                          active
                            ? "bg-paper text-ink-950"
                            : "text-ink-700 hover:bg-paper hover:text-ink-950"
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className={`text-[0.625rem] font-bold tabular-nums ${
                            active ? "text-seal-600" : "text-ink-300"
                          }`}
                        >
                          {toPersianDigits(String(index + 1).padStart(2, "0"))}
                        </span>
                        <span className="flex-1 text-[0.9375rem] font-medium">
                          {item.label}
                        </span>
                        <ArrowLeft
                          className={`size-4 ${active ? "text-seal-600" : "text-ink-300"}`}
                          aria-hidden="true"
                        />
                      </Link>
                    </Dialog.Close>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="border-t border-line-strong bg-paper p-4">
            <p className="mb-3 text-[0.6875rem] leading-5 text-ink-500">
              برای دریافت اطلاعات بیشتر یا ارسال درخواست، از کانال ارتباطی رسمی استفاده
              کنید.
            </p>
            {cta.external ? (
              <ButtonLink
                href={cta.href}
                external
                className="w-full"
                size="lg"
                variant="primary"
              >
                {cta.label}
              </ButtonLink>
            ) : (
              <Dialog.Close asChild>
                <ButtonLink href={cta.href} className="w-full" size="lg" variant="primary">
                  {cta.label}
                </ButtonLink>
              </Dialog.Close>
            )}
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
