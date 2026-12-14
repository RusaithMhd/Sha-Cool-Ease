"use client";

import { useState } from "react";
import Link from "next/link";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Copy,
  Download,
  FileUp,
  Mail,
  Share2,
  X,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { buildMailtoUrl, buildWhatsAppUrl, formatEnquiryMessage } from "@/lib/enquiry";
import {
  canShareFilesNatively,
  formatFileSize,
  generateEnquiryZipBlob,
  MAX_ENQUIRY_FILES,
  startNativeShare,
  triggerZipDownload,
  validateEnquiryFiles,
} from "@/lib/enquiry-package";
import {
  clientEnquirySchema,
  type ClientEnquiryValues,
  CONTACT_METHOD_OPTIONS,
  INDUSTRY_OPTIONS,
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
  const [preparedNotice, setPreparedNotice] = useState<string | null>(null);
  const [manualCopyText, setManualCopyText] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [isPackaging, setIsPackaging] = useState(false);
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [fileError, setFileError] = useState<string | null>(null);
  const [isDraggingFiles, setIsDraggingFiles] = useState(false);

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
    getValues,
    setFocus,
    control,
    formState: { errors },
  } = useForm<ClientEnquiryValues>({
    resolver: zodResolver(clientEnquirySchema),
    mode: "onTouched",
    shouldUnregister: false,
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
    },
  });

  const watchedValues = useWatch({ control });

  const syncAttachmentField = (files: File[]) => {
    setValue(
      "attachmentName",
      files.map((f) => f.name).join(", ").slice(0, 180),
      { shouldValidate: true }
    );
  };

  const handleAddFiles = (incoming: FileList | File[] | null) => {
    if (!incoming || incoming.length === 0) return;
    const { accepted, errors: fileErrors } = validateEnquiryFiles(incoming, selectedFiles);
    setSelectedFiles(accepted);
    syncAttachmentField(accepted);
    setFileError(fileErrors.length > 0 ? fileErrors.join(" ") : null);
    setManualCopyText(null);
  };

  const handleRemoveFile = (index: number) => {
    const next = selectedFiles.filter((_, idx) => idx !== index);
    setSelectedFiles(next);
    syncAttachmentField(next);
    setFileError(null);
    setManualCopyText(null);
  };

  const nextStep = async () => {
    setServerError(null);
    const fieldsByStep: Record<1 | 2, (keyof ClientEnquiryValues)[]> = {
      1: ["name", "company", "email", "telephone"],
      2: ["service", "industry", "location", "description"],
    };
    const valid = await trigger(fieldsByStep[step as 1 | 2]);
    if (valid) {
      setStep((s) => (s < 3 ? ((s + 1) as 1 | 2 | 3) : s));
    }
  };

  const goToPreviousStep = () => {
    setServerError(null);
    setPreparedNotice(null);
    setStep((s) => (s > 1 ? ((s - 1) as 1 | 2 | 3) : s));
  };

  /**
   * Synchronously validates all enquiry fields without awaiting, returning the
   * parsed QuoteFormValues if ready or navigating to & focusing the first invalid field.
   */
  const prepareEnquiry = (): ClientEnquiryValues | null => {
    setServerError(null);
    setPreparedNotice(null);
    setManualCopyText(null);

    const current = getValues();
    const parsed = clientEnquirySchema.safeParse(current);
    if (!parsed.success) {
      const firstIssue = parsed.error.issues[0];
      const fieldName = firstIssue?.path?.[0] as keyof ClientEnquiryValues | undefined;

      // Trigger RHF inline error messages
      void trigger();

      if (fieldName && ["name", "company", "email", "telephone"].includes(fieldName)) {
        setStep(1);
        window.setTimeout(() => setFocus(fieldName), 80);
      } else if (fieldName && ["service", "industry", "location", "description"].includes(fieldName)) {
        setStep(2);
        window.setTimeout(() => setFocus(fieldName), 80);
      } else if (fieldName) {
        window.setTimeout(() => setFocus(fieldName), 40);
      }

      setServerError(
        firstIssue?.message || "Please complete the required project information."
      );
      return null;
    }

    return parsed.data;
  };

  // Precomputed live enquiry payload whenever the current form values are valid
  const liveParsed = clientEnquirySchema.safeParse(watchedValues);
  const preparedEnquiry = liveParsed.success
    ? {
        values: liveParsed.data,
        mailtoUrl: buildMailtoUrl(liveParsed.data, selectedFiles),
        waUrl: buildWhatsAppUrl(liveParsed.data, selectedFiles),
        summaryText: formatEnquiryMessage(liveParsed.data, selectedFiles),
      }
    : null;

  const openEmailComposer = (e?: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>) => {
    const values = prepareEnquiry();
    if (!values) {
      e?.preventDefault();
      return;
    }
    setPreparedNotice(
      selectedFiles.length > 0
        ? "Review and send your enquiry in your email application. Please attach your selected document(s) manually before sending."
        : "Review and send your enquiry in your email application."
    );
  };

  const openWhatsAppConversation = (e?: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>) => {
    const values = prepareEnquiry();
    if (!values) {
      e?.preventDefault();
      return;
    }
    setPreparedNotice(
      selectedFiles.length > 0
        ? "Continue in WhatsApp to send your enquiry. Please attach your selected document(s) manually in the chat."
        : "Continue in WhatsApp to send your enquiry."
    );
  };

  const shareEnquiryWithDocuments = () => {
    const values = prepareEnquiry();
    if (!values) return;

    // Invoke navigator.share synchronously from user interaction (zero await before call)
    void startNativeShare(values, selectedFiles).then((outcome) => {
      if (outcome.status === "shared") {
        setPreparedNotice(
          `Share sheet opened with your enquiry and ${selectedFiles.length} document${
            selectedFiles.length === 1 ? "" : "s"
          }. Confirm delivery directly in your chosen app.`
        );
      } else if (outcome.status === "cancelled") {
        setPreparedNotice(
          "Sharing was cancelled. You can share again, email, message via WhatsApp, or download your enquiry package below."
        );
      } else {
        setServerError(outcome.message);
      }
    });
  };

  const downloadEnquiryPackage = async () => {
    if (isPackaging) return;
    const values = prepareEnquiry();
    if (!values) return;

    setIsPackaging(true);
    try {
      const { blob, filename } = await generateEnquiryZipBlob(values, selectedFiles);
      triggerZipDownload(blob, filename);
      setPreparedNotice(
        `Your enquiry package (${filename}) has been downloaded. Attach it to your email or WhatsApp message to send.`
      );
    } catch {
      setServerError(
        `Unable to generate ZIP package. Use Copy enquiry or email ${siteConfig.contact.email} directly.`
      );
    } finally {
      setIsPackaging(false);
    }
  };

  const copyEnquiry = () => {
    const values = prepareEnquiry();
    if (!values) return;

    const text = formatEnquiryMessage(values, selectedFiles);
    if (
      typeof window === "undefined" ||
      !window.isSecureContext ||
      !navigator.clipboard?.writeText
    ) {
      setManualCopyText(text);
      setServerError("Unable to access the clipboard. Copy the message manually below.");
      return;
    }

    navigator.clipboard
      .writeText(text)
      .then(() => {
        setCopied(true);
        setPreparedNotice(
          "Enquiry copied to your clipboard. Paste it into an email or WhatsApp message to send."
        );
        window.setTimeout(() => setCopied(false), 2500);
      })
      .catch(() => {
        setManualCopyText(text);
        setServerError("Unable to access the clipboard. Copy the message manually below.");
      });
  };

  const canShareWithDocs = canShareFilesNatively(
    selectedFiles,
    preparedEnquiry?.values
  );

  const labelClass = "block tech-label text-silver mb-2";
  const errorClass = "mt-1.5 text-xs text-danger";

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (step < 3) {
          void nextStep();
        } else {
          const values = prepareEnquiry();
          if (values) {
            window.location.href = buildMailtoUrl(values, selectedFiles);
          }
        }
      }}
      noValidate
      className="border border-gunmetal bg-carbon p-6 sm:p-10 space-y-8"
    >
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

            {watchedValues?.service === "Remote Chillers" && (
              <>
                <div>
                  <label htmlFor="quote-cabinet-type" className={labelClass}>
                    Cabinet Type (Optional)
                  </label>
                  <input
                    id="quote-cabinet-type"
                    type="text"
                    placeholder="e.g. Open-front / Glass-door multideck"
                    className="w-full border border-gunmetal bg-pure px-4 py-3 text-sm text-ice placeholder:text-steel focus:border-ice focus-visible:outline-2 focus-visible:outline-brand-cyan focus:outline-none"
                    {...register("cabinetType")}
                  />
                </div>
                <div>
                  <label htmlFor="quote-cabinet-qty" className={labelClass}>
                    Number of Cabinets / Length (Optional)
                  </label>
                  <input
                    id="quote-cabinet-qty"
                    type="text"
                    placeholder="e.g. 4 cabinets / 10m run"
                    className="w-full border border-gunmetal bg-pure px-4 py-3 text-sm text-ice placeholder:text-steel focus:border-ice focus-visible:outline-2 focus-visible:outline-brand-cyan focus:outline-none"
                    {...register("cabinetQuantity")}
                  />
                </div>
              </>
            )}

            {(watchedValues?.service === "Cold Rooms" ||
              watchedValues?.service === "Cold Room Solutions") && (
              <>
                <div>
                  <label htmlFor="quote-coldroom-type" className={labelClass}>
                    Cold Room Type (Optional)
                  </label>
                  <input
                    id="quote-coldroom-type"
                    type="text"
                    placeholder="e.g. Walk-in Chiller / Walk-in Freezer"
                    className="w-full border border-gunmetal bg-pure px-4 py-3 text-sm text-ice placeholder:text-steel focus:border-ice focus-visible:outline-2 focus-visible:outline-brand-cyan focus:outline-none"
                    {...register("coldRoomType")}
                  />
                </div>
                <div>
                  <label htmlFor="quote-room-dims" className={labelClass}>
                    Approximate Dimensions (Optional)
                  </label>
                  <input
                    id="quote-room-dims"
                    type="text"
                    placeholder="e.g. 4m x 3m x 2.4m"
                    className="w-full border border-gunmetal bg-pure px-4 py-3 text-sm text-ice placeholder:text-steel focus:border-ice focus-visible:outline-2 focus-visible:outline-brand-cyan focus:outline-none"
                    {...register("roomDimensions")}
                  />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="quote-target-temp" className={labelClass}>
                    Required Operating Temperature (Optional)
                  </label>
                  <input
                    id="quote-target-temp"
                    type="text"
                    placeholder="e.g. +2°C to +4°C / -18°C to -22°C"
                    className="w-full border border-gunmetal bg-pure px-4 py-3 text-sm text-ice placeholder:text-steel focus:border-ice focus-visible:outline-2 focus-visible:outline-brand-cyan focus:outline-none"
                    {...register("targetTemperature")}
                  />
                </div>
              </>
            )}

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
                Supporting Drawings / Schedules (PDF, DWG, DXF, Image · max {MAX_ENQUIRY_FILES} files, 10 MB each)
              </label>
              <label
                htmlFor="quote-file"
                onDragOver={(e) => {
                  e.preventDefault();
                  setIsDraggingFiles(true);
                }}
                onDragLeave={() => setIsDraggingFiles(false)}
                onDrop={(e) => {
                  e.preventDefault();
                  setIsDraggingFiles(false);
                  handleAddFiles(e.dataTransfer.files);
                }}
                className={`flex cursor-pointer items-center justify-between border border-dashed px-4 py-4 text-xs transition-colors ${
                  isDraggingFiles
                    ? "border-brand-cyan bg-pure/90 text-ice"
                    : "border-gunmetal bg-pure text-silver hover:border-silver"
                }`}
              >
                <span className="flex items-center gap-3">
                  <FileUp className="h-4 w-4 shrink-0 text-silver" aria-hidden="true" />
                  <span>
                    {selectedFiles.length > 0
                      ? `${selectedFiles.length} of ${MAX_ENQUIRY_FILES} documents selected — drag & drop or browse to add`
                      : "Drag & drop files here or browse (PDF, DWG, DXF, JPG, PNG, WEBP)"}
                  </span>
                </span>
                <span className="tech-label shrink-0 text-steel">BROWSE</span>
              </label>
              <input
                id="quote-file"
                type="file"
                multiple
                accept=".pdf,.dwg,.dxf,.png,.jpg,.jpeg,.webp"
                className="sr-only"
                onChange={(e) => {
                  handleAddFiles(e.target.files);
                  e.target.value = "";
                }}
              />

              {fileError && (
                <p role="alert" className={errorClass}>
                  {fileError}
                </p>
              )}

              {selectedFiles.length > 0 && (
                <div className="mt-3 space-y-2">
                  <ul className="divide-y divide-gunmetal border border-gunmetal bg-pure">
                    {selectedFiles.map((file, idx) => (
                      <li
                        key={`${file.name}-${file.size}`}
                        className="flex items-center justify-between gap-3 px-3.5 py-2.5 text-xs"
                      >
                        <span className="truncate text-ice">{file.name}</span>
                        <span className="flex shrink-0 items-center gap-3">
                          <span className="font-mono text-[11px] text-steel">
                            {formatFileSize(file.size)}
                          </span>
                          <button
                            type="button"
                            aria-label={`Remove ${file.name}`}
                            onClick={() => handleRemoveFile(idx)}
                            className="inline-flex h-7 w-7 items-center justify-center border border-gunmetal text-silver transition-colors hover:border-danger hover:text-danger"
                          >
                            <X className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </span>
                      </li>
                    ))}
                  </ul>
                  <p className="text-[11px] leading-relaxed text-steel">
                    Documents remain locally on your device. Attach them manually in Email or
                    WhatsApp, or bundle everything with Download Enquiry Package.
                  </p>
                </div>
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

      {preparedNotice && (
        <div
          role="status"
          className="border border-brand-cyan/45 bg-pure px-4 py-3 text-xs leading-relaxed text-ice"
        >
          <p>{preparedNotice}</p>
          <p className="mt-1.5 text-silver/85">
            Direct contacts:{" "}
            <a href={siteConfig.contact.emailHref} className="text-brand-cyan underline">
              {siteConfig.contact.email}
            </a>{" "}
            ·{" "}
            <a href={siteConfig.contact.telephoneHref} className="text-brand-cyan underline">
              {siteConfig.contact.telephone}
            </a>
          </p>
        </div>
      )}

      {/* Navigation Footer & Final Action Area */}
      <div className="space-y-3 border-t border-gunmetal pt-6">
        {step < 3 ? (
          <div className="flex items-center justify-between gap-3">
            {step > 1 ? (
              <button
                type="button"
                onClick={() => setStep((s) => (s > 1 ? ((s - 1) as 1 | 2 | 3) : s))}
                className="inline-flex min-h-[48px] items-center gap-2 border border-gunmetal px-5 py-3 font-mono text-xs uppercase tracking-[0.14em] text-silver transition-colors hover:border-brand-cyan hover:text-brand-cyan"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Back</span>
              </button>
            ) : (
              <span className="tech-label text-steel">UK COMMERCIAL &amp; INDUSTRIAL</span>
            )}

            <button
              type="button"
              onClick={nextStep}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 border border-ice bg-ice px-6 py-3 font-mono text-xs uppercase tracking-[0.14em] text-pure transition-colors hover:bg-transparent hover:text-brand-cyan"
            >
              <span>Continue</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            <p className="text-xs leading-relaxed text-steel">
              Your preferred application will open with your completed enquiry ready to review and
              send. Official destinations:{" "}
              <span className="text-silver">{siteConfig.contact.email}</span> ·{" "}
              <span className="text-silver">{siteConfig.contact.telephoneIntl}</span>
            </p>

            {/* Primary Native Share when documents are selected and supported */}
            {canShareWithDocs && (
              <button
                type="button"
                onClick={shareEnquiryWithDocuments}
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 border border-ice bg-ice px-5 py-3 font-mono text-xs uppercase tracking-[0.12em] text-pure transition-colors hover:bg-white"
              >
                <Share2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Share enquiry with documents</span>
              </button>
            )}

            {/* Equal-width Email & WhatsApp actions (real anchors when validated, button validation trigger otherwise) */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {preparedEnquiry ? (
                <a
                  href={preparedEnquiry.mailtoUrl}
                  onClick={openEmailComposer}
                  className={`inline-flex min-h-[48px] w-full items-center justify-center gap-2 border px-5 py-3 font-mono text-xs uppercase tracking-[0.12em] transition-colors ${
                    canShareWithDocs
                      ? "border-gunmetal bg-pure/70 text-ice hover:border-silver/60 hover:bg-pure"
                      : "border-ice bg-ice text-pure hover:bg-white"
                  }`}
                >
                  <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{canShareWithDocs ? "Email" : "Send via Email"}</span>
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => openEmailComposer()}
                  className={`inline-flex min-h-[48px] w-full items-center justify-center gap-2 border px-5 py-3 font-mono text-xs uppercase tracking-[0.12em] transition-colors ${
                    canShareWithDocs
                      ? "border-gunmetal bg-pure/70 text-ice hover:border-silver/60 hover:bg-pure"
                      : "border-ice bg-ice text-pure hover:bg-white"
                  }`}
                >
                  <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{canShareWithDocs ? "Email" : "Send via Email"}</span>
                </button>
              )}

              {preparedEnquiry ? (
                <a
                  href={preparedEnquiry.waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={openWhatsAppConversation}
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 border border-gunmetal bg-pure/70 px-5 py-3 font-mono text-xs uppercase tracking-[0.12em] text-ice transition-colors hover:border-silver/60 hover:bg-pure"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="h-4 w-4 shrink-0 text-[#25D366]"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.82 14.07c-.24.68-1.41 1.3-1.95 1.38-.5.07-1.13.1-1.82-.12-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.18-4.94-4.38-.14-.19-1.18-1.57-1.18-2.99 0-1.42.74-2.12 1-2.41.26-.29.58-.36.77-.36h.56c.18 0 .42-.07.66.5.24.58.82 2.01.89 2.16.07.14.12.31.02.5-.1.19-.14.31-.29.48-.14.17-.31.38-.44.51-.14.14-.3.3-.13.59.17.29.75 1.24 1.61 2.01 1.11.99 2.04 1.3 2.33 1.44.29.14.46.12.63-.07.17-.19.72-.84.91-1.13.19-.29.38-.24.65-.14.26.1 1.68.79 1.97.94.29.14.48.22.55.34.07.12.07.69-.17 1.37z" />
                  </svg>
                  <span>{canShareWithDocs ? "WhatsApp" : "Send via WhatsApp"}</span>
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => openWhatsAppConversation()}
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 border border-gunmetal bg-pure/70 px-5 py-3 font-mono text-xs uppercase tracking-[0.12em] text-ice transition-colors hover:border-silver/60 hover:bg-pure"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="h-4 w-4 shrink-0 text-[#25D366]"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.82 14.07c-.24.68-1.41 1.3-1.95 1.38-.5.07-1.13.1-1.82-.12-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.18-4.94-4.38-.14-.19-1.18-1.57-1.18-2.99 0-1.42.74-2.12 1-2.41.26-.29.58-.36.77-.36h.56c.18 0 .42-.07.66.5.24.58.82 2.01.89 2.16.07.14.12.31.02.5-.1.19-.14.31-.29.48-.14.17-.31.38-.44.51-.14.14-.3.3-.13.59.17.29.75 1.24 1.61 2.01 1.11.99 2.04 1.3 2.33 1.44.29.14.46.12.63-.07.17-.19.72-.84.91-1.13.19-.29.38-.24.65-.14.26.1 1.68.79 1.97.94.29.14.48.22.55.34.07.12.07.69-.17 1.37z" />
                  </svg>
                  <span>{canShareWithDocs ? "WhatsApp" : "Send via WhatsApp"}</span>
                </button>
              )}
            </div>

            {/* Downloadable ZIP Enquiry Package */}
            <button
              type="button"
              disabled={isPackaging}
              onClick={() => void downloadEnquiryPackage()}
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 border border-gunmetal bg-pure/45 px-5 py-3 font-mono text-xs uppercase tracking-[0.12em] text-silver transition-colors hover:border-brand-cyan hover:text-brand-cyan disabled:opacity-50"
            >
              <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>
                {isPackaging ? "Preparing enquiry package..." : "Download enquiry package"}
              </span>
            </button>

            {/* Utility row: Back / Copy enquiry */}
            <div className="flex items-center justify-between gap-3 pt-1">
              <button
                type="button"
                onClick={goToPreviousStep}
                className="inline-flex min-h-[48px] items-center gap-2 border border-gunmetal px-5 py-3 font-mono text-xs uppercase tracking-[0.14em] text-silver transition-colors hover:border-brand-cyan hover:text-brand-cyan"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Back</span>
              </button>

              <button
                type="button"
                onClick={copyEnquiry}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 border border-gunmetal px-4 py-3 font-mono text-xs uppercase tracking-[0.12em] text-silver transition-colors hover:border-brand-cyan hover:text-brand-cyan"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-brand-cyan" aria-hidden="true" />
                    <span>Enquiry copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copy enquiry</span>
                  </>
                )}
              </button>
            </div>

            {manualCopyText && (
              <div className="space-y-2 border border-gunmetal bg-pure p-3">
                <label htmlFor="manual-copy-enquiry" className="tech-label text-steel">
                  SELECT AND COPY MANUALLY
                </label>
                <textarea
                  id="manual-copy-enquiry"
                  readOnly
                  rows={6}
                  value={manualCopyText}
                  onFocus={(e) => e.currentTarget.select()}
                  className="w-full border border-gunmetal bg-charcoal p-2.5 font-mono text-xs text-ice focus:border-brand-cyan focus:outline-none"
                />
              </div>
            )}
          </div>
        )}
      </div>
    </form>
  );
}
