import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CalendarDays, Clock } from "lucide-react";

import { BlogCard } from "@/components/blog/blog-card";
import { PageHeader } from "@/components/layout/page-header";
import { CtaBand } from "@/components/sections/cta-band";
import { Markdown } from "@/components/ui/markdown";
import { articleSchema, breadcrumbSchema, JsonLd } from "@/lib/seo/jsonld";
import { buildMetadata } from "@/lib/seo/metadata";
import { formatPersianDate, toIsoDate, toPersianDigits } from "@/lib/utils/format";
import {
  getPublishedPost,
  listPublishedPostSlugs,
  listPublishedPosts,
} from "@/content/blog";
import { getSiteSettings, resolvePrimaryCta } from "@/content/site";

/** Blog articles are fully static; unknown slugs return the 404 page. */
export const dynamicParams = false;

export function generateStaticParams() {
  return listPublishedPostSlugs().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPublishedPost(slug);

  if (!post) {
    return buildMetadata({
      title: "مطلب یافت نشد",
      path: `/blog/${slug}`,
      noIndex: true,
    });
  }

  return buildMetadata({
    title: post.seoTitle ?? post.title,
    description: post.seoDescription ?? post.excerpt,
    path: `/blog/${post.slug}`,
    type: "article",
    publishedTime: post.publishedAt ? toIsoDate(post.publishedAt) : undefined,
    modifiedTime: toIsoDate(post.updatedAt),
  });
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPublishedPost(slug);

  if (!post) notFound();

  const related = listPublishedPosts({ limit: 3, excludeSlug: slug });
  const settings = getSiteSettings();

  return (
    <>
      <PageHeader
        title={post.title}
        description={post.excerpt}
        eyebrow={post.category?.name}
        breadcrumbs={[{ label: "مقالات", href: "/blog" }, { label: post.title }]}
      />

      <article className="py-12 lg:py-16">
        <div className="container-page">
          <div className="mx-auto max-w-3xl">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-y border-line py-3 text-[0.75rem] text-ink-500">
              {post.publishedAt ? (
                <span className="inline-flex items-center gap-1.5">
                  <CalendarDays className="size-3.5" aria-hidden="true" />
                  <time dateTime={toIsoDate(post.publishedAt)}>
                    {formatPersianDate(post.publishedAt)}
                  </time>
                </span>
              ) : null}
              <span className="inline-flex items-center gap-1.5">
                <Clock className="size-3.5" aria-hidden="true" />
                {toPersianDigits(post.readingMinutes)} دقیقه مطالعه
              </span>
              {post.category ? (
                <span className="border border-seal-200 bg-seal-50 px-2 py-0.5 text-[0.6875rem] font-medium text-seal-700">
                  {post.category.name}
                </span>
              ) : null}
            </div>

            <Markdown content={post.content} className="mt-8" />

            <p className="mt-12 border-s-2 border-line-strong bg-sheet py-3 pe-4 ps-4 text-[0.75rem] leading-7 text-ink-500">
              این مطلب برای آشنایی با فرایند و کنترل‌های آن نوشته شده است و توصیهٔ
              مالی، حقوقی یا تعهد بانکی محسوب نمی‌شود.
            </p>
          </div>
        </div>
      </article>

      {related.length > 0 ? (
        <section className="border-t border-line bg-paper py-14 lg:py-18">
          <div className="container-page">
            <h2 className="text-lg font-extrabold text-ink-950">مطالب مرتبط</h2>
            <ul className="mt-6 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <li key={item.id}>
                  <BlogCard post={item} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      <CtaBand
        heading="برای آشنایی با فرایند کار سامانه"
        subheading="می‌توانید درخواست ارتباط بفرستید یا صفحهٔ نحوه عملکرد را ببینید."
        cta={resolvePrimaryCta(settings.cta)}
      />

      <JsonLd
        data={articleSchema({
          headline: post.title,
          description: post.seoDescription ?? post.excerpt,
          path: `/blog/${post.slug}`,
          publishedTime: post.publishedAt ? toIsoDate(post.publishedAt) : toIsoDate(post.updatedAt),
          modifiedTime: toIsoDate(post.updatedAt),
        })}
      />
      <JsonLd
        data={breadcrumbSchema([
          { name: "مقالات", path: "/blog" },
          { name: post.title, path: `/blog/${post.slug}` },
        ])}
      />
    </>
  );
}
