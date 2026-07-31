import Link from "next/link";
import { forwardRef } from "react";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "ghost" | "outline";
type ButtonSize = "sm" | "md" | "lg";

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-brand-accent text-brand-primary hover:bg-brand-accent-dark hover:-translate-y-px focus-visible:ring-brand-accent/50",
  secondary:
    "bg-brand-primary text-ink-primary border border-brand-primary hover:bg-brand-primary/90 hover:-translate-y-px",
  ghost: "text-ink-primary hover:bg-white/5",
  outline:
    "border border-line-hairline text-ink-primary hover:border-brand-accent/50 hover:-translate-y-px",
};

const variantStylesLight: Record<ButtonVariant, string> = {
  primary:
    "bg-brand-accent text-brand-primary hover:bg-brand-accent-dark hover:-translate-y-px focus-visible:ring-brand-accent/50",
  secondary:
    "bg-transparent text-brand-primary border border-brand-primary hover:bg-brand-primary/5 hover:-translate-y-px",
  ghost: "text-ink-primary-dark hover:bg-brand-primary/5",
  outline:
    "border border-brand-primary/25 text-brand-primary hover:border-brand-accent hover:-translate-y-px",
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "h-9 px-4 text-sm",
  md: "h-11 px-6 text-sm",
  lg: "h-12 px-8 text-base",
};

type BaseProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: React.ReactNode;
  light?: boolean;
};

type ButtonAsButton = BaseProps &
  React.ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };

type ButtonAsLink = BaseProps &
  Omit<React.ComponentProps<typeof Link>, "className"> & {
    href: string;
    external?: boolean;
  };

export type ButtonProps = ButtonAsButton | ButtonAsLink;

export const Button = forwardRef<
  HTMLButtonElement | HTMLAnchorElement,
  ButtonProps
>(function Button(
  {
    variant = "primary",
    size = "md",
    className,
    children,
    light = false,
    ...props
  },
  ref,
) {
  const styles = light ? variantStylesLight : variantStyles;

  const classes = cn(
    "inline-flex items-center justify-center gap-2 rounded-md font-medium",
    "transition-all duration-200 ease-[cubic-bezier(0.25,0.1,0.25,1)]",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-bg-void disabled:pointer-events-none disabled:opacity-50",
    styles[variant],
    sizeStyles[size],
    className,
  );

  if ("href" in props && props.href) {
    const { href, external, ...linkProps } = props as ButtonAsLink;
    if (external) {
      return (
        <a
          ref={ref as React.Ref<HTMLAnchorElement>}
          href={href}
          className={classes}
          target="_blank"
          rel="noopener noreferrer"
          {...linkProps}
        >
          {children}
        </a>
      );
    }
    return (
      <Link
        ref={ref as React.Ref<HTMLAnchorElement>}
        href={href}
        className={classes}
        {...linkProps}
      >
        {children}
      </Link>
    );
  }

  const buttonProps = props as ButtonAsButton;
  return (
    <button
      ref={ref as React.Ref<HTMLButtonElement>}
      className={classes}
      type={buttonProps.type ?? "button"}
      {...buttonProps}
    >
      {children}
    </button>
  );
});
