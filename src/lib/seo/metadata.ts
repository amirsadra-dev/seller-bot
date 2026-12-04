import type { Metadata } from "next";

export const SITE_NAME = "Seller Bot";
export const SITE_NAME_FA = "سلر بات";
export const DEFAULT_DESCRIPTION =
  "سامانه مدیریت فروشندگان و معاملات امتیاز تسهیلات بانکی؛ ثبت و پیگیری سفارش‌ها، مدیریت ظرفیت و نرخ، و بررسی مستندات با نظارت مدیریتی.";

export function getBaseUrl(): string {
  const raw = process.env.SITE_URL?.trim();
  if (!raw) return "http://localhost:3000";
  try {
    const url = new URL(raw);
    return url.toString().replace(/\/+$/, "");
  } catch {
    return "http://localhost:3000";
  }
}

export function absoluteUrl(path = "/"): string {
  const base = getBaseUrl();
  if (!path.startsWith("/")) return `${base}/${path}`;
  return `${base}${path}`;
}

type MetadataInput = {
  title: string;
  description?: string | null;
  path: string;
  noIndex?: boolean;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  image?: string | null;
  keywords?: string[];
};

export function buildMetadata({
  title,
  description,
  path,
  noIndex = false,
  type = "website",
  publishedTime,
  modifiedTime,
  image,
  keywords,
}: MetadataInput): Metadata {
  const url = absoluteUrl(path);
  const resolvedDescription = description?.trim() || DEFAULT_DESCRIPTION;
  const ogImage = image ? absoluteUrl(image) : absoluteUrl("/opengraph-image");

  return {
    title,
    description: resolvedDescription,
    keywords,
    alternates: {
      canonical: url,
    },
    robots: noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true },
    openGraph: {
      type,
      url,
      siteName: SITE_NAME,
      title,
      description: resolvedDescription,
      locale: "fa_IR",
      images: [{ url: ogImage, width: 1200, height: 630, alt: title }],
      ...(publishedTime ? { publishedTime } : {}),
      ...(modifiedTime ? { modifiedTime } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: resolvedDescription,
      images: [ogImage],
    },
  };
}
