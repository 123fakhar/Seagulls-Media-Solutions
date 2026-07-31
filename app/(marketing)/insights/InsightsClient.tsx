"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { ArticleCard } from "@/components/content/ArticleCard";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Tabs } from "@/components/ui/Tabs";
import { Button } from "@/components/ui/Button";
import {
  filterArticles,
  insightFilters,
  type InsightFilterId,
} from "@/lib/content/articles";
import { staggerContainerVariants, getTransition } from "@/lib/motion";

const PAGE_SIZE = 6;

function resolveFilter(raw: string | null): InsightFilterId {
  if (raw && insightFilters.some((f) => f.id === raw)) {
    return raw as InsightFilterId;
  }
  return "all";
}

export default function InsightsClient() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const activeTab = useMemo(
    () => resolveFilter(searchParams.get("filter")),
    [searchParams],
  );

  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const filtered = useMemo(
    () => filterArticles(activeTab),
    [activeTab],
  );
  const visible = filtered.slice(0, visibleCount);
  const hasMore = visibleCount < filtered.length;

  const handleTabChange = useCallback(
    (id: string) => {
      const next = resolveFilter(id);
      const params = new URLSearchParams(searchParams.toString());

      if (next === "all") {
        params.delete("filter");
      } else {
        params.set("filter", next);
      }

      const query = params.toString();
      router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false });
      setVisibleCount(PAGE_SIZE);
    },
    [pathname, router, searchParams],
  );

  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [activeTab]);

  return (
    <>
      <section className="section-padding border-b border-line-hairline gradient-mesh">
        <div className="container-site">
          <SectionHeader
            eyebrow="Insights"
            headline="News, events, and perspectives"
            description="Stay current with Seagulls Media Solutions — press releases, industry events, and thought leadership from our team."
          />
        </div>
      </section>

      <section className="section-padding">
        <div className="container-site">
          <Tabs
            tabs={[...insightFilters]}
            activeTab={activeTab}
            onChange={handleTabChange}
            className="mb-10"
            ariaControlsId="insights-article-grid"
          />

          <motion.div
            id="insights-article-grid"
            role="tabpanel"
            aria-label={`${insightFilters.find((f) => f.id === activeTab)?.label ?? "All"} articles`}
            className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
            variants={staggerContainerVariants}
            initial="hidden"
            animate="visible"
            key={activeTab}
            transition={getTransition()}
          >
            {visible.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </motion.div>

          {visible.length === 0 && (
            <p className="text-center text-ink-muted py-12" role="status">
              No articles found in this category.
            </p>
          )}

          {hasMore && (
            <div className="mt-10 text-center">
              <Button
                variant="outline"
                onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
              >
                Load more
              </Button>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
