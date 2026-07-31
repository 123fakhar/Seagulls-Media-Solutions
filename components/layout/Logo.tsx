import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/lib/content/site";

type LogoProps = {
  className?: string;
  compact?: boolean;
};

export function Logo({ className, compact = false }: LogoProps) {
  const { logo, name, shortName } = siteConfig;

  return (
    <Link
      href="/"
      className={cn(
        "group inline-flex items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg-void rounded-sm",
        className,
      )}
      aria-label={`${name} — Home`}
    >
      <span className="relative flex shrink-0 items-center justify-center rounded-md bg-white/95 px-1.5 py-1 shadow-sm ring-1 ring-white/10 transition-transform duration-300 group-hover:scale-[1.02]">
        <Image
          src={logo.src}
          alt={logo.alt}
          width={logo.width}
          height={logo.height}
          className={cn(
            "h-auto w-auto object-contain",
            compact ? "h-7 max-w-[100px]" : "h-8 max-w-[120px] sm:h-9 sm:max-w-[140px]",
          )}
          priority
        />
      </span>
      {!compact && (
        <span className="font-display font-semibold tracking-tight text-ink-primary leading-none">
          <span className="hidden sm:inline">{shortName}</span>
          <span className="hidden lg:inline text-ink-muted font-medium ml-1.5 text-sm">
            Media Solutions
          </span>
          <span className="sm:hidden">{shortName}</span>
        </span>
      )}
    </Link>
  );
}

/** @deprecated Use site logo image via Logo component */
export function LogoMark({ className }: { className?: string }) {
  return (
    <Image
      src={siteConfig.logo.src}
      alt=""
      width={32}
      height={32}
      aria-hidden
      className={cn("h-8 w-8 object-contain", className)}
    />
  );
}
