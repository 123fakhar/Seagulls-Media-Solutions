"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { contactContent } from "@/lib/content/contact";
import { cn } from "@/lib/utils";
import { getTransition } from "@/lib/motion";

const schema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  company: z.string().min(2, "Company name is required"),
  email: z.string().email("Enter a valid email address"),
  phone: z
    .string()
    .min(10, "Enter a valid phone number")
    .regex(/^[\d\s\-+().]+$/, "Invalid phone number format"),
  vertical: z.string().optional(),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type FormData = z.infer<typeof schema>;

type ContactFormProps = {
  className?: string;
  defaultValues?: Partial<FormData>;
  submitLabel?: string;
  successTitle?: string;
  successMessage?: string;
};

const inputClass = (hasError: boolean) =>
  cn(
    "w-full h-11 px-4 rounded-md bg-bg-void border text-sm text-ink-primary placeholder:text-ink-muted transition-colors",
    "focus:outline-none focus:ring-2 focus:ring-brand-primary/50 focus:border-brand-primary/50",
    hasError ? "border-brand-accent-dark/50" : "border-line-hairline",
  );

export function ContactForm({
  className,
  defaultValues,
  submitLabel = "Send Message",
  successTitle = "Message received",
  successMessage = "Thank you for contacting Seagulls Media Solutions. Our team will respond within one business day.",
}: ContactFormProps) {
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    trigger,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    mode: "onBlur",
    defaultValues: {
      name: "",
      company: "",
      email: "",
      phone: "",
      vertical: "",
      message: "",
      ...defaultValues,
    },
  });

  const onSubmit = async (_data: FormData) => {
    await new Promise((r) => setTimeout(r, 800));
    setSubmitted(true);
  };

  const nextStep = async () => {
    const valid = await trigger(["name", "company", "email", "phone"]);
    if (valid) setStep(2);
  };

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={getTransition()}
        className={cn("surface-card p-8 md:p-10 text-center", className)}
        role="status"
      >
        <CheckCircle2 className="h-12 w-12 text-brand-accent mx-auto mb-4" />
        <h3 className="font-display text-xl font-semibold text-ink-primary mb-2">
          {successTitle}
        </h3>
        <p className="text-ink-muted text-sm md:text-base">
          {successMessage}
        </p>
      </motion.div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className={cn("surface-card p-6 md:p-8", className)}
      noValidate
    >
      {/* Step indicator */}
      <div className="flex items-center gap-3 mb-8">
        {[1, 2].map((s) => (
          <div key={s} className="flex items-center gap-2">
            <span
              className={cn(
                "flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold transition-colors",
                step >= s
                  ? "bg-brand-primary text-white"
                  : "bg-bg-surface-alt text-ink-muted border border-line-hairline",
              )}
            >
              {s}
            </span>
            <span className="text-xs text-ink-muted hidden sm:inline">
              {s === 1 ? "Your details" : "Your inquiry"}
            </span>
            {s === 1 && (
              <div className="w-8 h-px bg-line-hairline hidden sm:block" aria-hidden="true" />
            )}
          </div>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {step === 1 ? (
          <motion.div
            key="step1"
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -16 }}
            transition={getTransition()}
            className="space-y-4"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="block text-xs font-medium text-ink-muted mb-1.5">
                  Full name *
                </label>
                <input
                  id="name"
                  aria-describedby={errors.name ? "name-error" : undefined}
                  aria-invalid={!!errors.name}
                  className={inputClass(!!errors.name)}
                  {...register("name")}
                />
                {errors.name && (
                  <p id="name-error" className="mt-1 text-xs text-brand-accent-dark" role="alert">{errors.name.message}</p>
                )}
              </div>
              <div>
                <label htmlFor="company" className="block text-xs font-medium text-ink-muted mb-1.5">
                  Company *
                </label>
                <input
                  id="company"
                  aria-describedby={errors.company ? "company-error" : undefined}
                  aria-invalid={!!errors.company}
                  className={inputClass(!!errors.company)}
                  {...register("company")}
                />
                {errors.company && (
                  <p id="company-error" className="mt-1 text-xs text-brand-accent-dark" role="alert">{errors.company.message}</p>
                )}
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="email" className="block text-xs font-medium text-ink-muted mb-1.5">
                  Email *
                </label>
                <input
                  id="email"
                  type="email"
                  autoComplete="email"
                  aria-describedby={errors.email ? "email-error" : undefined}
                  aria-invalid={!!errors.email}
                  className={inputClass(!!errors.email)}
                  {...register("email")}
                />
                {errors.email && (
                  <p id="email-error" className="mt-1 text-xs text-brand-accent-dark" role="alert">{errors.email.message}</p>
                )}
              </div>
              <div>
                <label htmlFor="phone" className="block text-xs font-medium text-ink-muted mb-1.5">
                  Phone *
                </label>
                <input
                  id="phone"
                  type="tel"
                  autoComplete="tel"
                  aria-describedby={errors.phone ? "phone-error" : undefined}
                  aria-invalid={!!errors.phone}
                  className={inputClass(!!errors.phone)}
                  {...register("phone")}
                />
                {errors.phone && (
                  <p id="phone-error" className="mt-1 text-xs text-brand-accent-dark" role="alert">{errors.phone.message}</p>
                )}
              </div>
            </div>
            <Button type="button" onClick={nextStep} className="w-full sm:w-auto">
              Continue
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </motion.div>
        ) : (
          <motion.div
            key="step2"
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -16 }}
            transition={getTransition()}
            className="space-y-4"
          >
            <div>
              <label htmlFor="vertical" className="block text-xs font-medium text-ink-muted mb-1.5">
                Vertical of interest
              </label>
              <select
                id="vertical"
                className={cn(inputClass(false), "appearance-none cursor-pointer")}
                {...register("vertical")}
              >
                {contactContent.verticalOptions.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="message" className="block text-xs font-medium text-ink-muted mb-1.5">
                Message *
              </label>
              <textarea
                id="message"
                rows={4}
                aria-describedby={errors.message ? "message-error" : undefined}
                aria-invalid={!!errors.message}
                className={cn(inputClass(!!errors.message), "h-auto py-3 resize-y min-h-[100px]")}
                {...register("message")}
              />
              {errors.message && (
                <p id="message-error" className="mt-1 text-xs text-brand-accent-dark" role="alert">{errors.message.message}</p>
              )}
            </div>
            <div className="flex flex-wrap gap-3">
              <Button type="button" variant="outline" onClick={() => setStep(1)}>
                Back
              </Button>
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting ? "Sending…" : submitLabel}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </form>
  );
}
