"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import type { LegalPageContent } from "@/lib/content/legal";

type LegalPageTemplateProps = {
  content: LegalPageContent;
};

export function LegalPageTemplate({ content }: LegalPageTemplateProps) {
  const [activeId, setActiveId] = useState(content.sections[0]?.id ?? "");
  const sectionRefs = useRef<Map<string, HTMLElement>>(new Map());
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-20% 0px -60% 0px", threshold: 0 },
    );

    sectionRefs.current.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [content.sections]);

  return (
    <div className="section-padding min-h-[calc(100vh-4.5rem)]">
      <div className="container-wide">
        <div className="grid gap-12 lg:grid-cols-[240px_1fr] xl:grid-cols-[280px_1fr] lg:gap-16">
          {/* Sticky TOC */}
          <aside className="lg:sticky lg:top-24 lg:self-start">
            <nav aria-label="Table of contents">
              <p className="text-eyebrow mb-4 hidden lg:block">On this page</p>
              <ul className="flex lg:flex-col gap-2 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0">
                {content.sections.map((section) => (
                  <li key={section.id} className="shrink-0 lg:shrink">
                    <a
                      href={`#${section.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        document.getElementById(section.id)?.scrollIntoView({
                          behavior: reducedMotion ? "auto" : "smooth",
                        });
                        setActiveId(section.id);
                      }}
                      className={cn(
                        "block px-3 py-2 rounded-md text-sm transition-colors whitespace-nowrap lg:whitespace-normal",
                        activeId === section.id
                          ? "bg-brand-primary/10 text-brand-primary font-medium"
                          : "text-ink-muted hover:text-ink-primary hover:bg-white/5",
                        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent",
                      )}
                      aria-current={activeId === section.id ? "true" : undefined}
                    >
                      {section.title}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>

          {/* Main content */}
          <article className="min-w-0 max-w-3xl">
            <header className="mb-10 pb-8 border-b border-line-hairline">
              <p className="text-eyebrow mb-2">Legal</p>
              <h1 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-ink-primary">
                {content.title}
              </h1>
              <p className="mt-3 text-sm text-ink-muted">
                Last updated: {content.lastUpdated}
              </p>
              {content.intro && (
                <p className="mt-6 text-base md:text-lg text-ink-muted leading-relaxed">
                  {content.intro}
                </p>
              )}
            </header>

            <div className="space-y-12">
              {content.sections.map((section) => (
                <section
                  key={section.id}
                  id={section.id}
                  ref={(el) => {
                    if (el) sectionRefs.current.set(section.id, el);
                    else sectionRefs.current.delete(section.id);
                  }}
                  className="scroll-mt-28"
                >
                  <h2 className="font-display text-xl md:text-2xl font-bold text-ink-primary mb-4">
                    {section.title}
                  </h2>
                  <div className="space-y-4">
                    {section.paragraphs.map((paragraph, i) => (
                      <LegalParagraph key={i} text={paragraph} />
                    ))}
                  </div>
                </section>
              ))}
            </div>

            <footer className="mt-12 pt-8 border-t border-line-hairline">
              <p className="text-sm text-ink-muted">
                Questions?{" "}
                <Link
                  href="/contact"
                  className="text-brand-primary hover:text-brand-accent transition-colors"
                >
                  Contact Seagulls Media Solutions
                </Link>
              </p>
            </footer>
          </article>
        </div>
      </div>
    </div>
  );
}

/** Renders FAQ-style "Question? — Answer" paragraphs with bold question prefix */
function LegalParagraph({ text }: { text: string }) {
  const dashIndex = text.indexOf(" — ");
  if (dashIndex > 0 && dashIndex < 80) {
    const question = text.slice(0, dashIndex);
    const answer = text.slice(dashIndex + 3);
    return (
      <p className="text-sm md:text-base text-ink-muted leading-relaxed">
        <strong className="text-ink-primary font-medium">{question}</strong>
        {" — "}
        {answer}
      </p>
    );
  }

  return (
    <p className="text-sm md:text-base text-ink-muted leading-relaxed">{text}</p>
  );
}
