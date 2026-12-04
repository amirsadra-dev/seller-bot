import Link from "next/link";
import { ArrowLeft, Clock } from "lucide-react";

import { formatPersianDate, toPersianDigits } from "@/lib/utils/format";
import type { BlogPostSummary } from "@/content/blog";

export function BlogCard({ post }: { post: BlogPostSummary }) {
  return (
    <article className="group relative flex h-full flex-col border-t border-line-strong pt-4">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[0.625rem] text-ink-400">
        {post.category ? (
          <span className="border border-seal-200 bg-seal-50 px-1.5 py-0.5 font-medium text-seal-700">
            {post.category.name}
          </span>
        ) : null}
        {post.publishedAt ? (
          <time dateTime={post.publishedAt.toISOString()}>
            {formatPersianDate(post.publishedAt)}
          </time>
        ) : null}
        <span className="ms-auto inline-flex items-center gap-1">
          <Clock className="size-3" aria-hidden="true" />
          {toPersianDigits(post.readingMinutes)} دقیقه
        </span>
      </div>

      <h3 className="mt-3 text-[1rem] font-bold leading-7 text-balance text-ink-950">
        <Link
          href={`/blog/${post.slug}`}
          className="transition-colors before:absolute before:inset-0 group-hover:text-seal-700"
        >
          {post.title}
        </Link>
      </h3>

      <p className="mt-2 flex-1 text-[0.8125rem] leading-7 text-ink-500">
        {post.excerpt}
      </p>

      <span className="mt-4 inline-flex items-center gap-1.5 text-[0.6875rem] font-semibold text-seal-700">
        ادامهٔ مطلب
        <ArrowLeft
          className="size-3.5 transition-transform duration-200 group-hover:-translate-x-0.5"
          aria-hidden="true"
        />
      </span>
    </article>
  );
}
