import Link from "next/link";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center section-padding">
      <div className="text-center max-w-lg">
        <p className="text-eyebrow mb-4">404</p>
        <h1 className="font-display text-4xl md:text-5xl font-bold tracking-tight text-ink-primary mb-4">
          Page not found
        </h1>
        <p className="text-ink-muted mb-8">
          The page you&apos;re looking for doesn&apos;t exist or may have moved.
          Seagulls Media Solutions is still here — head back to explore our
          solutions.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Button href="/" variant="primary">
            Back to Home
          </Button>
          <Button href="/contact" variant="outline">
            Contact Us
          </Button>
        </div>
        <p className="mt-8 text-xs text-ink-muted">
          Need help?{" "}
          <Link
            href="/faq"
            className="text-brand-accent hover:underline focus-visible:outline-none focus-visible:underline"
          >
            Visit our FAQ
          </Link>
        </p>
      </div>
    </div>
  );
}
