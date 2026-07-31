"use client";

import { useEffect, useState } from "react";
import { Menu } from "lucide-react";
import { cn } from "@/lib/utils";
import { Logo } from "@/components/layout/Logo";
import { MegaMenu } from "@/components/layout/MegaMenu";
import { MobileDrawer } from "@/components/layout/MobileDrawer";
import { Button } from "@/components/ui/Button";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        role="banner"
        className={cn(
          "fixed top-0 left-0 right-0 z-40",
          "transition-[background-color,box-shadow,backdrop-filter] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
          scrolled ? "glass-header shadow-lg shadow-black/10" : "bg-transparent",
        )}
      >
        <div className="container-wide">
          <div
            className={cn(
              "flex items-center justify-between gap-4 transition-[height] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
              scrolled ? "h-14 lg:h-16" : "h-16 lg:h-[4.5rem]",
            )}
          >
            <Logo />

            <MegaMenu />

            <div className="flex items-center gap-3">
              <Button
                href="/contact"
                size="sm"
                className="hidden sm:inline-flex"
              >
                Request Info
              </Button>

              <button
                type="button"
                className="flex h-10 w-10 items-center justify-center rounded-md text-ink-muted hover:bg-white/5 hover:text-ink-primary transition-colors lg:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent"
                onClick={() => setMobileOpen(true)}
                aria-label="Open menu"
                aria-expanded={mobileOpen}
              >
                <Menu className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      <MobileDrawer isOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}
