import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";

import { Logo } from "@/components/layout/logo";
import { toPersianDigits } from "@/lib/utils/format";
import type { NavigationLink } from "@/content/navigation";
import type { SiteSettings } from "@/content/site";

export function Footer({
  nav,
  settings,
}: {
  nav: NavigationLink[];
  settings: SiteSettings;
}) {
  const year = new Date().getFullYear();
  const { identity, contact, footer } = settings;

  const hasContact = Boolean(contact.email || contact.phone || contact.address);

  return (
    <footer className="relative overflow-hidden bg-ink-950 text-paper">
      <div aria-hidden="true" className="h-1 w-full bg-brass-500" />

      <div className="container-page grid gap-11 py-14 lg:grid-cols-12 lg:gap-8 lg:py-16">
        <div className="lg:col-span-4">
          <Logo tone="dark" label={identity.name} />
          <p className="mt-5 max-w-xs text-[0.8125rem] leading-7 text-paper/55">
            {identity.shortDescription}
          </p>

          {hasContact ? (
            <ul className="mt-7 flex flex-col gap-3 text-[0.75rem] text-paper/60">
              {contact.email ? (
                <li className="flex items-center gap-2.5">
                  <Mail className="size-3.5 shrink-0 text-brass-300" aria-hidden="true" />
                  <a
                    href={`mailto:${contact.email}`}
                    className="transition-colors hover:text-paper"
                    dir="ltr"
                  >
                    {contact.email}
                  </a>
                </li>
              ) : null}
              {contact.phone ? (
                <li className="flex items-center gap-2.5">
                  <Phone className="size-3.5 shrink-0 text-brass-300" aria-hidden="true" />
                  <a
                    href={`tel:${contact.phone.replace(/\s/g, "")}`}
                    className="transition-colors hover:text-paper"
                    dir="ltr"
                  >
                    {contact.phone}
                  </a>
                </li>
              ) : null}
              {contact.address ? (
                <li className="flex items-start gap-2.5">
                  <MapPin className="mt-1 size-3.5 shrink-0 text-brass-300" aria-hidden="true" />
                  <span className="leading-6">{contact.address}</span>
                </li>
              ) : null}
            </ul>
          ) : null}
        </div>

        <nav aria-label="پیمایش پاورقی" className="lg:col-span-4">
          <h2 className="border-b border-white/12 pb-2.5 text-[0.625rem] font-semibold text-paper/40">
            فهرست دسترسی
          </h2>
          <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3 text-[0.8125rem]">
            {nav.map((item) => (
              <li key={item.id}>
                <Link
                  href={item.href}
                  className="group inline-flex items-center gap-1.5 text-paper/60 transition-colors hover:text-paper"
                >
                  <span className="link-underline">{item.label}</span>
                  <ArrowUpRight
                    className="size-3 text-paper/20 transition-colors group-hover:text-brass-300"
                    aria-hidden="true"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-span-4">
          <h2 className="border-b border-white/12 pb-2.5 text-[0.625rem] font-semibold text-paper/40">
            درباره این وب‌سایت
          </h2>
          <p className="mt-5 text-[0.8125rem] leading-7 text-paper/55">
            {footer.note ??
              "این وب‌سایت برای معرفی سامانه، توضیح فرایند کار و دریافت درخواست ارتباط ساخته شده است."}
          </p>

          {contact.socials.length > 0 ? (
            <ul className="mt-6 flex flex-wrap gap-2">
              {contact.socials.map((social) => (
                <li key={social.url}>
                  <a
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex border border-white/15 px-3 py-1.5 text-[0.6875rem] text-paper/60 transition-colors hover:border-brass-300/50 hover:text-paper"
                  >
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>
          ) : (
            <Link
              href="/contact"
              className="mt-6 inline-flex items-center gap-2 border border-white/15 px-3 py-2 text-[0.6875rem] font-medium text-paper/60 transition-colors hover:border-brass-300/50 hover:text-paper"
            >
              کانال ارتباطی رسمی
              <ArrowUpRight className="size-3" aria-hidden="true" />
            </Link>
          )}

          <div className="mt-7 flex items-center gap-2 border-t border-white/10 pt-4 text-[0.5625rem] text-paper/30">
            <span aria-hidden="true" className="size-1.5 bg-seal-300" />
            دسترسی عمومی به معرفی سامانه و مستندات فرایند
          </div>
        </div>
      </div>

      <div aria-hidden="true" className="container-page overflow-hidden">
        <p
          className="select-none border-t border-white/10 pt-6 text-[clamp(2.6rem,8vw,6.5rem)] font-extrabold leading-[0.8] tracking-[-0.05em] text-white/[0.045]"
          dir="ltr"
        >
          SELLERBOT
        </p>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page flex flex-col gap-3 py-5 text-[0.625rem] text-paper/35 sm:flex-row sm:items-center sm:justify-between">
          <p className="tabular-nums">
            © {toPersianDigits(String(year))} {identity.name} — تمامی حقوق محفوظ است.
          </p>
          {footer.legalNote ? (
            <p className="max-w-xl leading-6 text-paper/30">{footer.legalNote}</p>
          ) : null}
        </div>
      </div>
    </footer>
  );
}
