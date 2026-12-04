import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { getNavigation } from "@/content/navigation";
import { getSiteSettings, resolvePrimaryCta } from "@/content/site";

/**
 * The public site is static: layout and content are plain modules, so every
 * route is prerendered at build time and served from the CDN/disk.
 */
export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const headerNav = getNavigation("HEADER");
  const footerNav = getNavigation("FOOTER");
  const settings = getSiteSettings();

  const cta = resolvePrimaryCta(settings.cta);

  return (
    <div className="flex min-h-dvh flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:start-3 focus:z-50 focus:rounded-lg focus:bg-navy-900 focus:px-4 focus:py-2 focus:text-sm focus:text-white"
      >
        پرش به محتوای اصلی
      </a>

      <Header nav={headerNav} cta={cta} />

      <main id="main-content" className="flex-1">
        {children}
      </main>

      <Footer nav={footerNav} settings={settings} />
    </div>
  );
}
