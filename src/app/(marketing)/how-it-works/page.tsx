import type { Metadata } from "next";

import { PageHeader } from "@/components/layout/page-header";
import { CtaBand } from "@/components/sections/cta-band";
import { Transparency } from "@/components/sections/transparency";
import { Workflow } from "@/components/sections/workflow";
import { JsonLd, breadcrumbSchema, webPageSchema } from "@/lib/seo/jsonld";
import { listWorkflowSteps } from "@/content/features";
import { findSection, getRequiredPage, pageMetadata } from "@/content/pages";
import { getSiteSettings, resolvePrimaryCta } from "@/content/site";

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata({
    slug: "how-it-works",
    path: "/how-it-works",
    fallbackTitle: "نحوه عملکرد سامانه",
  });
}

export default function HowItWorksPage() {
  const page = getRequiredPage("how-it-works");
  const steps = listWorkflowSteps();
  const settings = getSiteSettings();

  const intro = findSection(page, "intro");
  const workflow = findSection(page, "workflow");
  const transparency = findSection(page, "transparency");
  const ctaSection = findSection(page, "cta");
  const items = transparency?.items ?? [];
  const half = Math.ceil(items.length / 2);

  return (
    <>
      <PageHeader
        title={intro?.heading ?? page.title}
        description={intro?.subheading ?? page.seoDescription}
        eyebrow={intro?.eyebrow}
        breadcrumbs={[{ label: "نحوه عملکرد" }]}
      />

      <Workflow
        eyebrow={workflow?.eyebrow}
        heading={workflow?.heading ?? "گام‌های اجرایی"}
        subheading={workflow?.subheading}
        body={workflow?.body}
        steps={steps}
      />

      {transparency ? (
        <Transparency
          eyebrow={transparency.eyebrow}
          heading={transparency.heading ?? "مرز خودکار و انسانی"}
          subheading={transparency.subheading}
          automated={items.slice(0, half)}
          manual={items.slice(half)}
          note={transparency.body}
        />
      ) : null}

      <CtaBand
        heading={ctaSection?.heading ?? "پرسشی دربارهٔ فرایند دارید؟"}
        subheading={ctaSection?.subheading}
        cta={resolvePrimaryCta(settings.cta)}
      />

      <JsonLd
        data={webPageSchema({
          name: page.seoTitle ?? page.title,
          description: page.seoDescription ?? "",
          path: "/how-it-works",
        })}
      />
      <JsonLd data={breadcrumbSchema([{ name: "نحوه عملکرد", path: "/how-it-works" }])} />
    </>
  );
}
