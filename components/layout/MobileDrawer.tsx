"use client";

import Link from "next/link";
import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ExternalLink } from "lucide-react";
import { cn } from "@/lib/utils";
import { primaryNav } from "@/lib/content/navigation";
import { Logo } from "@/components/layout/Logo";
import { fadeUpVariants, staggerContainerVariants, getTransition } from "@/lib/motion";

type MobileDrawerProps = {
  isOpen: boolean;
  onClose: () => void;
};

export function MobileDrawer({ isOpen, onClose }: MobileDrawerProps) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      document.addEventListener("keydown", handleEscape);
    }
    return () => document.removeEventListener("keydown", handleEscape);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={getTransition()}
            className="fixed inset-0 z-50 bg-bg-void/80 backdrop-blur-sm lg:hidden"
            onClick={onClose}
            aria-hidden="true"
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-y-0 right-0 z-50 flex w-full max-w-sm flex-col bg-bg-surface border-l border-line-hairline lg:hidden"
          >
            <div className="flex items-center justify-between border-b border-line-hairline px-5 py-4">
              <Logo compact />
              <button
                type="button"
                onClick={onClose}
                className="flex h-10 w-10 items-center justify-center rounded-md text-ink-muted hover:bg-white/5 hover:text-ink-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent"
                aria-label="Close menu"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <motion.nav
              className="flex-1 overflow-y-auto px-5 py-6"
              variants={staggerContainerVariants}
              initial="hidden"
              animate="visible"
            >
              {primaryNav.map((group) => (
                <motion.div
                  key={group.label}
                  variants={fadeUpVariants}
                  className="mb-8"
                >
                  <p className="text-eyebrow mb-3">{group.label}</p>
                  <ul className="space-y-1">
                    {group.items.map((item) => {
                      const Icon = item.icon;
                      const linkClass = cn(
                        "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors",
                        "text-ink-muted hover:text-ink-primary hover:bg-white/5",
                        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent",
                      );

                      return (
                        <li key={item.href}>
                          {item.external ? (
                            <a
                              href={item.href}
                              className={linkClass}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={onClose}
                            >
                              {Icon && <Icon className="h-4 w-4 shrink-0 text-brand-primary" />}
                              <span className="flex-1">{item.label}</span>
                              <ExternalLink className="h-3.5 w-3.5" />
                            </a>
                          ) : (
                            <Link
                              href={item.href}
                              className={linkClass}
                              onClick={onClose}
                            >
                              {Icon && <Icon className="h-4 w-4 shrink-0 text-brand-primary" />}
                              {item.label}
                            </Link>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                </motion.div>
              ))}
            </motion.nav>

            <div className="border-t border-line-hairline p-5">
              <Link
                href="/contact"
                onClick={onClose}
                className="flex h-11 w-full items-center justify-center rounded-md bg-brand-accent text-sm font-medium text-brand-primary transition-all duration-200 hover:bg-brand-accent-dark hover:-translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent/50"
              >
                Request Info
              </Link>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
