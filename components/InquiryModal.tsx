'use client';

import React, { useState, useEffect } from 'react';
import { X, ArrowRight, CheckCircle2, AlertCircle } from 'lucide-react';
import { submitInquiry } from '@/actions/contact';

export default function InquiryModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleClose = () => {
    setIsOpen(false);
    document.body.style.overflow = '';
    setErrorMessage(null);
  };

  useEffect(() => {
    const handleOpen = () => {
      setIsOpen(true);
      document.body.style.overflow = 'hidden';
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleClose();
    };

    window.addEventListener('open-inquiry-modal', handleOpen);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('open-inquiry-modal', handleOpen);
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage(null);

    const formData = new FormData(e.currentTarget);

    try {
      const result = await submitInquiry(null, formData);
      if (result.success) {
        setToastMessage(result.message || 'Inquiry submitted successfully.');
        setTimeout(() => setToastMessage(null), 6000);
        handleClose();
      } else {
        setErrorMessage(result.message || 'Please check your input fields.');
      }
    } catch {
      setErrorMessage('Network error. Please email contact@kelvyra.in directly.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen && !toastMessage) return null;

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 z-[70] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-heading"
          onClick={(e) => {
            if (e.target === e.currentTarget) handleClose();
          }}
        >
          <div className="bg-[#0B1120] border border-white/[0.12] rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto p-6 sm:p-8 shadow-2xl relative">
            <button
              type="button"
              onClick={handleClose}
              aria-label="Close modal"
              className="absolute top-5 right-5 p-1.5 rounded-lg text-[#94A3B8] hover:text-white hover:bg-white/[0.06] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <h2 id="modal-heading" className="text-2xl font-bold text-white tracking-tight pr-8">
              Start Your Project
            </h2>
            <p className="text-sm text-[#94A3B8] mt-1.5 mb-6 leading-relaxed">
              Share your requirements below and we will respond within 24 business hours.
            </p>

            {errorMessage && (
              <div className="bg-red-950/40 border border-red-500/30 text-red-300 px-4 py-3 rounded-xl text-xs mb-5 flex items-start gap-2.5">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{errorMessage}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} id="project-inquiry-form" className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="user-name" className="block text-[11px] font-mono uppercase tracking-wider text-[#94A3B8] mb-1.5">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="user-name"
                    name="name"
                    className="form-input-custom text-sm py-2.5"
                    placeholder="Your full name"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="user-email" className="block text-[11px] font-mono uppercase tracking-wider text-[#94A3B8] mb-1.5">
                    Work Email *
                  </label>
                  <input
                    type="email"
                    id="user-email"
                    name="email"
                    className="form-input-custom text-sm py-2.5"
                    placeholder="you@company.com"
                    required
                  />
                </div>
              </div>

              <div>
                <label htmlFor="project-type" className="block text-[11px] font-mono uppercase tracking-wider text-[#94A3B8] mb-1.5">
                  Service Interest *
                </label>
                <select
                  id="project-type"
                  name="serviceType"
                  className="form-input-custom text-sm py-2.5 cursor-pointer"
                  defaultValue="Web Development"
                  required
                >
                  <option value="Web Development">Web Development</option>
                  <option value="B2B Lead Generation">B2B Lead Generation</option>
                  <option value="Both">Both (Web + Lead Gen)</option>
                </select>
              </div>

              <div>
                <label htmlFor="project-details" className="block text-[11px] font-mono uppercase tracking-wider text-[#94A3B8] mb-1.5">
                  Project Details *
                </label>
                <textarea
                  id="project-details"
                  name="details"
                  rows={4}
                  className="form-input-custom text-sm py-2.5"
                  placeholder="Briefly describe your goals, deliverables, or target ICP..."
                  required
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-primary w-full justify-center py-3 text-sm"
              >
                <span>{isSubmitting ? 'Sending...' : 'Send Inquiry'}</span>
                {!isSubmitting && <ArrowRight className="w-4 h-4" />}
              </button>
            </form>
          </div>
        </div>
      )}

      {toastMessage && (
        <div
          className="fixed bottom-5 right-5 z-[80] bg-emerald-950/95 border border-emerald-500/40 text-emerald-200 px-4 py-3 rounded-xl text-xs font-medium shadow-2xl flex items-center gap-2.5 cursor-pointer max-w-sm"
          role="alert"
          onClick={() => setToastMessage(null)}
          title="Click to dismiss"
        >
          <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-400" />
          <span className="leading-relaxed">{toastMessage}</span>
        </div>
      )}
    </>
  );
}
