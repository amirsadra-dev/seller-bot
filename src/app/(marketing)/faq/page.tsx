import type { Metadata } from "next";

import { PageHeader } from "@/components/layout/page-header";
import { CtaBand } from "@/components/sections/cta-band";
import { FaqAccordion } from "@/components/sections/faq-accordion";
import { JsonLd, breadcrumbSchema, faqSchema, webPageSchema } from "@/lib/seo/jsonld";
import { listFaqs } from "@/content/faq";
import { findSection, getRequiredPage, pageMetadata } from "@/content/pages";
import { getSiteSettings, resolvePrimaryCta } from "@/content/site";

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata({
    slug: "faq",
    path: "/faq",
    fallbackTitle: "سؤالات متداول",
  });
}

export default function FaqPage() {
  const page = getRequiredPage("faq");
  const faqs = listFaqs();
  const settings = getSiteSettings();

  const intro = findSection(page, "intro");
  const ctaSection = findSection(page, "cta");

  return (
    <>
      <PageHeader
        title={intro?.heading ?? page.title}
        description={intro?.subheading ?? page.seoDescription}
        eyebrow={intro?.eyebrow}
        breadcrumbs={[{ label: "سؤالات متداول" }]}
      />

      <section className="py-14 lg:py-20">
        <div className="container-page max-w-4xl">
          <FaqAccordion items={faqs} />
        </div>
      </section>

      <CtaBand
        heading={ctaSection?.heading ?? "پاسخ پرسش خود را پیدا نکردید؟"}
        subheading={ctaSection?.subheading}
        cta={resolvePrimaryCta(settings.cta)}
      />

      <JsonLd
        data={webPageSchema({
          name: page.seoTitle ?? page.title,
          description: page.seoDescription ?? "",
          path: "/faq",
        })}
      />
      <JsonLd data={faqSchema(faqs)} />
      <JsonLd data={breadcrumbSchema([{ name: "سؤالات متداول", path: "/faq" }])} />
    </>
  );
}
