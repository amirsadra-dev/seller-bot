import type { Metadata } from "next";
import Link from "next/link";
import { Clock, Mail, MapPin, MessagesSquare, Phone } from "lucide-react";

import { ContactForm } from "@/components/forms/contact-form";
import { PageHeader } from "@/components/layout/page-header";
import { JsonLd, breadcrumbSchema, webPageSchema } from "@/lib/seo/jsonld";
import { findSection, getRequiredPage, pageMetadata } from "@/content/pages";
import { getSiteSettings } from "@/content/site";

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata({
    slug: "contact",
    path: "/contact",
    fallbackTitle: "تماس با ما",
  });
}

export default function ContactPage() {
  const page = getRequiredPage("contact");
  const settings = getSiteSettings();

  const intro = findSection(page, "intro");
  const { contact } = settings;
  const hasDirectContact = Boolean(
    contact.email || contact.phone || contact.hours || contact.address,
  );

  return (
    <>
      <PageHeader
        title={intro?.heading ?? page.title}
        description={intro?.subheading ?? page.seoDescription}
        eyebrow={intro?.eyebrow}
        breadcrumbs={[{ label: "تماس با ما" }]}
      />

      <section className="section-y">
        <div className="container-page grid gap-6 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            <div className="border border-line-strong bg-sheet">
              <div className="flex items-center justify-between gap-3 border-b border-line-strong bg-paper px-5 py-2.5">
                <p className="micro-label text-ink-400" dir="ltr">
                  FORM / CONTACT
                </p>
                <span className="flex items-center gap-1.5 text-[0.5625rem] text-ink-400">
                  <span aria-hidden="true" className="size-1 bg-brass-500" />
                  پاسخ پس از بررسی درخواست
                </span>
              </div>

              <div className="px-5 py-6 sm:px-7 sm:py-7">
                <div className="flex items-start gap-3 border-b border-line pb-5">
                  <span className="flex size-9 shrink-0 items-center justify-center border border-line-strong text-seal-600">
                    <MessagesSquare className="size-4" aria-hidden="true" />
                  </span>
                  <div>
                    <h2 className="text-[1rem] font-bold text-ink-950">
                      فرم درخواست ارتباط
                    </h2>
                    <p className="mt-1 max-w-lg text-[0.8125rem] leading-7 text-ink-500">
                      فرم را تکمیل کنید تا درخواست شما برای بررسی ارسال شود. پاسخ‌گویی از
                      طریق همین درخواست یا شمارهٔ تماس انجام می‌شود.
                    </p>
                  </div>
                </div>

                <div className="mt-6">
                  <ContactForm />
                </div>
              </div>
            </div>
          </div>

          <aside className="lg:col-span-5">
            <div className="relative flex h-full flex-col overflow-hidden bg-ink-950 p-5 text-paper sm:p-7">
              <div aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-brass-500" />
              <div
                aria-hidden="true"
                className="guilloche-light pointer-events-none absolute inset-x-0 top-0 h-16 opacity-[0.14]"
              />

              <div className="relative">
                <p className="flex items-center gap-2 text-[0.625rem] font-semibold text-brass-300">
                  <span aria-hidden="true" className="size-1.5 bg-brass-400" />
                  ارتباط
                </p>
                <h2 className="mt-3 text-[1rem] font-bold text-paper">
                  راه‌های ارتباطی
                </h2>

                {hasDirectContact ? (
                  <ul className="mt-6 divide-y divide-white/10 border-y border-white/10 text-[0.8125rem] text-paper/65">
                    {contact.email ? (
                      <li className="flex items-start gap-2.5 py-3">
                        <Mail className="mt-0.5 size-4 shrink-0 text-seal-300" aria-hidden="true" />
                        <a
                          href={`mailto:${contact.email}`}
                          dir="ltr"
                          className="break-all transition-colors hover:text-paper"
                        >
                          {contact.email}
                        </a>
                      </li>
                    ) : null}
                    {contact.phone ? (
                      <li className="flex items-start gap-2.5 py-3">
                        <Phone className="mt-0.5 size-4 shrink-0 text-seal-300" aria-hidden="true" />
                        <a
                          href={`tel:${contact.phone.replace(/\s/g, "")}`}
                          dir="ltr"
                          className="transition-colors hover:text-paper"
                        >
                          {contact.phone}
                        </a>
                      </li>
                    ) : null}
                    {contact.hours ? (
                      <li className="flex items-start gap-2.5 py-3">
                        <Clock className="mt-0.5 size-4 shrink-0 text-seal-300" aria-hidden="true" />
                        <span>{contact.hours}</span>
                      </li>
                    ) : null}
                    {contact.address ? (
                      <li className="flex items-start gap-2.5 py-3">
                        <MapPin className="mt-0.5 size-4 shrink-0 text-seal-300" aria-hidden="true" />
                        <span className="leading-7">{contact.address}</span>
                      </li>
                    ) : null}
                  </ul>
                ) : (
                  <>
                    <p className="mt-5 border-y border-white/10 py-4 text-[0.8125rem] leading-7 text-paper/55">
                      شمارهٔ تماس یا نشانی مستقیمی در تنظیمات وب‌سایت ثبت نشده است. برای
                      پیگیری، از همین فرم استفاده کنید تا درخواست شما برای تیم پشتیبانی
                      ارسال شود.
                    </p>
                    <dl className="mt-5 divide-y divide-white/10 border-y border-white/10">
                    {[
                      { label: "ثبت درخواست", value: "از طریق فرم همین صفحه" },
                      { label: "پیگیری", value: "با همان اطلاعات تماس ثبت‌شده" },
                      { label: "حریم خصوصی", value: "استفاده محدود به پاسخ‌گویی" },
                    ].map((row) => (
                      <div key={row.label} className="flex items-baseline justify-between gap-3 py-2.5">
                        <dt className="text-[0.5625rem] text-paper/35">{row.label}</dt>
                        <dd className="text-[0.6875rem] font-medium text-paper/65">{row.value}</dd>
                      </div>
                    ))}
                    </dl>
                  </>
                )}
              </div>

              <div className="relative mt-auto border-t border-white/10 pt-5">
                <h3 className="text-[0.8125rem] font-semibold text-paper">
                  دربارهٔ اطلاعات شما
                </h3>
                <p className="mt-2 text-[0.75rem] leading-7 text-paper/50">
                  اطلاعات واردشده فقط برای پاسخ‌گویی به همین درخواست استفاده می‌شود و
                  در صفحه‌های عمومی نمایش داده نمی‌شود.
                </p>
                <Link
                  href="/privacy"
                  className="mt-3 inline-block text-[0.75rem] font-medium text-seal-200 underline decoration-seal-300/40 decoration-1 underline-offset-4 transition-colors hover:text-paper"
                >
                  مطالعهٔ سیاست حریم خصوصی
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <JsonLd
        data={webPageSchema({
          name: page.seoTitle ?? page.title,
          description: page.seoDescription ?? "",
          path: "/contact",
        })}
      />
      <JsonLd data={breadcrumbSchema([{ name: "تماس با ما", path: "/contact" }])} />
    </>
  );
}
