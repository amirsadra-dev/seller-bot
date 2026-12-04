import { PageHeader } from "@/components/layout/page-header";
import { CtaBand } from "@/components/sections/cta-band";
import { Markdown } from "@/components/ui/markdown";
import { SectionHeading } from "@/components/ui/section-heading";
import type { Crumb } from "@/components/ui/breadcrumbs";
import { formatPersianDate, toPersianDigits } from "@/lib/utils/format";
import { findSection, type ContentPage, type SectionItem } from "@/content/pages";

function ItemList({ items }: { items: SectionItem[] }) {
  return (
    <ol className="border-y border-line-strong">
      {items.map((item, index) => (
        <li
          key={item.title}
          className="grid grid-cols-[2rem_1fr] gap-4 border-b border-line py-4 last:border-b-0 sm:grid-cols-[2.5rem_1fr] sm:py-5"
        >
          <span
            aria-hidden="true"
            className="pt-0.5 text-[0.625rem] font-bold text-ink-300 tabular-nums"
          >
            {toPersianDigits(String(index + 1).padStart(2, "0"))}
          </span>
          <div>
            <h3 className="text-[0.9375rem] font-bold text-ink-950">{item.title}</h3>
            <p className="mt-1.5 text-[0.8125rem] leading-7 text-ink-500">
              {item.description}
            </p>
          </div>
        </li>
      ))}
    </ol>
  );
}

export function ContentPageView({
  page,
  breadcrumbs,
  cta,
  showUpdatedAt = false,
}: {
  page: ContentPage;
  breadcrumbs: Crumb[];
  cta: { href: string; label: string; external: boolean };
  showUpdatedAt?: boolean;
}) {
  const intro = findSection(page, "intro");
  const ctaSection = findSection(page, "cta");
  const bodySections = page.sections.filter(
    (section) => section.key !== "intro" && section.key !== "cta",
  );

  return (
    <>
      <PageHeader
        title={intro?.heading ?? page.title}
        description={intro?.subheading ?? page.seoDescription}
        eyebrow={intro?.eyebrow}
        breadcrumbs={breadcrumbs}
      />

      {intro?.body ? (
        <section className="border-b border-line bg-sheet py-12 lg:py-16">
          <div className="container-page">
            <div className="grid gap-8 lg:grid-cols-12">
              <div className="lg:col-span-3">
                <p className="micro-label text-ink-400">متن سند</p>
                <span aria-hidden="true" className="mt-3 block h-px w-10 bg-brass-500" />
                <p className="mt-3 text-[0.625rem] leading-6 text-ink-400">
                  اطلاعات عمومی دربارهٔ سامانه و حدود آن.
                </p>
              </div>
              <div className="lg:col-span-8">
                <Markdown content={intro.body} />
                {showUpdatedAt ? (
                  <p className="mt-10 border-t border-line pt-5 text-[0.6875rem] text-ink-400">
                    آخرین به‌روزرسانی: {formatPersianDate(page.updatedAt)}
                  </p>
                ) : null}
              </div>
            </div>
          </div>
        </section>
      ) : null}

      {bodySections.map((section, index) => (
        <section
          key={section.id}
          className={
            index % 2 === 0
              ? "border-b border-line bg-paper py-12 lg:py-16"
              : "border-b border-line bg-sheet py-12 lg:py-16"
          }
        >
          <div className="container-page">
            <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-4">
                <div className="lg:sticky lg:top-32">
                  <SectionHeading
                    index={index + 2}
                    eyebrow={section.eyebrow}
                    title={section.heading ?? ""}
                    description={section.subheading}
                  />
                </div>
              </div>

              <div className="lg:col-span-8">
                {section.body ? (
                  <div className="max-w-3xl">
                    <Markdown content={section.body} />
                  </div>
                ) : null}
                {section.items.length > 0 ? (
                  <div className="max-w-3xl">
                    <ItemList items={section.items} />
                  </div>
                ) : null}
              </div>
            </div>
          </div>
        </section>
      ))}

      <CtaBand
        heading={ctaSection?.heading ?? "برای آشنایی بیشتر با سامانه"}
        subheading={ctaSection?.subheading}
        cta={cta}
      />
    </>
  );
}
