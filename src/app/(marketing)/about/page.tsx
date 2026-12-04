import type { Metadata } from "next";

import { ContentPageView } from "@/components/pages/content-page";
import { getRequiredPage, pageMetadata } from "@/content/pages";
import { getSiteSettings, resolvePrimaryCta } from "@/content/site";

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata({
    slug: "about",
    path: "/about",
    fallbackTitle: "درباره سامانه",
  });
}

export default async function AboutPage() {
  const [page, settings] = await Promise.all([
    getRequiredPage("about"),
    getSiteSettings(),
  ]);

  return (
    <ContentPageView
      page={page}
      breadcrumbs={[{ label: "درباره ما" }]}
      cta={resolvePrimaryCta(settings.cta)}
    />
  );
}
