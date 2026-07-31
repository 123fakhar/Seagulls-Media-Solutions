import {
  Car,
  CreditCard,
  GraduationCap,
  HeartPulse,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import type { VerticalConfig } from "./verticals";

export const verticalIcons: Record<VerticalConfig["icon"], LucideIcon> = {
  car: Car,
  "heart-pulse": HeartPulse,
  "credit-card": CreditCard,
  wrench: Wrench,
  "graduation-cap": GraduationCap,
};
