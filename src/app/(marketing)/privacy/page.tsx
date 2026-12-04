import type { Metadata } from "next";

import { ContentPageView } from "@/components/pages/content-page";
import { getRequiredPage, pageMetadata } from "@/content/pages";
import { getSiteSettings, resolvePrimaryCta } from "@/content/site";

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata({
    slug: "privacy",
    path: "/privacy",
    fallbackTitle: "سیاست حریم خصوصی",
  });
}

export default async function PrivacyPage() {
  const [page, settings] = await Promise.all([
    getRequiredPage("privacy"),
    getSiteSettings(),
  ]);

  return (
    <ContentPageView
      page={page}
      breadcrumbs={[{ label: "حریم خصوصی" }]}
      cta={resolvePrimaryCta(settings.cta)}
      showUpdatedAt
    />
  );
}
