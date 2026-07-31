"use client";

import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { getTransition } from "@/lib/motion";

const DISMISS_KEY = "seagulls-mobile-cta-dismissed";

export function StickyMobileCTA() {
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(true);

  useEffect(() => {
    const wasDismissed = sessionStorage.getItem(DISMISS_KEY) === "true";
    setDismissed(wasDismissed);

    const onScroll = () => {
      if (!wasDismissed) {
        setVisible(window.scrollY > 400);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleDismiss = () => {
    setDismissed(true);
    setVisible(false);
    sessionStorage.setItem(DISMISS_KEY, "true");
  };

  if (dismissed) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={getTransition()}
          className="fixed bottom-0 left-0 right-0 z-40 border-t border-line-hairline bg-bg-surface/95 backdrop-blur-xl p-4 sm:hidden"
          role="complementary"
          aria-label="Quick action"
        >
          <div className="flex items-center gap-3">
            <Button href="/contact" className="flex-1">
              Request Info
            </Button>
            <button
              type="button"
              onClick={handleDismiss}
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md text-ink-muted hover:bg-white/5 hover:text-ink-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent"
              aria-label="Dismiss"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
