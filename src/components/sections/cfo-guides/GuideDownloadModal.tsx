"use client";

import Image from "next/image";
import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { ArrowRight, Check, ChevronDown, Download, X } from "lucide-react";

import { Eyebrow } from "@/components/ui/Eyebrow";
import { cn } from "@/lib/utils";
import type { CfoGuideDownload, CfoGuideDownloadFormContent } from "@/types";

interface GuideDownloadModalProps {
  guide: CfoGuideDownload | null;
  content: CfoGuideDownloadFormContent;
  onClose: () => void;
}

const inputClass =
  "mt-1.5 h-12 w-full rounded-xl border border-ink/15 bg-white px-4 text-[0.9375rem] text-ink placeholder:text-muted transition-colors focus:border-brand focus:outline-none";

/**
 * Guide download modal on the CFO Guides page.
 * Dark panel with the guide cover on the left, the lead form on the right.
 * On phones the cover panel shrinks to a short header above the form.
 */
export function GuideDownloadModal({ guide, content, onClose }: GuideDownloadModalProps) {
  const isOpen = guide !== null;

  // While open, stop the page behind from scrolling and let Escape close the modal.
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!guide || typeof document === "undefined") return null;

  // Rendered on document.body: the page wrapper in app/template.tsx keeps a transform
  // from its enter animation, which would otherwise pin this "fixed" overlay to the
  // page instead of the screen and push the form to the bottom of the page.
  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={guide.title}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-3 backdrop-blur-md sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative grid max-h-[calc(100dvh-1.5rem)] w-full max-w-[68rem] grid-cols-1 overflow-y-auto rounded-[1.75rem] bg-white shadow-2xl sm:max-h-[calc(100dvh-3rem)] lg:grid-cols-[25rem_minmax(0,1fr)] lg:overflow-hidden"
        onClick={(event) => event.stopPropagation()}
      >
        <GuideCoverPanel guide={guide} content={content} />

        {/* On short desktop screens the form scrolls inside its own column. */}
        <div className="relative lg:max-h-[calc(100dvh-3rem)] lg:overflow-y-auto">
          <button
            type="button"
            onClick={onClose}
            aria-label={content.closeLabel}
            className="absolute top-5 right-5 z-10 flex size-10 cursor-pointer items-center justify-center rounded-full text-ink transition-colors hover:bg-surface lg:top-7 lg:right-7"
          >
            <X aria-hidden="true" className="size-5" />
          </button>

          {/* Keyed by guide so the form starts empty each time a guide is opened. */}
          <GuideDownloadForm key={guide.title} guide={guide} content={content} />
        </div>
      </div>
    </div>,
    document.body,
  );
}

interface GuidePanelProps {
  guide: CfoGuideDownload;
  content: CfoGuideDownloadFormContent;
}

/** Dark left panel with the guide cover, title and meta line. Desktop only; phones and tablets show just the form. */
function GuideCoverPanel({ guide, content }: GuidePanelProps) {
  return (
    <div className="relative isolate hidden overflow-hidden bg-night px-10 pt-12 pb-10 text-white lg:block">
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(70%_55%_at_100%_0%,rgba(139,0,13,0.7),transparent_70%)]"
      />

      <Eyebrow dashes="start" dashClassName="bg-brand-bright!" className="text-white/85">
        {content.eyebrow}
      </Eyebrow>

      <div className="mt-8 w-53 overflow-hidden rounded-md shadow-[0_1.5rem_3rem_-1rem_rgba(0,0,0,0.8),0_0_0_1px_rgba(255,255,255,0.12)]">
        <Image
          src={guide.coverImage}
          alt={`${content.coverAlt}: ${guide.title}`}
          width={0}
          height={0}
          sizes="13.25rem"
          className="h-auto w-full"
        />
      </div>

      <p className="mt-8 font-display text-[1.375rem] leading-[1.4] font-semibold tracking-[-0.01em]">
        {guide.title}
      </p>
      <p className="mt-3 text-base text-white/70">{guide.meta}</p>
    </div>
  );
}

/** The lead form, then the success message once submitted. */
function GuideDownloadForm({ guide, content }: GuidePanelProps) {
  const { fields } = content;
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    company: "",
    improve: "",
    notes: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const fileName = guide.pdfUrl.split("/").pop() ?? guide.pdfUrl;

  const updateField = (name: keyof typeof formData, value: string) =>
    setFormData((current) => ({ ...current, [name]: value }));

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const { firstName, lastName, email, company, improve } = formData;
    if (!firstName || !lastName || !email || !company || !improve) {
      setErrorMessage(content.requiredError);
      return;
    }
    setErrorMessage("");
    setIsSubmitted(true);

    // Start the PDF download straight away.
    const link = document.createElement("a");
    link.href = guide.pdfUrl;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (isSubmitted) {
    return (
      <div className="flex min-h-full flex-col items-center justify-center px-6 py-14 text-center sm:px-12">
        <span className="flex size-16 items-center justify-center rounded-full bg-success text-white shadow-lg">
          <Check aria-hidden="true" className="size-8 stroke-3" />
        </span>
        <h3 className="mt-6 font-display text-2xl font-semibold text-ink sm:text-3xl">
          {content.success.title}
        </h3>
        <p className="mt-3 max-w-sm text-sm leading-relaxed text-body">
          {content.success.description.replace("{fileName}", fileName)}
        </p>
        <a
          href={guide.pdfUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-flex h-13 items-center gap-2 rounded-xl bg-brand px-6 text-sm font-semibold text-white shadow-md transition-colors hover:bg-brand-hover"
        >
          <Download aria-hidden="true" className="size-4" />
          {content.success.openLabel}
        </a>
        <p className="mt-8 text-xs text-body">
          {content.success.thanks.replace("{firstName}", formData.firstName)}
        </p>
      </div>
    );
  }

  return (
    <div className="px-6 pt-8 pb-7 sm:px-12 lg:pt-11 lg:pb-9">
      <h3 className="pr-10 font-display text-[1.75rem] leading-tight font-semibold tracking-[-0.02em] text-ink sm:text-[2rem]">
        {content.title.lead} <span className="text-brand">{content.title.highlight}</span>
      </h3>
      <p className="mt-2 text-[0.9375rem] leading-relaxed text-body sm:text-base">
        {content.description}
      </p>

      <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <FormField label={fields.firstName.label} htmlFor="guide-first-name" required>
            <input
              id="guide-first-name"
              type="text"
              autoComplete="given-name"
              required
              value={formData.firstName}
              onChange={(event) => updateField("firstName", event.target.value)}
              placeholder={fields.firstName.placeholder}
              className={inputClass}
            />
          </FormField>
          <FormField label={fields.lastName.label} htmlFor="guide-last-name" required>
            <input
              id="guide-last-name"
              type="text"
              autoComplete="family-name"
              required
              value={formData.lastName}
              onChange={(event) => updateField("lastName", event.target.value)}
              placeholder={fields.lastName.placeholder}
              className={inputClass}
            />
          </FormField>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <FormField label={fields.email.label} htmlFor="guide-email" required>
            <input
              id="guide-email"
              type="email"
              autoComplete="email"
              required
              value={formData.email}
              onChange={(event) => updateField("email", event.target.value)}
              placeholder={fields.email.placeholder}
              className={inputClass}
            />
          </FormField>
          <FormField label={fields.company.label} htmlFor="guide-company" required>
            <input
              id="guide-company"
              type="text"
              autoComplete="organization"
              required
              value={formData.company}
              onChange={(event) => updateField("company", event.target.value)}
              placeholder={fields.company.placeholder}
              className={inputClass}
            />
          </FormField>
        </div>

        <FormField label={fields.improve.label} htmlFor="guide-improve" required>
          <div className="relative">
            <select
              id="guide-improve"
              required
              value={formData.improve}
              onChange={(event) => updateField("improve", event.target.value)}
              className={cn(
                inputClass,
                "cursor-pointer appearance-none pr-11",
                !formData.improve && "text-muted",
              )}
            >
              <option value="" disabled>
                {fields.improve.placeholder}
              </option>
              {fields.improve.options.map((option) => (
                <option key={option.value} value={option.value} className="text-ink">
                  {option.label}
                </option>
              ))}
            </select>
            <ChevronDown
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 right-4 mt-1 size-4 -translate-y-1/2 text-body"
            />
          </div>
        </FormField>

        <FormField
          label={fields.notes.label}
          htmlFor="guide-notes"
          optionalLabel={fields.notes.optionalLabel}
        >
          <textarea
            id="guide-notes"
            rows={2}
            value={formData.notes}
            onChange={(event) => updateField("notes", event.target.value)}
            placeholder={fields.notes.placeholder}
            className={cn(inputClass, "h-18 resize-none py-3")}
          />
        </FormField>

        {errorMessage && (
          <p role="alert" className="text-sm font-medium text-brand">
            {errorMessage}
          </p>
        )}

        <button
          type="submit"
          className="group mt-1 flex h-14 w-full cursor-pointer items-center justify-center gap-2.5 rounded-xl bg-brand font-sans text-base font-semibold text-white shadow-[0_0.875rem_1.875rem_-0.875rem_rgba(139,0,13,0.9)] transition-[transform,background-color] duration-300 ease-out-expo hover:-translate-y-0.5 hover:bg-brand-hover focus-visible:outline-2 focus-visible:outline-sky"
        >
          {content.submitLabel}
          <ArrowRight
            aria-hidden="true"
            className="size-4 transition-transform duration-500 ease-out-expo group-hover:translate-x-1"
          />
        </button>

        <p className="-mt-1 text-sm text-body">{content.privacyNote}</p>
      </form>
    </div>
  );
}

interface FormFieldProps {
  label: string;
  htmlFor: string;
  required?: boolean;
  optionalLabel?: string;
  children: ReactNode;
}

/** Label above a form control, with a red star for required fields. */
function FormField({ label, htmlFor, required, optionalLabel, children }: FormFieldProps) {
  return (
    <div>
      <label htmlFor={htmlFor} className="block text-[0.9375rem] font-semibold text-ink">
        {label}
        {required && <span className="text-brand"> *</span>}
        {optionalLabel && <span className="font-normal text-muted"> {optionalLabel}</span>}
      </label>
      {children}
    </div>
  );
}
