"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";

type AnimatedLinkProps = {
  href: string;
  children: React.ReactNode;
  className?: string;
  external?: boolean;
};

/** Inline link with classical gold underline on hover */
export function AnimatedLink({
  href,
  children,
  className,
  external,
}: AnimatedLinkProps) {
  const classes = cn(
    "relative inline-block text-sm text-ink-muted transition-colors duration-200",
    "hover:text-brand-accent",
    "focus-visible:outline-none focus-visible:text-brand-accent",
    "after:absolute after:bottom-0 after:left-1/2 after:h-px after:w-full",
    "after:-translate-x-1/2 after:origin-center after:scale-x-0 after:bg-brand-accent",
    "after:transition-transform after:duration-200 after:ease-out",
    "hover:after:scale-x-100 focus-visible:after:scale-x-100",
    className,
  );

  if (external) {
    return (
      <a
        href={href}
        className={classes}
        target="_blank"
        rel="noopener noreferrer"
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}
