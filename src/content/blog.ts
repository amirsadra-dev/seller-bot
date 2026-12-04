import fs from "node:fs";
import path from "node:path";

export const blogCategories = [
  {
    slug: "process-guide",
    name: "راهنمای فرایند",
    description:
      "توضیح گام‌به‌گام چرخهٔ سفارش و نقش‌ها در فرایند واگذاری امتیاز تسهیلات.",
    order: 1,
  },
  {
    slug: "controls",
    name: "کنترل و مستندات",
    description: "دربارهٔ اعتبارسنجی داده، رسیدها و بازبینی مدیریتی.",
    order: 2,
  },
  {
    slug: "operations",
    name: "مدیریت عملیات",
    description: "ظرفیت، نرخ، گزارش‌گیری و نظم عملیاتی در یک شبکهٔ فروش.",
    order: 3,
  },
];

export type BlogPostMeta = {
  slug: string;
  title: string;
  excerpt: string;
  categorySlug: string;
  seoTitle: string;
  seoDescription: string;
  publishedAt: string;
  /** Posts marked as drafts are ignored by every public surface. */
  published: boolean;
};

/**
 * Article metadata lives here; the article bodies are Markdown files in
 * `src/content/blog/<slug>.md` so they can be edited without touching code.
 */
export const blogPosts: BlogPostMeta[] = [
  {
    slug: "what-is-credit-capacity-transfer",
    title: "انتقال امتیاز تسهیلات بانکی چیست و چه تفاوتی با وام معمول دارد؟",
    excerpt: "در فرایند واگذاری امتیاز، موضوع اصلی ظرفیت و شرایط یک طرف مقابل است، نه درخواست مستقیم وام. این نوشته مفهوم را بدون وعدهٔ مالی توضیح می‌دهد.",
    categorySlug: "process-guide",
    seoTitle: "انتقال امتیاز تسهیلات بانکی چیست؟",
    seoDescription: "توضیح مفهوم انتقال امتیاز تسهیلات بانکی، تفاوت آن با درخواست وام و نقش ظرفیت و شرایط در این فرایند — بدون وعدهٔ تأیید یا تضمین.",
    publishedAt: "2026-11-10T09:00:00.000Z",
    published: true,
  },
  {
    slug: "why-receipt-review-matters",
    title: "چرا بازبینی رسید در فرایند واگذاری اهمیت دارد؟",
    excerpt: "رسید بدون بررسی، فقط یک تصویر است. در این نوشته سه لایهٔ کنترلی توضیح داده می‌شود که رسید را به مدرک قابل اتکا تبدیل می‌کند.",
    categorySlug: "controls",
    seoTitle: "اهمیت بازبینی رسید در فرایند واگذاری",
    seoDescription: "سه لایهٔ کنترلی برای رسیدها: بررسی فایل، تشخیص تکرار و بازبینی انسانی؛ و اینکه چرا تأیید خودکار کافی نیست.",
    publishedAt: "2026-11-18T09:00:00.000Z",
    published: true,
  },
  {
    slug: "managing-seller-capacity-and-rate",
    title: "مدیریت ظرفیت و نرخ فروشنده: از سقف هفتگی تا تخصیص درست",
    excerpt: "ظرفیت بدون نرخ، عدد بی‌معنی است و نرخ بدون ظرفیت، وعدهٔ توخالی. این نوشته رابطهٔ این دو و چند قاعدهٔ ساده برای جلوگیری از بیش‌تخصیص را توضیح می‌دهد.",
    categorySlug: "operations",
    seoTitle: "مدیریت ظرفیت و نرخ فروشنده",
    seoDescription: "چگونه سقف ظرفیت هفتگی، نرخ کارمزد و وضعیت سفارش‌های باز را کنار هم بگذاریم تا تخصیص سفارش واقعی بماند.",
    publishedAt: "2026-11-25T09:00:00.000Z",
    published: true,
  },
];

const bodyCache = new Map<string, string>();

function readBody(slug: string): string {
  const cached = bodyCache.get(slug);
  if (cached !== undefined) return cached;

  const file = path.join(process.cwd(), "src", "content", "blog", `${slug}.md`);
  const body = fs.readFileSync(file, "utf8");
  bodyCache.set(slug, body);
  return body;
}

export type BlogCategoryView = {
  id: string;
  slug: string;
  name: string;
  description: string | null;
  postCount: number;
};

export type BlogPostSummary = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  publishedAt: Date | null;
  readingMinutes: number;
  category: { slug: string; name: string } | null;
};

export type BlogPostDetail = BlogPostSummary & {
  content: string;
  seoTitle: string | null;
  seoDescription: string | null;
  updatedAt: Date;
};

function categoryOf(slug: string): { slug: string; name: string } | null {
  const category = blogCategories.find((item) => item.slug === slug);
  return category ? { slug: category.slug, name: category.name } : null;
}

function toSummary(post: BlogPostMeta, content: string): BlogPostSummary {
  return {
    id: post.slug,
    slug: post.slug,
    title: post.title,
    excerpt: post.excerpt,
    publishedAt: post.publishedAt ? new Date(post.publishedAt) : null,
    readingMinutes: Math.max(1, Math.ceil(content.trim().split(/\s+/).length / 200)),
    category: categoryOf(post.categorySlug),
  };
}

function publishedPosts(): BlogPostMeta[] {
  return blogPosts
    .filter((post) => post.published)
    .sort((a, b) => (a.publishedAt < b.publishedAt ? 1 : -1));
}

export function listPublishedPosts(options?: {
  categorySlug?: string;
  limit?: number;
  excludeSlug?: string;
}): BlogPostSummary[] {
  let posts = publishedPosts();

  if (options?.categorySlug) {
    posts = posts.filter((post) => post.categorySlug === options.categorySlug);
  }
  if (options?.excludeSlug) {
    posts = posts.filter((post) => post.slug !== options.excludeSlug);
  }
  if (options?.limit) posts = posts.slice(0, options.limit);

  return posts.map((post) => toSummary(post, readBody(post.slug)));
}

export function getPublishedPost(slug: string): BlogPostDetail | null {
  const post = publishedPosts().find((item) => item.slug === slug);
  if (!post) return null;

  const content = readBody(post.slug);

  return {
    ...toSummary(post, content),
    content,
    seoTitle: post.seoTitle || null,
    seoDescription: post.seoDescription || null,
    updatedAt: new Date(post.publishedAt),
  };
}

export function listCategories(): BlogCategoryView[] {
  return [...blogCategories]
    .sort((a, b) => a.order - b.order)
    .map((category) => ({
      id: category.slug,
      slug: category.slug,
      name: category.name,
      description: category.description ?? null,
      postCount: publishedPosts().filter((post) => post.categorySlug === category.slug).length,
    }));
}

export function listPublishedPostSlugs(): Array<{ slug: string; updatedAt: Date }> {
  return publishedPosts().map((post) => ({
    slug: post.slug,
    updatedAt: new Date(post.publishedAt),
  }));
}
