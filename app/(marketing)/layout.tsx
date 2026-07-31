import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { StickyMobileCTA } from "@/components/layout/StickyMobileCTA";
import { PageTransition } from "@/components/layout/PageTransition";
import { MotionProvider } from "@/components/layout/MotionProvider";
import { JsonLd } from "@/components/seo/JsonLd";

export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <MotionProvider>
      <JsonLd />
      <a
        href="#main-content"
        className="sr-only focus-visible:not-sr-only focus-visible:fixed focus-visible:top-4 focus-visible:left-4 focus-visible:z-[100] focus-visible:px-4 focus-visible:py-2 focus-visible:rounded-md focus-visible:bg-brand-primary focus-visible:text-white"
      >
        Skip to main content
      </a>
      <Header />
      <PageTransition>
        <main id="main-content" className="flex-1 pt-16 lg:pt-[4.5rem]" tabIndex={-1}>
          {children}
        </main>
      </PageTransition>
      <Footer />
      <StickyMobileCTA />
    </MotionProvider>
  );
}
