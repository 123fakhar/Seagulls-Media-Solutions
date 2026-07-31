"use client";

import { cn } from "@/lib/utils";

type Tab = {
  id: string;
  label: string;
};

type TabsProps = {
  tabs: Tab[];
  activeTab: string;
  onChange: (id: string) => void;
  className?: string;
  ariaControlsId?: string;
};

export function Tabs({
  tabs,
  activeTab,
  onChange,
  className,
  ariaControlsId,
}: TabsProps) {
  return (
    <div
      role="tablist"
      aria-label="Filter content"
      className={cn("flex flex-wrap gap-2", className)}
    >
      {tabs.map((tab) => {
        const selected = activeTab === tab.id;

        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            id={`tab-${tab.id}`}
            aria-selected={selected}
            aria-controls={ariaControlsId}
            tabIndex={selected ? 0 : -1}
            onClick={() => onChange(tab.id)}
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                onChange(tab.id);
              }
            }}
            className={cn(
              "relative px-4 py-2 rounded-md text-sm font-medium",
              "transition-colors duration-200 ease-out",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg-void",
              selected
                ? "text-brand-accent after:absolute after:bottom-0 after:left-1/2 after:h-0.5 after:w-[calc(100%-1rem)] after:-translate-x-1/2 after:bg-brand-accent after:content-['']"
                : "text-ink-muted border border-line-hairline/60 hover:text-ink-primary hover:border-brand-accent/30 hover:bg-white/5",
            )}
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}
