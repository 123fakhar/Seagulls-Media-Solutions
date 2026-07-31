"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { Article } from "@/lib/content/articles";
import { fadeUpVariants, getTransition } from "@/lib/motion";
import { cn } from "@/lib/utils";

type ArticleCardProps = {
  article: Article;
  className?: string;
};

export function ArticleCard({ article, className }: ArticleCardProps) {
  const formattedDate = new Date(article.date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <motion.article
      variants={fadeUpVariants}
      transition={getTransition()}
      tabIndex={0}
      aria-label={`${article.title}, ${article.tag}`}
      className={cn(
        "group surface-card overflow-hidden hover:border-brand-primary/30 transition-colors",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent",
        className,
      )}
    >
      {/* Abstract gradient thumbnail — no photos */}
      <div
        className="relative h-44 overflow-hidden"
        style={{
          background: `linear-gradient(135deg, ${article.gradient[0]} 0%, ${article.gradient[1]} 100%)`,
        }}
        aria-hidden="true"
      >
        <div className="absolute inset-0 opacity-30 bg-[radial-gradient(circle_at_30%_40%,white_0%,transparent_60%)]" />
        <div className="absolute inset-0 opacity-20">
          <svg className="h-full w-full" viewBox="0 0 400 176" preserveAspectRatio="none">
            {[...Array(6)].map((_, i) => (
              <line
                key={i}
                x1={i * 70}
                y1="0"
                x2={i * 70 + 100}
                y2="176"
                stroke="white"
                strokeWidth="0.5"
                opacity="0.4"
              />
            ))}
          </svg>
        </div>
        <span className="absolute top-4 left-4 px-2.5 py-1 rounded-md bg-bg-void/60 backdrop-blur-sm text-xs font-medium text-ink-primary">
          {article.tag}
        </span>
      </div>

      <div className="p-5 md:p-6">
        <time
          dateTime={article.date}
          className="text-xs text-ink-muted"
        >
          {formattedDate}
        </time>
        <h3 className="mt-2 font-display font-semibold text-ink-primary group-hover:text-brand-accent transition-colors line-clamp-2">
          {article.title}
        </h3>
        <p className="mt-2 text-sm text-ink-muted leading-relaxed line-clamp-3">
          {article.excerpt}
        </p>
        <span className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-brand-primary opacity-0 group-hover:opacity-100 transition-opacity">
          Read more
          <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
        </span>
      </div>
    </motion.article>
  );
}
