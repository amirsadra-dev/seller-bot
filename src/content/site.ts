/**
 * Brand, contact and call-to-action configuration.
 *
 * These are the only places where public-facing identity values live. Values
 * that are genuinely unknown (phone, address, socials, bot URL) stay null and
 * are hidden in the UI instead of being invented.
 */

export const siteSettingsDefaults = {
  identity: {
    name: "Seller Bot",
    nameLatin: "Seller Bot",
    tagline: "سامانه مدیریت فروشندگان و معاملات امتیاز تسهیلات بانکی",
    shortDescription:
      "بستری برای مدیریت فروشندگان، ثبت و پیگیری سفارش‌ها و بررسی مستندات در فرایند واگذاری امتیاز تسهیلات بانکی؛ با گردش کاری ساختاریافته و نظارت مدیریتی.",
  },
  contact: {
    email: null as string | null,
    phone: null as string | null,
    address: null as string | null,
    hours: null as string | null,
    socials: [] as Array<{ label: string; url: string }>,
  },
  cta: {
    primaryLabel: "شروع گفتگو",
    secondaryLabel: "مشاهده نحوه عملکرد",
    contactLabel: "تماس با ما",
    botUrl: null as string | null,
  },
  footer: {
    note: null as string | null,
    legalNote:
      "این وب‌سایت برای معرفی سامانه و اطلاع‌رسانی ساخته شده است و جایگزین پنل عملیاتی، مشاورهٔ مالی یا تعهد بانکی نیست.",
  },
};

export const seoDefaults = {
  siteName: "Seller Bot",
  titleTemplate: "%s | Seller Bot",
  defaultDescription:
    "سامانه مدیریت فروشندگان و معاملات امتیاز تسهیلات بانکی؛ ثبت و پیگیری سفارش‌ها، مدیریت ظرفیت و نرخ، و بررسی مستندات با نظارت مدیریتی.",
  twitterHandle: null as string | null,
};

export type SiteIdentity = (typeof siteSettingsDefaults)["identity"];
export type SiteContact = (typeof siteSettingsDefaults)["contact"];
export type SiteCta = (typeof siteSettingsDefaults)["cta"];
export type SiteFooter = (typeof siteSettingsDefaults)["footer"];

export type SiteSettings = {
  identity: SiteIdentity;
  contact: SiteContact;
  cta: SiteCta & { botUrl: string | null };
  footer: SiteFooter;
};

/** Only http(s) destinations are ever placed in an anchor element. */
function safeExternalUrl(value: string | null | undefined): string | null {
  if (!value) return null;
  try {
    const url = new URL(value);
    if (url.protocol !== "https:" && url.protocol !== "http:") return null;
    return url.toString();
  } catch {
    return null;
  }
}

export function getSiteSettings(): SiteSettings {
  const { identity, contact, cta, footer } = siteSettingsDefaults;

  return {
    identity,
    contact: {
      ...contact,
      socials: contact.socials
        .map((item) => ({ label: item.label, url: safeExternalUrl(item.url) }))
        .filter((item): item is { label: string; url: string } => Boolean(item.url)),
    },
    cta: {
      ...cta,
      botUrl: safeExternalUrl(cta.botUrl) ?? safeExternalUrl(process.env.BALE_BOT_URL),
    },
    footer,
  };
}

/**
 * The primary CTA only points at the bot when a real destination is configured.
 * Otherwise the visitor gets a plain contact path instead of a dead link.
 */
export function resolvePrimaryCta(
  cta: SiteCta & { botUrl: string | null },
): { href: string; label: string; external: boolean } {
  if (cta.botUrl) {
    return { href: cta.botUrl, label: cta.primaryLabel, external: true };
  }
  return { href: "/contact", label: cta.contactLabel, external: false };
}
