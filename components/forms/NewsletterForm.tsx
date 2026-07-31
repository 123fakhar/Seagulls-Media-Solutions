"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";

const schema = z.object({
  email: z.string().email("Enter a valid email address"),
});

type FormData = z.infer<typeof schema>;

export function NewsletterForm({ className }: { className?: string }) {
  const [submitted, setSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  const onSubmit = async (_data: FormData) => {
    await new Promise((r) => setTimeout(r, 600));
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div
        className={cn(
          "flex items-center gap-2 text-sm text-brand-accent",
          className,
        )}
        role="status"
      >
        <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
        You&apos;re subscribed. Welcome to Seagulls insights.
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className={cn("flex flex-col gap-2 sm:flex-row", className)}
      noValidate
    >
      <div className="flex-1">
        <label htmlFor="newsletter-email" className="sr-only">
          Email address
        </label>
        <input
          id="newsletter-email"
          type="email"
          placeholder="you@company.com"
          autoComplete="email"
          className={cn(
            "w-full h-11 px-4 rounded-md bg-bg-void border text-sm text-ink-primary placeholder:text-ink-muted transition-colors",
            "focus:outline-none focus:ring-2 focus:ring-brand-primary/50 focus:border-brand-primary/50",
            errors.email
              ? "border-brand-accent-dark/50"
              : "border-line-hairline",
          )}
          {...register("email")}
        />
        {errors.email && (
          <p className="mt-1 text-xs text-brand-accent-dark" role="alert">
            {errors.email.message}
          </p>
        )}
      </div>
      <Button type="submit" disabled={isSubmitting} size="md" className="shrink-0">
        {isSubmitting ? "Subscribing…" : "Subscribe"}
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </Button>
    </form>
  );
}
