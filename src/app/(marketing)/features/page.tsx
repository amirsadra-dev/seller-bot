import type { Metadata } from "next";
import { MinusCircle } from "lucide-react";

import { PageHeader } from "@/components/layout/page-header";
import { Capabilities } from "@/components/sections/capabilities";
import { CtaBand } from "@/components/sections/cta-band";
import { JsonLd, breadcrumbSchema, webPageSchema } from "@/lib/seo/jsonld";
import { SectionHeading } from "@/components/ui/section-heading";
import { listFeatures } from "@/content/features";
import { findSection, getRequiredPage, pageMetadata } from "@/content/pages";
import { getSiteSettings, resolvePrimaryCta } from "@/content/site";
import { toPersianDigits } from "@/lib/utils/format";

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata({
    slug: "features",
    path: "/features",
    fallbackTitle: "امکانات سامانه",
  });
}

export default function FeaturesPage() {
  const page = getRequiredPage("features");
  const features = listFeatures();
  const settings = getSiteSettings();

  const intro = findSection(page, "intro");
  const capabilities = findSection(page, "capabilities");
  const limits = findSection(page, "limits");
  const ctaSection = findSection(page, "cta");

  return (
    <>
      <PageHeader
        title={intro?.heading ?? page.title}
        description={intro?.subheading ?? page.seoDescription}
        eyebrow={intro?.eyebrow}
        breadcrumbs={[{ label: "امکانات" }]}
      />

      <Capabilities
        eyebrow={capabilities?.eyebrow}
        heading={capabilities?.heading ?? "همهٔ قابلیت‌های پیاده‌شده"}
        subheading={capabilities?.subheading}
        features={features}
        index={2}
      />

      {limits ? (
        <section className="border-b border-line bg-sheet">
          <div className="container-page section-y">
            <SectionHeading
              index={3}
              eyebrow={limits.eyebrow}
              title={limits.heading ?? "محدودیت‌ها"}
              description={limits.subheading}
              meta={`${toPersianDigits(String(limits.items.length))} مورد خارج از نسخه`}
            />

            <div className="mt-9 border border-rust-200 bg-sheet">
              <div className="flex items-center justify-between gap-3 border-b border-rust-200 bg-rust-50 px-4 py-2.5">
                <p className="flex items-center gap-2 text-[0.625rem] font-semibold text-rust-700">
                  <MinusCircle className="size-3.5" aria-hidden="true" />
                  مواردی که در نسخهٔ فعلی ارائه نمی‌شوند
                </p>
                <span className="text-[0.5rem] text-rust-700/60">مرز شفاف سامانه</span>
              </div>

              <ul>
                {limits.items.map((item, index) => (
                  <li
                    key={item.title}
                    className="grid grid-cols-[2rem_1fr] gap-4 border-b border-line px-4 py-4 last:border-b-0 sm:grid-cols-[2.5rem_1fr_auto] sm:items-start sm:gap-5"
                  >
                    <span
                      aria-hidden="true"
                      className="text-[0.625rem] font-bold text-ink-300 tabular-nums"
                    >
                      {toPersianDigits(String(index + 1).padStart(2, "0"))}
                    </span>
                    <div>
                      <h3 className="text-[0.875rem] font-bold text-ink-950">{item.title}</h3>
                      <p className="mt-1 text-[0.8125rem] leading-7 text-ink-500">
                        {item.description}
                      </p>
                    </div>
                    <span className="col-start-2 w-fit border border-rust-200 bg-rust-50 px-1.5 py-0.5 text-[0.5625rem] font-medium text-rust-700 sm:col-start-auto">
                      فعال نیست
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      ) : null}

      <CtaBand
        heading={ctaSection?.heading ?? "برای آشنایی بیشتر با سامانه"}
        subheading={ctaSection?.subheading}
        cta={resolvePrimaryCta(settings.cta)}
      />

      <JsonLd
        data={webPageSchema({
          name: page.seoTitle ?? page.title,
          description: page.seoDescription ?? "",
          path: "/features",
        })}
      />
      <JsonLd data={breadcrumbSchema([{ name: "امکانات", path: "/features" }])} />
    </>
  );
}
