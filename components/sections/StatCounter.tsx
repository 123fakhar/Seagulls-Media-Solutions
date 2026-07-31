"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import { fadeUpVariants, getTransition } from "@/lib/motion";

type Stat = {
  value: number;
  suffix: string;
  label: string;
};

type StatCounterProps = {
  stats: Stat[];
  className?: string;
  light?: boolean;
  single?: boolean;
};

function AnimatedNumber({
  value,
  suffix,
  active,
  light,
}: {
  value: number;
  suffix: string;
  active: boolean;
  light?: boolean;
}) {
  const reducedMotion = useReducedMotion();
  const [display, setDisplay] = useState(reducedMotion ? value : 0);

  useEffect(() => {
    if (!active) return;
    if (reducedMotion) {
      setDisplay(value);
      return;
    }

    const duration = 1800;
    const start = performance.now();

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.floor(eased * value));
      if (progress < 1) requestAnimationFrame(tick);
      else setDisplay(value);
    };

    requestAnimationFrame(tick);
  }, [active, value, reducedMotion]);

  return (
    <span
      className={cn(
        "font-display text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight text-brand-accent",
      )}
    >
      {display}
      {suffix}
    </span>
  );
}

export function StatCounter({
  stats,
  className,
  light = false,
  single = false,
}: StatCounterProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      ref={ref}
      className={cn(
        light ? "bg-bg-surface-light" : "bg-bg-surface-alt",
        "section-padding border-y border-line-hairline",
        light && "border-line-hairline-light",
        className,
      )}
    >
      <div className={cn("container-wide", single && "max-w-2xl mx-auto")}>
        <div
          className={cn(
            "grid gap-8 md:gap-12",
            single
              ? "grid-cols-1 text-center"
              : "grid-cols-2 lg:grid-cols-4",
          )}
        >
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              className={cn(single ? "text-center" : "text-center lg:text-left")}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              variants={fadeUpVariants}
              transition={{ ...getTransition(), delay: i * 0.1 }}
            >
              <AnimatedNumber
                value={stat.value}
                suffix={stat.suffix}
                active={inView}
                light={light}
              />
              <p
                className={cn(
                  "mt-2 text-sm md:text-base",
                  light ? "text-ink-muted-light" : "text-ink-muted",
                )}
              >
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
