import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type CardProps = {
  children: ReactNode;
  className?: string;
  light?: boolean;
  /** @deprecated Tilt removed — classical lift only via surface-card */
  tilt?: boolean;
  /** @deprecated Glow removed per brand guidelines */
  glow?: boolean;
};

export function Card({ children, className, light = false }: CardProps) {
  return (
    <div
      className={cn(light ? "surface-card-light" : "surface-card", className)}
    >
      {children}
    </div>
  );
}
