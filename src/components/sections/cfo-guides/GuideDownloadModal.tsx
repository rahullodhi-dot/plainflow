"use client";

import { useState } from "react";
import { Check, Download, X } from "lucide-react";

import type { CfoGuideItem } from "@/types";

interface GuideDownloadModalProps {
  guide: CfoGuideItem | null;
  isOpen: boolean;
  onClose: () => void;
}

/**
 * Interactive Guide Download Modal Form.
 *
 * Sourced directly from GuideForm.dc.html:
 * Two-step experience:
 * 1. Simple form: First name, Last name, Work email, Company, and Goal select.
 * 2. Instant fulfillment: direct PDF download trigger with success confirmation.
 */
export function GuideDownloadModal({
  guide,
  isOpen,
  onClose,
}: GuideDownloadModalProps) {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    company: "",
    improve: "close",
    notes: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  if (!isOpen || !guide) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.firstName || !formData.email || !formData.company) {
      setErrorMessage("Please fill in all required fields.");
      return;
    }
    setErrorMessage("");
    setIsSubmitted(true);

    // Auto-trigger PDF download
    const link = document.createElement("a");
    link.href = guide.pdfUrl ?? "/documents/Plainflow-CFO-Field-Guide.pdf";
    link.download = `${guide.id}.pdf`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleReset = () => {
    setIsSubmitted(false);
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-md sm:p-6"
      onClick={handleReset}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-[1.75rem] bg-white p-6 shadow-2xl sm:p-10"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={handleReset}
          aria-label="Close modal"
          className="absolute top-5 right-5 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#F7F7F8] text-body transition-colors hover:bg-sky-soft/30 hover:text-ink"
        >
          <X className="h-4.5 w-4.5" />
        </button>

        {!isSubmitted ? (
          <div>
            <span className="font-mono text-xs font-semibold tracking-wider text-sky-deep uppercase">
              Free CFO Guide · {guide.category}
            </span>

            <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight text-ink sm:text-[1.75rem]">
              {guide.title}
            </h3>

            <p className="mt-2 text-sm leading-relaxed text-[#4A4A52]">
              Fill out the details below to receive your instant PDF copy.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block font-sans text-xs font-semibold text-ink">
                    First name <span className="text-brand">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.firstName}
                    onChange={(e) =>
                      setFormData({ ...formData, firstName: e.target.value })
                    }
                    placeholder="First name"
                    className="mt-1.5 h-11 w-full rounded-xl border border-sky-soft/70 px-3.5 text-sm text-ink focus:border-brand focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-sans text-xs font-semibold text-ink">
                    Last name
                  </label>
                  <input
                    type="text"
                    value={formData.lastName}
                    onChange={(e) =>
                      setFormData({ ...formData, lastName: e.target.value })
                    }
                    placeholder="Last name"
                    className="mt-1.5 h-11 w-full rounded-xl border border-sky-soft/70 px-3.5 text-sm text-ink focus:border-brand focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block font-sans text-xs font-semibold text-ink">
                    Work email <span className="text-brand">*</span>
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    placeholder="you@company.com"
                    className="mt-1.5 h-11 w-full rounded-xl border border-sky-soft/70 px-3.5 text-sm text-ink focus:border-brand focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-sans text-xs font-semibold text-ink">
                    Company <span className="text-brand">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.company}
                    onChange={(e) =>
                      setFormData({ ...formData, company: e.target.value })
                    }
                    placeholder="Company name"
                    className="mt-1.5 h-11 w-full rounded-xl border border-sky-soft/70 px-3.5 text-sm text-ink focus:border-brand focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block font-sans text-xs font-semibold text-ink">
                  What would you like to improve?
                </label>
                <select
                  value={formData.improve}
                  onChange={(e) =>
                    setFormData({ ...formData, improve: e.target.value })
                  }
                  className="mt-1.5 h-11 w-full rounded-xl border border-sky-soft/70 px-3.5 text-sm text-ink focus:border-brand focus:outline-none"
                >
                  <option value="close">Faster month-end close</option>
                  <option value="consolidation">Multi-entity consolidation</option>
                  <option value="intercompany">Intercompany and eliminations</option>
                  <option value="reporting">Management and board reporting</option>
                  <option value="audit">Audit and IPO readiness</option>
                  <option value="ai">AI in our finance stack</option>
                  <option value="other">Something else</option>
                </select>
              </div>

              <div>
                <label className="block font-sans text-xs font-semibold text-ink">
                  Anything else we should know?{" "}
                  <span className="font-normal text-body">(optional)</span>
                </label>
                <textarea
                  rows={2}
                  value={formData.notes}
                  onChange={(e) =>
                    setFormData({ ...formData, notes: e.target.value })
                  }
                  placeholder="Your ERP systems, reporting challenges or close timeline"
                  className="mt-1.5 w-full rounded-xl border border-sky-soft/70 p-3 text-sm text-ink focus:border-brand focus:outline-none"
                />
              </div>

              {errorMessage && (
                <p className="text-sm font-medium text-brand">{errorMessage}</p>
              )}

              <button
                type="submit"
                className="mt-4 flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-brand font-sans text-sm font-semibold text-white shadow-md transition-all hover:bg-brand-bright"
              >
                <Download className="h-4 w-4" />
                <span>Download the Guide</span>
              </button>

              <p className="text-center font-sans text-xs text-body">
                We keep your details strictly private. No spam.
              </p>
            </form>
          </div>
        ) : (
          /* Confirmation Success Screen */
          <div className="py-8 text-center">
            <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-success text-white shadow-lg">
              <Check className="h-8 w-8 stroke-[3]" />
            </span>

            <h3 className="mt-6 font-display text-2xl font-semibold text-ink sm:text-3xl">
              Your guide is ready!
            </h3>

            <p className="mx-auto mt-3 max-w-sm font-sans text-sm leading-relaxed text-[#4A4A52]">
              Check your downloads folder for{" "}
              <strong>Plainflow-CFO-Field-Guide.pdf</strong>.
            </p>

            <div className="mt-8 flex justify-center gap-4">
              <a
                href={guide.pdfUrl ?? "/documents/Plainflow-CFO-Field-Guide.pdf"}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center gap-2 rounded-full bg-brand px-6 text-sm font-semibold text-white shadow-md transition-all hover:bg-brand-bright"
              >
                <Download className="h-4 w-4" />
                <span>Open PDF in new tab</span>
              </a>
            </div>

            <p className="mt-8 font-sans text-xs text-body">
              Thanks {formData.firstName}. Our finance team will follow up if you
              need any assistance with {formData.improve}.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
