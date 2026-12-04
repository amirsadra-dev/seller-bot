export type NavLocation = "HEADER" | "FOOTER";

export type NavigationLink = {
  id: string;
  label: string;
  href: string;
  isExternal: boolean;
};

const navigation: Array<{
  label: string;
  href: string;
  location: "HEADER" | "FOOTER";
  order: number;
}> = [
  { label: "خانه", href: "/", location: "HEADER", order: 1 },
  { label: "امکانات", href: "/features", location: "HEADER", order: 2 },
  { label: "نحوه عملکرد", href: "/how-it-works", location: "HEADER", order: 3 },
  { label: "درباره ما", href: "/about", location: "HEADER", order: 4 },
  { label: "مقالات", href: "/blog", location: "HEADER", order: 5 },
  { label: "سؤالات متداول", href: "/faq", location: "HEADER", order: 6 },
  { label: "تماس با ما", href: "/contact", location: "HEADER", order: 7 },

  { label: "امکانات", href: "/features", location: "FOOTER", order: 1 },
  { label: "نحوه عملکرد", href: "/how-it-works", location: "FOOTER", order: 2 },
  { label: "درباره ما", href: "/about", location: "FOOTER", order: 3 },
  { label: "مقالات", href: "/blog", location: "FOOTER", order: 4 },
  { label: "سؤالات متداول", href: "/faq", location: "FOOTER", order: 5 },
  { label: "حریم خصوصی", href: "/privacy", location: "FOOTER", order: 6 },
  { label: "شرایط استفاده", href: "/terms", location: "FOOTER", order: 7 },
];

export function getNavigation(location: NavLocation): NavigationLink[] {
  return navigation
    .filter((item) => item.location === location)
    .sort((a, b) => a.order - b.order)
    .map((item) => ({
      id: `${location.toLowerCase()}-${item.order}`,
      label: item.label,
      href: item.href,
      isExternal: /^https?:\/\//.test(item.href),
    }));
}
