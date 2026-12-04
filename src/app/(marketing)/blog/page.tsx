import type { Metadata } from "next";

import { BlogListing } from "@/components/blog/blog-listing";
import { PageHeader } from "@/components/layout/page-header";
import { JsonLd, breadcrumbSchema, webPageSchema } from "@/lib/seo/jsonld";
import { listCategories, listPublishedPosts } from "@/content/blog";
import { findSection, getRequiredPage, pageMetadata } from "@/content/pages";

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata({
    slug: "blog",
    path: "/blog",
    fallbackTitle: "مقالات و راهنماها",
  });
}

export default function BlogIndexPage() {
  const page = getRequiredPage("blog");
  const categories = listCategories();
  const posts = listPublishedPosts();
  const intro = findSection(page, "intro");

  return (
    <>
      <PageHeader
        title={intro?.heading ?? page.title}
        description={intro?.subheading ?? page.seoDescription}
        eyebrow={intro?.eyebrow}
        breadcrumbs={[{ label: "مقالات" }]}
      />

      <section className="section-y">
        <div className="container-page">
          <BlogListing posts={posts} categories={categories} />
        </div>
      </section>

      <JsonLd
        data={webPageSchema({
          name: page.seoTitle ?? page.title,
          description: page.seoDescription ?? "",
          path: "/blog",
        })}
      />
      <JsonLd data={breadcrumbSchema([{ name: "مقالات", path: "/blog" }])} />
    </>
  );
}
