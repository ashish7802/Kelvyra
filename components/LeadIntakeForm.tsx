'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Send,
  AlertCircle,
} from 'lucide-react';
import { submitProjectInquiry, LeadSubmissionResponse } from '@/actions/leads';
import { SITE_CONFIG } from '@/lib/config/site';

interface FormState {
  serviceInterests: string[];
  budgetRange: string;
  timeline: string;
  businessChallenge: string;
  projectDescription: string;
  fullName: string;
  email: string;
  phone: string;
  companyName: string;
  websiteUrl: string;
  referralSource: string;
  privacyConsent: boolean;
  website_confirm: string; // Honeypot
}

export default function LeadIntakeForm() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<FormState>({
    serviceInterests: [],
    budgetRange: '',
    timeline: '',
    businessChallenge: '',
    projectDescription: '',
    fullName: '',
    email: '',
    phone: '',
    companyName: '',
    websiteUrl: '',
    referralSource: '',
    privacyConsent: false,
    website_confirm: '',
  });

  const [customServiceText, setCustomServiceText] = useState('');
  const [formLoadedAt, setFormLoadedAt] = useState<number>(0);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitResult, setSubmitResult] = useState<LeadSubmissionResponse | null>(null);

  useEffect(() => {
    setFormLoadedAt(Date.now());
  }, []);

  const toggleService = (serviceId: string) => {
    setFormData(prev => {
      const exists = prev.serviceInterests.includes(serviceId);
      const updated = exists
        ? prev.serviceInterests.filter(s => s !== serviceId)
        : [...prev.serviceInterests, serviceId];
      return { ...prev, serviceInterests: updated };
    });
    if (errors.serviceInterests) {
      setErrors(prev => ({ ...prev, serviceInterests: '' }));
    }
  };

  const validateStep = (currentStep: number): boolean => {
    const newErrors: Record<string, string> = {};

    if (currentStep === 1) {
      if (formData.serviceInterests.length === 0) {
        newErrors.serviceInterests = 'Please select at least one service category or Custom Requirement.';
      }
      if (
        formData.serviceInterests.includes('Custom Requirement') &&
        customServiceText.trim().length > 0 &&
        formData.projectDescription.trim().length === 0
      ) {
        setFormData(prev => ({
          ...prev,
          projectDescription: customServiceText.trim(),
        }));
      }
    } else if (currentStep === 2) {
      if (!formData.budgetRange) {
        newErrors.budgetRange = 'Please select an engagement scope.';
      }
      if (!formData.timeline) {
        newErrors.timeline = 'Please select your target launch timeline.';
      }
    } else if (currentStep === 3) {
      if (!formData.projectDescription || formData.projectDescription.trim().length < 10) {
        newErrors.projectDescription =
          'Please describe your project requirements in at least 10 characters.';
      }
    } else if (currentStep === 4) {
      if (!formData.fullName || formData.fullName.trim().length < 2) {
        newErrors.fullName = 'Please enter your full name.';
      }
      if (
        !formData.email ||
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
      ) {
        newErrors.email = 'Please provide a valid work email address.';
      }
      if (!formData.privacyConsent) {
        newErrors.privacyConsent = 'You must agree to the privacy policy to submit.';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(step)) {
      setStep(prev => Math.min(prev + 1, 4));
      window.scrollTo({ top: 300, behavior: 'smooth' });
    }
  };

  const handleBack = () => {
    setStep(prev => Math.max(prev - 1, 1));
    window.scrollTo({ top: 300, behavior: 'smooth' });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateStep(4)) return;

    setIsSubmitting(true);
    setErrors({});
    setSubmitError(null);

    try {
      const response = await submitProjectInquiry({
        ...formData,
        formLoadedAt,
      });

      if (response.success) {
        setSubmitResult(response);
      } else {
        if (response.errors) {
          const flatErrors: Record<string, string> = {};
          for (const [key, msgs] of Object.entries(response.errors)) {
            flatErrors[key] = msgs[0];
          }
          setErrors(flatErrors);
        }
        setSubmitError(response.message || 'Error submitting inquiry. Please check your entries.');
      }
    } catch (err) {
      console.error('Submission failed:', err);
      setSubmitError('Unable to submit inquiry at this moment. Please email contact@kelvyra.in directly.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Success Confirmation Screen
  if (submitResult) {
    return (
      <div className="bg-[#0D1322] border border-[#1E293B] rounded-2xl p-8 sm:p-12 text-center max-w-2xl mx-auto shadow-2xl">
        <div className="w-16 h-16 bg-[#10B981]/20 text-[#10B981] rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle2 className="w-10 h-10" />
        </div>

        <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">
          Inquiry Successfully Dispatched
        </h2>

        <p className="text-sm sm:text-base text-[#94A3B8] max-w-lg mx-auto leading-relaxed mb-6">
          {submitResult.message}
        </p>

        {/* Score Card preview */}
        {submitResult.score !== undefined && (
          <div className="bg-[#111827] border border-[#1F2937] rounded-xl p-5 mb-8 text-left">
            <div className="flex items-center justify-between border-b border-[#1F2937] pb-3 mb-3">
              <span className="text-xs font-semibold text-[#94A3B8] uppercase">System Fit Score</span>
              <span className="text-xs font-mono font-bold bg-[#06B6D4]/20 text-[#06B6D4] px-2.5 py-1 rounded">
                {submitResult.priority?.toUpperCase()} PRIORITY
              </span>
            </div>
            <div className="text-2xl font-bold text-white mb-1">
              {submitResult.score} <span className="text-sm font-normal text-[#64748B]">/ 100</span>
            </div>
            <p className="text-xs text-[#94A3B8]">
              Your requirements match our engineering capabilities. A confirmation receipt has been sent to your email.
            </p>
          </div>
        )}

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link href="/" className="btn-secondary w-full sm:w-auto">
            Return to Homepage
          </Link>
          <Link href="/work" className="btn-primary w-full sm:w-auto">
            Explore Selected Work
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#0D1322] border border-[#1E293B] rounded-2xl p-6 sm:p-10 shadow-2xl max-w-3xl mx-auto">
      {/* Multi-step progress indicator */}
      <div className="mb-8">
        <div className="flex items-center justify-between text-xs font-semibold text-[#94A3B8] mb-2 uppercase tracking-wider">
          <span>Step {step} of 4</span>
          <span>
            {step === 1 && 'Scope of Work'}
            {step === 2 && 'Scope & Timeline'}
            {step === 3 && 'Project Requirements'}
            {step === 4 && 'Contact & Submission'}
          </span>
        </div>
        <div className="w-full bg-[#1F2937] h-2 rounded-full overflow-hidden">
          <div
            className="bg-gradient-to-r from-[#06B6D4] to-[#0EA5E9] h-full transition-all duration-300 rounded-full"
            style={{ width: `${(step / 4) * 100}%` }}
          />
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        {/* Spam Honeypot (hidden from human view) */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor="website_confirm">Do not fill this field</label>
          <input
            type="text"
            id="website_confirm"
            name="website_confirm"
            tabIndex={-1}
            autoComplete="off"
            value={formData.website_confirm}
            onChange={e => setFormData({ ...formData, website_confirm: e.target.value })}
          />
        </div>

        {/* STEP 1: SERVICES */}
        {step === 1 && (
          <div className="space-y-6">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-white mb-1.5">
                What capabilities do you require?
              </h2>
              <p className="text-sm text-[#94A3B8]">
                Select all service areas relevant to your project.
              </p>
            </div>

            {errors.serviceInterests && (
              <div className="flex items-center gap-2 text-xs text-red-400 bg-red-950/30 border border-red-900/50 p-3 rounded-lg">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{errors.serviceInterests}</span>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {SITE_CONFIG.services.map(service => {
                const isSelected = formData.serviceInterests.includes(service.title);
                return (
                  <button
                    type="button"
                    key={service.id}
                    onClick={() => toggleService(service.title)}
                    className={`text-left p-4 rounded-xl border transition-all ${
                      isSelected
                        ? 'bg-[#151D30] border-[#06B6D4] shadow-md shadow-[#06B6D4]/10'
                        : 'bg-[#111827] border-[#1F2937] hover:border-[#374151]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3 mb-1.5">
                      <span className="text-sm font-bold text-white">{service.title}</span>
                      <div
                        className={`w-5 h-5 shrink-0 rounded-md border flex items-center justify-center transition-colors ${
                          isSelected
                            ? 'bg-[#06B6D4] border-[#06B6D4] text-white'
                            : 'border-[#374151] bg-[#0E1526]'
                        }`}
                      >
                        {isSelected && <CheckCircle2 className="w-3.5 h-3.5" />}
                      </div>
                    </div>
                    <p className="text-xs text-[#94A3B8] line-clamp-2">{service.shortDescription}</p>
                  </button>
                );
              })}

              {/* Custom Requirement Option */}
              {(() => {
                const isCustomSelected = formData.serviceInterests.includes('Custom Requirement');
                return (
                  <div
                    className={`sm:col-span-2 rounded-xl border transition-all ${
                      isCustomSelected
                        ? 'bg-[#0D1E22] border-[#10B981] shadow-md shadow-[#10B981]/10'
                        : 'bg-[#111827]/70 border-dashed border-[#334155] hover:border-[#06B6D4]/60'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => toggleService('Custom Requirement')}
                      className="w-full text-left p-4 cursor-pointer"
                    >
                      <div className="flex items-center justify-between gap-3 mb-1">
                        <span className="text-sm font-bold text-white">
                          Other / Custom Project Requirement
                        </span>
                        <div
                          className={`w-5 h-5 shrink-0 rounded-md border flex items-center justify-center transition-colors ${
                            isCustomSelected
                              ? 'bg-[#10B981] border-[#10B981] text-white'
                              : 'border-[#374151] bg-[#0E1526]'
                          }`}
                        >
                          {isCustomSelected && <CheckCircle2 className="w-3.5 h-3.5" />}
                        </div>
                      </div>
                      <p className="text-xs text-[#94A3B8]">
                        Have a unique idea or custom scope? Tell us directly in your own words.
                      </p>
                    </button>

                    {isCustomSelected && (
                      <div className="px-4 pb-4">
                        <input
                          type="text"
                          value={customServiceText}
                          onChange={e => setCustomServiceText(e.target.value)}
                          placeholder="Briefly describe what you want to build or need..."
                          className="form-input-custom text-sm py-2.5"
                        />
                        <p className="text-[11px] text-[#64748B] mt-1.5">
                          We&apos;ll carry this straight into your project brief on Step 3.
                        </p>
                      </div>
                    )}
                  </div>
                );
              })()}
            </div>
          </div>
        )}

        {/* STEP 2: ENGAGEMENT SCOPE & TIMELINE */}
        {step === 2 && (
          <div className="space-y-8">
            {/* Engagement Scope */}
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-white mb-1.5">
                Which engagement scope fits your project?
              </h2>
              <p className="text-sm text-[#94A3B8] mb-4">
                All engagements are custom-scoped around your deliverables—no fixed packages.
              </p>

              {errors.budgetRange && (
                <div className="flex items-center gap-2 text-xs text-red-400 bg-red-950/30 border border-red-900/50 p-3 rounded-lg mb-3">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{errors.budgetRange}</span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {SITE_CONFIG.engagementScopes.map(scope => {
                  const isSelected = formData.budgetRange === scope.id;
                  return (
                    <button
                      type="button"
                      key={scope.id}
                      onClick={() => {
                        setFormData({ ...formData, budgetRange: scope.id });
                        if (errors.budgetRange) setErrors(prev => ({ ...prev, budgetRange: '' }));
                      }}
                      className={`text-left p-4 rounded-xl border transition-all ${
                        isSelected
                          ? 'bg-[#151D30] border-[#06B6D4]'
                          : 'bg-[#111827] border-[#1F2937] hover:border-[#374151]'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-sm font-bold text-white">{scope.label}</span>
                        {isSelected && <CheckCircle2 className="w-4 h-4 text-[#06B6D4]" />}
                      </div>
                      <span className="text-xs text-[#94A3B8]">{scope.description}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Target Timeline */}
            <div>
              <h3 className="text-base font-bold text-white mb-1.5">
                Target Delivery Timeline
              </h3>
              <p className="text-xs text-[#94A3B8] mb-3">
                When do you need the platform or system deployed?
              </p>

              {errors.timeline && (
                <div className="flex items-center gap-2 text-xs text-red-400 bg-red-950/30 border border-red-900/50 p-3 rounded-lg mb-3">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{errors.timeline}</span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {SITE_CONFIG.timelineOptions.map(option => {
                  const isSelected = formData.timeline === option.id;
                  return (
                    <button
                      type="button"
                      key={option.id}
                      onClick={() => {
                        setFormData({ ...formData, timeline: option.id });
                        if (errors.timeline) setErrors(prev => ({ ...prev, timeline: '' }));
                      }}
                      className={`text-left p-3.5 rounded-xl border transition-all ${
                        isSelected
                          ? 'bg-[#151D30] border-[#06B6D4]'
                          : 'bg-[#111827] border-[#1F2937] hover:border-[#374151]'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-semibold text-white">{option.label}</span>
                        {isSelected && <CheckCircle2 className="w-4 h-4 text-[#06B6D4]" />}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* STEP 3: REQUIREMENTS & CHALLENGES */}
        {step === 3 && (
          <div className="space-y-6">
            <div>
              <h3 className="text-xl sm:text-2xl font-bold text-white mb-1.5">
                Tell us about your project requirements
              </h3>
              <p className="text-sm text-[#94A3B8]">
                Provide specifications or technical expectations for our review.
              </p>
            </div>

            <div>
              <label
                htmlFor="projectDescription"
                className="block text-xs font-semibold uppercase tracking-wider text-[#94A3B8] mb-2"
              >
                Project Overview &amp; Key Goals *
              </label>
              <textarea
                id="projectDescription"
                rows={5}
                required
                value={formData.projectDescription}
                onChange={e => {
                  setFormData({ ...formData, projectDescription: e.target.value });
                  if (errors.projectDescription) setErrors(prev => ({ ...prev, projectDescription: '' }));
                }}
                placeholder="Describe what you want to build, specific functionality needed, target audience, or integration points..."
                className="form-input-custom"
              />
              {errors.projectDescription && (
                <p className="text-xs text-red-400 mt-1.5">{errors.projectDescription}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="businessChallenge"
                className="block text-xs font-semibold uppercase tracking-wider text-[#94A3B8] mb-2"
              >
                Current Challenge or Friction (Optional)
              </label>
              <input
                type="text"
                id="businessChallenge"
                value={formData.businessChallenge}
                onChange={e => setFormData({ ...formData, businessChallenge: e.target.value })}
                placeholder="e.g. Existing website has poor conversion, manual lead qualification is too slow..."
                className="form-input-custom"
              />
            </div>
          </div>
        )}

        {/* STEP 4: CONTACT & VERIFICATION */}
        {step === 4 && (
          <div className="space-y-6">
            <div>
              <h3 className="text-xl sm:text-2xl font-bold text-white mb-1.5">
                Contact &amp; Corporate Details
              </h3>
              <p className="text-sm text-[#94A3B8]">
                We will send the initial scoping assessment and confirmation here.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="fullName"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#94A3B8] mb-1.5"
                >
                  Full Name *
                </label>
                <input
                  type="text"
                  id="fullName"
                  required
                  value={formData.fullName}
                  onChange={e => {
                    setFormData({ ...formData, fullName: e.target.value });
                    if (errors.fullName) setErrors(prev => ({ ...prev, fullName: '' }));
                  }}
                  placeholder="Alex Morgan"
                  className="form-input-custom"
                />
                {errors.fullName && <p className="text-xs text-red-400 mt-1">{errors.fullName}</p>}
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#94A3B8] mb-1.5"
                >
                  Work Email *
                </label>
                <input
                  type="email"
                  id="email"
                  required
                  value={formData.email}
                  onChange={e => {
                    setFormData({ ...formData, email: e.target.value });
                    if (errors.email) setErrors(prev => ({ ...prev, email: '' }));
                  }}
                  placeholder="alex@company.com"
                  className="form-input-custom"
                />
                {errors.email && <p className="text-xs text-red-400 mt-1">{errors.email}</p>}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="companyName"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#94A3B8] mb-1.5"
                >
                  Company / Organization
                </label>
                <input
                  type="text"
                  id="companyName"
                  value={formData.companyName}
                  onChange={e => setFormData({ ...formData, companyName: e.target.value })}
                  placeholder="Acme Systems"
                  className="form-input-custom"
                />
              </div>

              <div>
                <label
                  htmlFor="phone"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#94A3B8] mb-1.5"
                >
                  Phone / WhatsApp (Optional)
                </label>
                <input
                  type="tel"
                  id="phone"
                  value={formData.phone}
                  onChange={e => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="+91 98765 43210"
                  className="form-input-custom"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="websiteUrl"
                className="block text-xs font-semibold uppercase tracking-wider text-[#94A3B8] mb-1.5"
              >
                Current Website URL (Optional)
              </label>
              <input
                type="text"
                id="websiteUrl"
                value={formData.websiteUrl}
                onChange={e => setFormData({ ...formData, websiteUrl: e.target.value })}
                placeholder="https://example.com"
                className="form-input-custom"
              />
            </div>

            {/* Privacy Agreement */}
            <div className="pt-2 border-t border-[#1F2937]">
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  id="privacyConsent"
                  checked={formData.privacyConsent}
                  onChange={e => {
                    setFormData({ ...formData, privacyConsent: e.target.checked });
                    if (errors.privacyConsent) setErrors(prev => ({ ...prev, privacyConsent: '' }));
                  }}
                  className="mt-1 w-4 h-4 text-[#06B6D4] rounded border-[#1F2937] focus:ring-[#06B6D4] bg-[#111827]"
                />
                <span className="text-xs text-[#94A3B8] leading-relaxed">
                  I agree to have Kelvyra process my project details and contact me regarding this enquiry in accordance with the{' '}
                  <Link href="/privacy" className="text-[#06B6D4] underline" target="_blank">
                    Privacy Policy
                  </Link>
                  .
                </span>
              </label>
              {errors.privacyConsent && (
                <p className="text-xs text-red-400 mt-1.5">{errors.privacyConsent}</p>
              )}
            </div>
          </div>
        )}

        {/* Error notification banner */}
        {submitError && (
          <div className="mt-6 p-4 rounded-xl bg-red-950/40 border border-red-800/50 text-red-300 text-sm flex items-start gap-3">
            <AlertCircle className="w-5 h-5 shrink-0 mt-0.5 text-red-400" />
            <span>{submitError}</span>
          </div>
        )}

        {/* Navigation Buttons */}
        <div className="mt-8 pt-6 border-t border-[#1F2937] flex items-center justify-between gap-4">
          {step > 1 ? (
            <button
              type="button"
              onClick={handleBack}
              disabled={isSubmitting}
              className="btn-secondary"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back</span>
            </button>
          ) : (
            <div />
          )}

          {step < 4 ? (
            <button
              type="button"
              onClick={handleNext}
              className="btn-primary"
            >
              <span>Continue</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="submit"
              disabled={isSubmitting}
              className="btn-primary"
            >
              {isSubmitting ? (
                <>
                  <span className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                  <span>Transmitting...</span>
                </>
              ) : (
                <>
                  <span>Submit Project Inquiry</span>
                  <Send className="w-4 h-4" />
                </>
              )}
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
