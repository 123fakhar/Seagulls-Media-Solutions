import { cn } from "@/lib/utils";

type SectionHeaderProps = {
  eyebrow: string;
  headline: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
};

export function SectionHeader({
  eyebrow,
  headline,
  description,
  align = "left",
  className,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        align === "center" && "text-center mx-auto",
        className,
      )}
    >
      <p className="text-eyebrow mb-3">{eyebrow}</p>
      <h2
        className={cn(
          "font-display text-3xl md:text-4xl lg:text-[2.75rem] font-semibold tracking-tight text-ink-primary",
          align === "center" && "max-w-3xl mx-auto",
        )}
      >
        {headline}
      </h2>
      {description && (
        <p
          className={cn(
            "mt-4 text-ink-muted text-base md:text-lg leading-relaxed",
            align === "center" ? "max-w-2xl mx-auto" : "max-w-2xl",
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
