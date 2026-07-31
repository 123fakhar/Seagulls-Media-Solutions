import { cn } from "@/lib/utils";

type RoleCardProps = {
  monogram: string;
  title: string;
  description: string;
  className?: string;
};

export function RoleCard({
  monogram,
  title,
  description,
  className,
}: RoleCardProps) {
  return (
    <div className={cn("surface-card p-6 md:p-8", className)}>
      <div
        className="flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-brand-primary/25 to-brand-accent/15 font-display font-bold text-brand-primary text-lg mb-5"
        aria-hidden="true"
      >
        {monogram}
      </div>
      <h3 className="font-display text-lg font-bold text-ink-primary mb-2">
        {title}
      </h3>
      <p className="text-sm md:text-base text-ink-muted leading-relaxed">
        {description}
      </p>
    </div>
  );
}
