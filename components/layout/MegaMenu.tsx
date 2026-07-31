"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronDown, ExternalLink } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { primaryNav, type NavGroup } from "@/lib/content/navigation";
import { fadeUpVariants, getTransition } from "@/lib/motion";

type MegaMenuProps = {
  className?: string;
};

export function MegaMenu({ className }: MegaMenuProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const navRef = useRef<HTMLElement>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearCloseTimeout = useCallback(() => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  }, []);

  const scheduleClose = useCallback(() => {
    clearCloseTimeout();
    timeoutRef.current = setTimeout(() => setOpenIndex(null), 150);
  }, [clearCloseTimeout]);

  const openPanel = useCallback(
    (index: number) => {
      clearCloseTimeout();
      setOpenIndex(index);
    },
    [clearCloseTimeout],
  );

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenIndex(null);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenIndex(null);
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
      clearCloseTimeout();
    };
  }, [clearCloseTimeout]);

  return (
    <nav
      ref={navRef}
      className={cn("hidden lg:flex items-center gap-1", className)}
      aria-label="Main navigation"
    >
      {primaryNav.map((group, index) => (
        <NavItem
          key={group.label}
          group={group}
          isOpen={openIndex === index}
          onOpen={() => openPanel(index)}
          onClose={scheduleClose}
          onCancelClose={clearCloseTimeout}
        />
      ))}
    </nav>
  );
}

type NavItemProps = {
  group: NavGroup;
  isOpen: boolean;
  onOpen: () => void;
  onClose: () => void;
  onCancelClose: () => void;
};

function NavItem({
  group,
  isOpen,
  onOpen,
  onClose,
  onCancelClose,
}: NavItemProps) {
  const buttonId = `nav-trigger-${group.label.toLowerCase().replace(/\s+/g, "-")}`;
  const panelId = `nav-panel-${group.label.toLowerCase().replace(/\s+/g, "-")}`;

  return (
    <div
      className="relative"
      onMouseEnter={() => {
        onCancelClose();
        onOpen();
      }}
      onMouseLeave={onClose}
    >
      <button
        id={buttonId}
        type="button"
        className={cn(
          "inline-flex items-center gap-1 px-3 py-2 text-sm font-medium rounded-md transition-colors",
          isOpen
            ? "text-ink-primary bg-white/5"
            : "text-ink-muted hover:text-ink-primary hover:bg-white/5",
        )}
        aria-expanded={isOpen}
        aria-haspopup="true"
        aria-controls={panelId}
        onClick={() => (isOpen ? onClose() : onOpen())}
        onFocus={onOpen}
        onKeyDown={(e) => {
          if (e.key === "ArrowDown" && isOpen) {
            e.preventDefault();
            const panel = document.getElementById(panelId);
            panel?.querySelector<HTMLElement>("a")?.focus();
          }
          if (e.key === "Escape") onClose();
        }}
      >
        {group.label}
        <ChevronDown
          className={cn(
            "h-3.5 w-3.5 transition-transform duration-200",
            isOpen && "rotate-180",
          )}
          aria-hidden="true"
        />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            id={panelId}
            role="region"
            aria-labelledby={buttonId}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 4 }}
            transition={getTransition()}
            className="absolute left-1/2 top-full z-50 pt-3 -translate-x-1/2"
            onMouseEnter={onCancelClose}
            onMouseLeave={onClose}
          >
            <div
              className={cn(
                "rounded-xl border border-line-hairline bg-bg-surface/95 backdrop-blur-xl shadow-2xl shadow-black/40 p-2 min-w-[320px]",
                group.items.length > 2 ? "w-[480px]" : "w-[360px]",
              )}
            >
              <motion.ul
                className={cn(
                  "grid gap-1",
                  group.items.length > 2 ? "grid-cols-2" : "grid-cols-1",
                )}
                variants={{
                  hidden: {},
                  visible: { transition: { staggerChildren: 0.04 } },
                }}
                initial="hidden"
                animate="visible"
              >
                {group.items.map((item) => (
                  <motion.li key={item.href} variants={fadeUpVariants}>
                    <NavLink item={item} onNavigate={onClose} />
                  </motion.li>
                ))}
              </motion.ul>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function NavLink({
  item,
  onNavigate,
}: {
  item: NavGroup["items"][number];
  onNavigate: () => void;
}) {
  const Icon = item.icon;
  const content = (
    <>
      {Icon && (
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-brand-primary/10 text-brand-primary">
          <Icon className="h-4 w-4" aria-hidden="true" />
        </span>
      )}
      <span className="min-w-0">
        <span className="flex items-center gap-1.5 font-medium text-ink-primary group-hover:text-brand-accent transition-colors">
          {item.label}
          {item.external && (
            <ExternalLink className="h-3 w-3 text-ink-muted" aria-hidden="true" />
          )}
        </span>
        {item.description && (
          <span className="mt-0.5 block text-xs text-ink-muted leading-snug line-clamp-2">
            {item.description}
          </span>
        )}
      </span>
    </>
  );

  const className =
    "group flex items-start gap-3 rounded-lg p-3 transition-colors hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent";

  if (item.external) {
    return (
      <a
        href={item.href}
        className={className}
        target="_blank"
        rel="noopener noreferrer"
        onClick={onNavigate}
      >
        {content}
      </a>
    );
  }

  return (
    <Link href={item.href} className={className} onClick={onNavigate}>
      {content}
    </Link>
  );
}
