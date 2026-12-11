"use client";

import { useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight, CheckCircle2, FileUp, Loader2 } from "lucide-react";
import {
  CONTACT_METHOD_OPTIONS,
  INDUSTRY_OPTIONS,
  quoteFormSchema,
  type QuoteFormValues,
  SERVICE_OPTIONS,
  TIMELINE_OPTIONS,
} from "@/lib/validation";

interface MultiStepQuoteFormProps {
  defaultService?: string;
  defaultIndustry?: string;
}

export function MultiStepQuoteForm({ defaultService, defaultIndustry }: MultiStepQuoteFormProps) {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [serverError, setServerError] = useState<string | null>(null);
  const [result, setResult] = useState<{
    deliveryMode: "live" | "development";
    reference: string;
    message: string;
  } | null>(null);

  const validService = SERVICE_OPTIONS.includes(defaultService as (typeof SERVICE_OPTIONS)[number])
    ? (defaultService as (typeof SERVICE_OPTIONS)[number])
    : SERVICE_OPTIONS[0];

  const validIndustry = INDUSTRY_OPTIONS.includes(
    defaultIndustry as (typeof INDUSTRY_OPTIONS)[number]
  )
    ? (defaultIndustry as (typeof INDUSTRY_OPTIONS)[number])
    : INDUSTRY_OPTIONS[0];

  const {
    register,
    trigger,
    setValue,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<QuoteFormValues>({
    resolver: zodResolver(quoteFormSchema),
    mode: "onTouched",
    defaultValues: {
      name: "",
      company: "",
      email: "",
      telephone: "",
      service: validService,
      industry: validIndustry,
      location: "",
      description: "",
      timeline: TIMELINE_OPTIONS[1],
      preferredContact: CONTACT_METHOD_OPTIONS[0],
      attachmentName: "",
      privacyAccepted: false,
      website: "",
    },
  });

  const [attachmentName, setAttachmentName] = useState("");

  const nextStep = async () => {
    setServerError(null);
    const fieldsByStep: Record<1 | 2, (keyof QuoteFormValues)[]> = {
      1: ["name", "company", "email", "telephone"],
      2: ["service", "industry", "location", "description"],
    };
    const valid = await trigger(fieldsByStep[step as 1 | 2]);
    if (valid) {
      setStep((s) => (s < 3 ? ((s + 1) as 1 | 2 | 3) : s));
    }
  };

  const onSubmit = async (values: QuoteFormValues) => {
    setServerError(null);
    try {
      const res = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        setServerError(json.error || "Unable to submit quotation request.");
        return;
      }
      setResult({
        deliveryMode: json.deliveryMode,
        reference: json.reference,
        message: json.message,
      });
    } catch {
      setServerError("Network error while submitting enquiry. Please check your connection.");
    }
  };

  if (result) {
    return (
      <div role="status" className="border border-gunmetal bg-carbon p-8 sm:p-10 space-y-6">
        <div className="flex items-center gap-3 text-ice">
          <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
          <span className="tech-label">
            {result.deliveryMode === "live"
              ? "ENQUIRY TRANSMITTED"
              : "VALIDATED · DEVELOPMENT MODE"}
          </span>
        </div>

        <h3 className="font-display text-3xl font-medium text-ice">
          Reference: {result.reference}
        </h3>

        <p className="text-sm leading-relaxed text-silver">{result.message}</p>

        {result.deliveryMode === "development" && (
          <p className="border-l-2 border-warning pl-4 text-xs leading-relaxed text-warning">
            Notice: No external email was sent because live mail-relay credentials
            (`RESEND_API_KEY`) are not configured in this environment.
          </p>
        )}

        <button
          type="button"
          onClick={() => {
            setResult(null);
            setStep(1);
          }}
          className="border border-gunmetal px-5 py-3 font-mono text-xs uppercase tracking-[0.14em] text-silver transition-colors hover:border-brand-cyan hover:text-brand-cyan"
        >
          Submit Another Enquiry
        </button>
      </div>
    );
  }

  const labelClass = "block tech-label text-silver mb-2";
  const errorClass = "mt-1.5 text-xs text-danger";

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="border border-gunmetal bg-carbon p-6 sm:p-10 space-y-8"
    >
      {/* Honeypot anti-spam trap */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input id="website" tabIndex={-1} autoComplete="off" {...register("website")} />
      </div>

      {/* Step Indicator */}
      <div className="flex items-center justify-between border-b border-gunmetal pb-5">
        <div className="flex items-center gap-2 sm:gap-4">
          {[1, 2, 3].map((n) => (
            <div key={n} className="flex items-center gap-2">
              <span
                className={`inline-flex h-7 w-7 items-center justify-center border font-mono text-xs ${
                  step === n
                    ? "border-ice bg-ice text-pure"
                    : step > n
                      ? "border-silver text-ice"
                      : "border-gunmetal text-steel"
                }`}
              >
                0{n}
              </span>
              <span className="hidden font-mono text-[10px] uppercase tracking-[0.14em] text-silver sm:inline">
                {n === 1 ? "Contact" : n === 2 ? "Specification" : "Schedule"}
              </span>
            </div>
          ))}
        </div>
        <span className="tech-label text-steel">STEP 0{step} / 03</span>
      </div>

      <AnimatePresence mode="wait">
        {step === 1 && (
          <motion.div
            key="step-1"
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            transition={{ duration: 0.22 }}
            className="grid grid-cols-1 gap-6 sm:grid-cols-2"
          >
            <div>
              <label htmlFor="quote-name" className={labelClass}>
                Full Name *
              </label>
              <input
                id="quote-name"
                type="text"
                aria-invalid={Boolean(errors.name)}
                placeholder="e.g. Alex Carter"
                className="w-full border border-gunmetal bg-pure px-4 py-3 text-sm text-ice placeholder:text-steel focus:border-ice focus-visible:outline-2 focus-visible:outline-brand-cyan focus:outline-none"
                {...register("name")}
              />
              {errors.name && (
                <p role="alert" className={errorClass}>
                  {errors.name.message}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="quote-company" className={labelClass}>
                Company / Organisation *
              </label>
              <input
                id="quote-company"
                type="text"
                aria-invalid={Boolean(errors.company)}
                placeholder="e.g. Midlands Cold Chain Ltd"
                className="w-full border border-gunmetal bg-pure px-4 py-3 text-sm text-ice placeholder:text-steel focus:border-ice focus-visible:outline-2 focus-visible:outline-brand-cyan focus:outline-none"
                {...register("company")}
              />
              {errors.company && (
                <p role="alert" className={errorClass}>
                  {errors.company.message}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="quote-email" className={labelClass}>
                Work Email *
              </label>
              <input
                id="quote-email"
                type="email"
                aria-invalid={Boolean(errors.email)}
                placeholder="name@company.co.uk"
                className="w-full border border-gunmetal bg-pure px-4 py-3 text-sm text-ice placeholder:text-steel focus:border-ice focus-visible:outline-2 focus-visible:outline-brand-cyan focus:outline-none"
                {...register("email")}
              />
              {errors.email && (
                <p role="alert" className={errorClass}>
                  {errors.email.message}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="quote-telephone" className={labelClass}>
                Telephone *
              </label>
              <input
                id="quote-telephone"
                type="tel"
                aria-invalid={Boolean(errors.telephone)}
                placeholder="+44 (0) ..."
                className="w-full border border-gunmetal bg-pure px-4 py-3 text-sm text-ice placeholder:text-steel focus:border-ice focus-visible:outline-2 focus-visible:outline-brand-cyan focus:outline-none"
                {...register("telephone")}
              />
              {errors.telephone && (
                <p role="alert" className={errorClass}>
                  {errors.telephone.message}
                </p>
              )}
            </div>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div
            key="step-2"
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            transition={{ duration: 0.22 }}
            className="grid grid-cols-1 gap-6 sm:grid-cols-2"
          >
            <div>
              <label htmlFor="quote-service" className={labelClass}>
                Required Service *
              </label>
              <select id="quote-service" className="w-full min-h-[48px] border border-gunmetal bg-pure px-4 py-3 text-sm text-ice placeholder:text-steel focus:border-ice focus-visible:outline-2 focus-visible:outline-brand-cyan focus:outline-none" {...register("service")}>
                {SERVICE_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="quote-industry" className={labelClass}>
                Industry Sector *
              </label>
              <select id="quote-industry" className="w-full min-h-[48px] border border-gunmetal bg-pure px-4 py-3 text-sm text-ice placeholder:text-steel focus:border-ice focus-visible:outline-2 focus-visible:outline-brand-cyan focus:outline-none" {...register("industry")}>
                {INDUSTRY_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="quote-location" className={labelClass}>
                UK Project Location / Postcode *
              </label>
              <input
                id="quote-location"
                type="text"
                aria-invalid={Boolean(errors.location)}
                placeholder="e.g. Birmingham, B1 / Manchester"
                className="w-full border border-gunmetal bg-pure px-4 py-3 text-sm text-ice placeholder:text-steel focus:border-ice focus-visible:outline-2 focus-visible:outline-brand-cyan focus:outline-none"
                {...register("location")}
              />
              {errors.location && (
                <p role="alert" className={errorClass}>
                  {errors.location.message}
                </p>
              )}
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="quote-description" className={labelClass}>
                Project Brief &amp; Temperature Requirements *
              </label>
              <textarea
                id="quote-description"
                rows={4}
                aria-invalid={Boolean(errors.description)}
                placeholder="Describe target room temperature, dimensions, equipment duty or maintenance scope..."
                className="w-full min-h-[120px] border border-gunmetal bg-pure px-4 py-3 text-sm text-ice placeholder:text-steel focus:border-ice focus-visible:outline-2 focus-visible:outline-brand-cyan focus:outline-none"
                {...register("description")}
              />
              {errors.description && (
                <p role="alert" className={errorClass}>
                  {errors.description.message}
                </p>
              )}
            </div>
          </motion.div>
        )}

        {step === 3 && (
          <motion.div
            key="step-3"
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            transition={{ duration: 0.22 }}
            className="space-y-6"
          >
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div>
                <label htmlFor="quote-timeline" className={labelClass}>
                  Preferred Timeline *
                </label>
                <select id="quote-timeline" className="w-full min-h-[48px] border border-gunmetal bg-pure px-4 py-3 text-sm text-ice placeholder:text-steel focus:border-ice focus-visible:outline-2 focus-visible:outline-brand-cyan focus:outline-none" {...register("timeline")}>
                  {TIMELINE_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="quote-contact-method" className={labelClass}>
                  Preferred Contact Method *
                </label>
                <select
                  id="quote-contact-method"
                  className="w-full border border-gunmetal bg-pure px-4 py-3 text-sm text-ice placeholder:text-steel focus:border-ice focus-visible:outline-2 focus-visible:outline-brand-cyan focus:outline-none"
                  {...register("preferredContact")}
                >
                  {CONTACT_METHOD_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="quote-file" className={labelClass}>
                Optional Supporting Drawing / Schedule (PDF, DWG, DXF, Image · max 10 MB)
              </label>
              <label
                htmlFor="quote-file"
                className="flex cursor-pointer items-center justify-between border border-dashed border-gunmetal bg-pure px-4 py-4 text-xs text-silver transition-colors hover:border-silver"
              >
                <span className="flex items-center gap-3">
                  <FileUp className="h-4 w-4 text-silver" aria-hidden="true" />
                  <span>
                    {attachmentName
                      ? `Attached: ${attachmentName}`
                      : "Select technical drawing or room layout file"}
                  </span>
                </span>
                <span className="tech-label text-steel">BROWSE</span>
              </label>
              <input
                id="quote-file"
                type="file"
                accept=".pdf,.dwg,.dxf,.png,.jpg,.jpeg,.webp"
                className="sr-only"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) {
                    setAttachmentName(file.name);
                    setValue("attachmentName", file.name, { shouldValidate: true });
                    setValue("attachmentSize", file.size, { shouldValidate: true });
                  }
                }}
              />
              {errors.attachmentSize && (
                <p role="alert" className={errorClass}>
                  Maximum supported file size is 10 MB.
                </p>
              )}
            </div>

            <div className="border border-gunmetal bg-pure p-4">
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  aria-invalid={Boolean(errors.privacyAccepted)}
                  className="mt-1 h-4 w-4 accent-ice"
                  {...register("privacyAccepted")}
                />
                <span className="text-xs leading-relaxed text-silver">
                  I agree to SHA CoolEase LTD processing this engineering enquiry in accordance with
                  the{" "}
                  <Link href="/privacy-policy" className="text-ice underline">
                    Privacy Policy
                  </Link>
                  .
                </span>
              </label>
              {errors.privacyAccepted && (
                <p role="alert" className={errorClass}>
                  {errors.privacyAccepted.message}
                </p>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {serverError && (
        <div role="alert" className="border border-danger bg-pure px-4 py-3 text-xs text-danger">
          {serverError}
        </div>
      )}

      {/* Navigation Footer */}
      <div className="flex items-center justify-between border-t border-gunmetal pt-6">
        {step > 1 ? (
          <button
            type="button"
            onClick={() => setStep((s) => (s > 1 ? ((s - 1) as 1 | 2 | 3) : s))}
            className="inline-flex items-center gap-2 border border-gunmetal px-5 py-3 font-mono text-xs uppercase tracking-[0.14em] text-silver transition-colors hover:border-brand-cyan hover:text-brand-cyan"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back</span>
          </button>
        ) : (
          <span className="tech-label text-steel">UK COMMERCIAL &amp; INDUSTRIAL</span>
        )}

        {step < 3 ? (
          <button
            type="button"
            onClick={nextStep}
            className="inline-flex items-center gap-2 border border-ice bg-ice px-6 py-3 font-mono text-xs uppercase tracking-[0.14em] text-pure transition-colors hover:bg-transparent hover:text-brand-cyan"
          >
            <span>Continue</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        ) : (
          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex items-center gap-2 border border-ice bg-ice px-6 py-3 font-mono text-xs uppercase tracking-[0.14em] text-pure transition-colors hover:bg-transparent hover:text-brand-cyan disabled:opacity-50"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                <span>Validating...</span>
              </>
            ) : (
              <span>Submit Enquiry</span>
            )}
          </button>
        )}
      </div>
    </form>
  );
}
