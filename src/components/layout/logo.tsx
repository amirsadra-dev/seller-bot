import Link from "next/link";

import { cn } from "@/lib/utils/cn";

/**
 * The mark is an open operations ledger: two ruled pages, a central spine and
 * one brass entry. It reads at 20px and carries the brand's material language
 * without a generic arrow or abstract gradient glyph.
 */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      aria-hidden="true"
      focusable="false"
      className={cn("size-9 shrink-0", className)}
    >
      <rect width="40" height="40" rx="2" fill="#0a1411" />
      <rect
        x="0.5"
        y="0.5"
        width="39"
        height="39"
        rx="1.5"
        fill="none"
        stroke="rgba(250,249,243,0.16)"
      />

      {/* Two ledger pages. */}
      <path
        d="M8.5 12.2c3.7-1.4 7.2-1.4 10.8 0v16.2c-3.6-1.4-7.1-1.4-10.8 0V12.2Z"
        fill="#faf9f3"
      />
      <path
        d="M31.5 12.2c-3.7-1.4-7.2-1.4-10.8 0v16.2c3.6-1.4 7.1-1.4 10.8 0V12.2Z"
        fill="#e9e8dc"
      />
      <path d="M20.5 12.6v15.4" stroke="#93a69a" strokeWidth="0.8" />

      {/* Ruled entries. */}
      <path
        d="M11.6 17.4h5M11.6 21h3.4M24 17.4h5M24 21h3.4"
        stroke="#155066"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
      <path d="M11.6 24.4h5" stroke="#82622f" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M24 24.4h4" stroke="#bdbead" strokeWidth="1" strokeLinecap="round" />

      {/* Brass entry. */}
      <rect x="24" y="23.4" width="2.4" height="2.4" fill="#b6955c" />
    </svg>
  );
}

export function Logo({
  tone = "light",
  label = "Seller Bot",
  href = "/",
}: {
  tone?: "light" | "dark";
  label?: string;
  href?: string;
}) {
  return (
    <Link
      href={href}
      aria-label={`${label} — خانه`}
      className="group inline-flex items-center gap-2.5 rounded-xs focus-visible:outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-seal-600"
    >
      <LogoMark className="size-9" />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "text-[1.0625rem] font-extrabold tracking-[-0.035em]",
            tone === "dark" ? "text-paper" : "text-ink-950",
          )}
          dir="ltr"
        >
          Seller
          <span className={tone === "dark" ? "text-brass-300" : "text-brass-600"}>
            Bot
          </span>
        </span>
        <span
          className={cn(
            "mt-1.5 text-[0.5625rem] font-medium tracking-[0.01em]",
            tone === "dark" ? "text-paper/40" : "text-ink-400",
          )}
        >
          سامانهٔ عملیات تسهیلات بانکی
        </span>
      </span>
    </Link>
  );
}
