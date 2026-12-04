import type { Metadata } from "next";

import { ContentPageView } from "@/components/pages/content-page";
import { getRequiredPage, pageMetadata } from "@/content/pages";
import { getSiteSettings, resolvePrimaryCta } from "@/content/site";

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata({
    slug: "terms",
    path: "/terms",
    fallbackTitle: "شرایط استفاده",
  });
}

export default async function TermsPage() {
  const [page, settings] = await Promise.all([
    getRequiredPage("terms"),
    getSiteSettings(),
  ]);

  return (
    <ContentPageView
      page={page}
      breadcrumbs={[{ label: "شرایط استفاده" }]}
      cta={resolvePrimaryCta(settings.cta)}
      showUpdatedAt
    />
  );
}
