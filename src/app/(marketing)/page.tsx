import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { Capabilities } from "@/components/sections/capabilities";
import { CtaBand } from "@/components/sections/cta-band";
import { FaqAccordion } from "@/components/sections/faq-accordion";
import { Hero } from "@/components/sections/hero";
import { SecuritySection } from "@/components/sections/security";
import { Transparency } from "@/components/sections/transparency";
import { ValueGrid } from "@/components/sections/value-grid";
import { Workflow } from "@/components/sections/workflow";
import { SectionHeading } from "@/components/ui/section-heading";
import { buildMetadata } from "@/lib/seo/metadata";
import { listFaqs } from "@/content/faq";
import { listFeatures, listWorkflowSteps } from "@/content/features";
import { findSection, getPage } from "@/content/pages";
import { getSiteSettings, resolvePrimaryCta } from "@/content/site";
import { ArrowLeft } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { toPersianDigits } from "@/lib/utils/format";

export async function generateMetadata(): Promise<Metadata> {
  const page = getPage("home");

  const metadata = buildMetadata({
    title: page?.seoTitle ?? "مدیریت معاملات امتیاز و تسهیلات بانکی",
    description: page?.seoDescription,
    path: "/",
  });

  return {
    ...metadata,
    title: {
      absolute: page?.seoTitle
        ? `${page.seoTitle} | Seller Bot`
        : "Seller Bot | مدیریت معاملات امتیاز و تسهیلات بانکی",
    },
  };
}

export default function HomePage() {
  const page = getPage("home");
  const settings = getSiteSettings();
  const features = listFeatures();
  const steps = listWorkflowSteps();
  const faqs = listFaqs({ homepageOnly: true });

  if (!page) notFound();

  const cta = resolvePrimaryCta(settings.cta);
  const hero = findSection(page, "hero") ?? findSection(page, "home-hero");
  if (!hero) notFound();

  const value = findSection(page, "value");
  const capabilities = findSection(page, "capabilities");
  const workflow = findSection(page, "workflow");
  const security = findSection(page, "security");
  const transparency = findSection(page, "transparency");
  const faqSection = findSection(page, "faq");
  const ctaSection = findSection(page, "cta");

  const transparencyItems = transparency?.items ?? [];
  const half = Math.ceil(transparencyItems.length / 2);

  return (
    <>
      <Hero
        heading={hero.heading ?? ""}
        subheading={hero.subheading}
        eyebrow={hero.eyebrow}
        items={hero.items}
      />

      {value && value.items.length > 0 ? (
        <ValueGrid
          eyebrow={value.eyebrow}
          heading={value.heading ?? "چرا این سامانه"}
          subheading={value.subheading}
          items={value.items}
          index={2}
        />
      ) : null}

      <Capabilities
        eyebrow={capabilities?.eyebrow}
        heading={capabilities?.heading ?? "امکانات سامانه"}
        subheading={capabilities?.subheading}
        features={features}
        index={3}
      />

      {steps.length > 0 ? (
        <Workflow
          eyebrow={workflow?.eyebrow}
          heading={workflow?.heading ?? "نحوه عملکرد"}
          subheading={workflow?.subheading}
          body={workflow?.body}
          steps={steps}
          index={4}
        />
      ) : null}

      {security ? (
        <SecuritySection
          eyebrow={security.eyebrow}
          heading={security.heading ?? "کنترل و اعتبارسنجی"}
          subheading={security.subheading}
          body={security.body}
          items={security.items}
          index={5}
        />
      ) : null}

      {transparency ? (
        <Transparency
          eyebrow={transparency.eyebrow}
          heading={transparency.heading ?? "شفافیت فرایند"}
          subheading={transparency.subheading}
          automated={transparencyItems.slice(0, half)}
          manual={transparencyItems.slice(half)}
          note={transparency.body}
          index={6}
        />
      ) : null}

      {faqs.length > 0 ? (
        <section className="border-b border-line bg-sheet">
          <div className="container-page section-y grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4">
              <div className="lg:sticky lg:top-32">
                <SectionHeading
                  index={7}
                  eyebrow={faqSection?.eyebrow}
                  title={faqSection?.heading ?? "پرسش‌های پرتکرار"}
                  description={faqSection?.subheading}
                  meta={`${toPersianDigits(String(faqs.length))} پرسش`}
                />
                <ButtonLink
                  href="/faq"
                  variant="outline"
                  size="md"
                  className="group mt-6"
                >
                  همهٔ پرسش‌ها
                  <ArrowLeft
                    className="size-4 transition-transform duration-200 group-hover/button:-translate-x-0.5"
                    aria-hidden="true"
                  />
                </ButtonLink>
              </div>
            </div>
            <div className="lg:col-span-8">
              <FaqAccordion items={faqs} />
            </div>
          </div>
        </section>
      ) : null}

      <CtaBand
        heading={ctaSection?.heading ?? "مدیریت منسجم‌تر معاملات امتیاز و تسهیلات بانکی"}
        subheading={ctaSection?.subheading}
        cta={cta}
      />
    </>
  );
}
