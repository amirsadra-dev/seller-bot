"use client";

import { ArrowLeft, Clock } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

import type { BlogCategoryView, BlogPostSummary } from "@/content/blog";
import { formatPersianDate, toPersianDigits } from "@/lib/utils/format";

/**
 * Category filtering is a client-side convenience so the listing itself can be
 * fully static: every post is present in the server-rendered HTML and the
 * filter only hides entries in the browser.
 */
export function BlogListing({
  posts,
  categories,
}: {
  posts: BlogPostSummary[];
  categories: BlogCategoryView[];
}) {
  const [active, setActive] = useState<string | null>(null);

  const visible = active ? posts.filter((post) => post.category?.slug === active) : posts;

  return (
    <div>
      <div className="flex flex-col gap-4 border-b border-line-strong pb-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-[0.5625rem] font-semibold text-ink-400">فهرست مطالب</p>
          <p className="mt-1 text-[0.75rem] text-ink-500">
            {toPersianDigits(String(visible.length))} مطلب در دسترس
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="فیلتر دسته‌بندی">
          <button
            type="button"
            onClick={() => setActive(null)}
            aria-pressed={!active}
            className={`border px-3 py-1.5 text-[0.6875rem] font-medium transition-colors ${
              !active
                ? "border-ink-950 bg-ink-950 text-paper"
                : "border-line-strong bg-sheet text-ink-600 hover:border-ink-900/40 hover:text-ink-950"
            }`}
          >
            همهٔ مطالب
          </button>
          {categories.map((category) => {
            const isActive = active === category.slug;
            return (
              <button
                key={category.id}
                type="button"
                onClick={() => setActive(category.slug)}
                aria-pressed={isActive}
                className={`inline-flex items-center gap-1.5 border px-3 py-1.5 text-[0.6875rem] font-medium transition-colors ${
                  isActive
                    ? "border-ink-950 bg-ink-950 text-paper"
                    : "border-line-strong bg-sheet text-ink-600 hover:border-ink-900/40 hover:text-ink-950"
                }`}
              >
                {category.name}
                <span
                  className={`text-[0.5625rem] tabular-nums ${
                    isActive ? "text-brass-300" : "text-ink-400"
                  }`}
                >
                  {toPersianDigits(String(category.postCount))}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {visible.length === 0 ? (
        <p className="mt-10 border border-dashed border-line-strong bg-sheet p-8 text-center text-sm text-ink-500">
          مطلبی در این دسته منتشر نشده است.
        </p>
      ) : (
        <ul className="mt-2">
          {visible.map((post, index) => (
            <li key={post.id}>
              <article className="group relative grid gap-3 border-b border-line py-6 transition-colors sm:grid-cols-[2rem_9rem_1fr] sm:gap-6 sm:py-7">
                <span
                  aria-hidden="true"
                  className="hidden text-[0.625rem] font-bold text-ink-300 tabular-nums sm:block"
                >
                  {toPersianDigits(String(index + 1).padStart(2, "0"))}
                </span>

                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 sm:flex-col sm:items-start sm:gap-1.5">
                  {post.category ? (
                    <span className="border border-seal-200 bg-seal-50 px-1.5 py-0.5 text-[0.5625rem] font-medium text-seal-700">
                      {post.category.name}
                    </span>
                  ) : null}
                  {post.publishedAt ? (
                    <time
                      dateTime={post.publishedAt.toISOString()}
                      className="text-[0.625rem] text-ink-400"
                    >
                      {formatPersianDate(post.publishedAt)}
                    </time>
                  ) : null}
                </div>

                <div>
                  <h3 className="text-[1.0625rem] font-bold leading-8 text-balance text-ink-950 transition-colors group-hover:text-seal-700 sm:text-[1.125rem]">
                    <Link
                      href={`/blog/${post.slug}`}
                      className="before:absolute before:inset-0"
                    >
                      {post.title}
                    </Link>
                  </h3>
                  <p className="mt-1.5 max-w-2xl text-[0.8125rem] leading-7 text-ink-500">
                    {post.excerpt}
                  </p>
                  <div className="mt-3 flex items-center gap-4 text-[0.625rem] text-ink-400">
                    <span className="inline-flex items-center gap-1">
                      <Clock className="size-3" aria-hidden="true" />
                      {toPersianDigits(post.readingMinutes)} دقیقه مطالعه
                    </span>
                    <span className="inline-flex items-center gap-1 font-semibold text-seal-700">
                      ادامهٔ مطلب
                      <ArrowLeft
                        className="size-3 transition-transform duration-200 group-hover:-translate-x-0.5"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </div>
              </article>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
