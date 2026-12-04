import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils/cn";

export const buttonVariants = cva(
  "group/button inline-flex select-none items-center justify-center gap-2 rounded-xs font-semibold transition-[background-color,border-color,color,box-shadow] duration-200 disabled:pointer-events-none disabled:opacity-55 focus-visible:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-seal-600",
  {
    variants: {
      variant: {
        /* The primary action reads as an approval stamp: solid ink on paper. */
        primary:
          "bg-ink-950 text-paper shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] hover:bg-ink-800",
        navy: "bg-ink-800 text-paper hover:bg-ink-700",
        outline:
          "border border-line-strong bg-sheet text-ink-900 hover:border-ink-900/45 hover:bg-white",
        ghost: "text-ink-700 hover:bg-ink-900/[0.055] hover:text-ink-900",
        danger: "bg-rust-700 text-white hover:bg-rust-600",
        onNavy:
          "border border-white/20 bg-transparent text-paper hover:border-white/45 hover:bg-white/[0.07]",
        paper:
          "bg-paper text-ink-950 shadow-[inset_0_-1px_0_rgba(10,20,17,0.18)] hover:bg-white",
      },
      size: {
        sm: "h-8 px-3 text-[0.75rem]",
        md: "h-10 px-4 text-[0.8125rem]",
        lg: "h-12 px-6 text-[0.875rem]",
        icon: "size-9",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  },
);

type ButtonProps = ComponentProps<"button"> & VariantProps<typeof buttonVariants>;

export function Button({ className, variant, size, type = "button", ...props }: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  );
}

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  className?: string;
  variant?: ButtonProps["variant"];
  size?: ButtonProps["size"];
  external?: boolean;
  prefetch?: boolean;
  "aria-label"?: string;
};

export function ButtonLink({
  href,
  children,
  className,
  variant,
  size,
  external = false,
  prefetch,
  ...rest
}: ButtonLinkProps) {
  const classes = cn(buttonVariants({ variant, size }), className);

  if (external) {
    return (
      <a
        href={href}
        className={classes}
        target="_blank"
        rel="noopener noreferrer"
        {...rest}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} prefetch={prefetch} {...rest}>
      {children}
    </Link>
  );
}
