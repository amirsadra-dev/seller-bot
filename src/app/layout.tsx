import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";

import "./globals.css";
import { JsonLd, organizationSchema, websiteSchema } from "@/lib/seo/jsonld";
import {
  DEFAULT_DESCRIPTION,
  getBaseUrl,
  SITE_NAME,
} from "@/lib/seo/metadata";

const yekanBakh = localFont({
  src: "../assets/fonts/YekanBakh-VF.woff2",
  variable: "--font-yekan-bakh",
  weight: "100 900",
  display: "swap",
  preload: true,
  fallback: ["system-ui", "Tahoma", "sans-serif"],
});

export const metadata: Metadata = {
  metadataBase: new URL(getBaseUrl()),
  title: {
    default: `${SITE_NAME} | مدیریت معاملات امتیاز و تسهیلات بانکی`,
    template: `%s | ${SITE_NAME}`,
  },
  description: DEFAULT_DESCRIPTION,
  applicationName: SITE_NAME,
  authors: [{ name: SITE_NAME }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    locale: "fa_IR",
    title: `${SITE_NAME} | مدیریت معاملات امتیاز و تسهیلات بانکی`,
    description: DEFAULT_DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION || undefined,
    other: process.env.BING_SITE_VERIFICATION
      ? { "msvalidate.01": process.env.BING_SITE_VERIFICATION }
      : undefined,
  },
  formatDetection: { telephone: false, address: false, email: false },
};

export const viewport: Viewport = {
  themeColor: "#0a1411",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fa" dir="rtl" className={yekanBakh.variable}>
      <body className="min-h-dvh bg-paper font-sans text-ink-900 antialiased">
        <noscript>
          <style>{`.reveal{opacity:1 !important;transform:none !important}`}</style>
        </noscript>
        {children}
        <JsonLd data={organizationSchema()} />
        <JsonLd data={websiteSchema()} />
      </body>
    </html>
  );
}
