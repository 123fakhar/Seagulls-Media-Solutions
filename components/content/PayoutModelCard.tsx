import { Card } from "@/components/ui/Card";
import { cn } from "@/lib/utils";

type PayoutModelCardProps = {
  title: string;
  description: string;
  highlight: string;
  className?: string;
};

export function PayoutModelCard({
  title,
  description,
  highlight,
  className,
}: PayoutModelCardProps) {
  return (
    <Card className={cn("h-full p-6 md:p-8", className)}>
      <span className="inline-block px-2.5 py-1 rounded-md bg-brand-accent/10 text-brand-accent text-xs font-semibold mb-4">
        {highlight}
      </span>
      <h3 className="font-display text-lg font-semibold text-ink-primary mb-2">
        {title}
      </h3>
      <p className="text-sm md:text-base text-ink-muted leading-relaxed">
        {description}
      </p>
    </Card>
  );
}
