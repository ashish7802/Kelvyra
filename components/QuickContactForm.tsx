'use client';

import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { Send, CheckCircle2, AlertCircle } from 'lucide-react';
import { submitInquiry } from '@/actions/contact';

const SERVICE_OPTIONS = [
  'Web Development',
  'B2B Lead Generation',
  'Both',
] as const;

export default function QuickContactForm() {
  const searchParams = useSearchParams();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [serviceType, setServiceType] = useState<string>('Web Development');

  useEffect(() => {
    const param = searchParams.get('service');
    if (param && SERVICE_OPTIONS.includes(param as (typeof SERVICE_OPTIONS)[number])) {
      setServiceType(param);
    }
  }, [searchParams]);
  const [details, setDetails] = useState('');
  const [websiteConfirm, setWebsiteConfirm] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [resultMessage, setResultMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setResultMessage(null);
    setErrorMessage(null);

    const formData = new FormData();
    formData.append('name', name);
    formData.append('email', email);
    formData.append('serviceType', serviceType);
    formData.append('details', details);
    formData.append('website_confirm', websiteConfirm);

    try {
      const res = await submitInquiry(null, formData);
      if (res.success) {
        setResultMessage(res.message || 'Thank you! Your message has been received.');
        setName('');
        setEmail('');
        setDetails('');
      } else {
        if (res.errors) {
          const firstError = Object.values(res.errors)[0]?.[0];
          setErrorMessage(firstError || res.message || 'Please check your information.');
        } else {
          setErrorMessage(res.message || 'Failed to submit form.');
        }
      }
    } catch {
      setErrorMessage('A network error occurred. Please reach out to kelvyra@outlook.com directly.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Honeypot */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="qc_website_confirm">Leave blank</label>
        <input
          type="text"
          id="qc_website_confirm"
          name="website_confirm"
          value={websiteConfirm}
          onChange={e => setWebsiteConfirm(e.target.value)}
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      {resultMessage && (
        <div className="p-4 rounded-xl bg-emerald-950/40 border border-emerald-800/50 text-emerald-300 text-sm flex items-start gap-3">
          <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5 text-emerald-400" />
          <span>{resultMessage}</span>
        </div>
      )}

      {errorMessage && (
        <div className="p-4 rounded-xl bg-red-950/40 border border-red-800/50 text-red-300 text-sm flex items-start gap-3">
          <AlertCircle className="w-5 h-5 shrink-0 mt-0.5 text-red-400" />
          <span>{errorMessage}</span>
        </div>
      )}

      <div>
        <label htmlFor="qc-name" className="block text-xs font-semibold uppercase tracking-wider text-[#94A3B8] mb-1.5">
          Your Name *
        </label>
        <input
          type="text"
          id="qc-name"
          required
          value={name}
          onChange={e => setName(e.target.value)}
          placeholder="Alex Morgan"
          className="form-input-custom"
        />
      </div>

      <div>
        <label htmlFor="qc-email" className="block text-xs font-semibold uppercase tracking-wider text-[#94A3B8] mb-1.5">
          Email Address *
        </label>
        <input
          type="email"
          id="qc-email"
          required
          value={email}
          onChange={e => setEmail(e.target.value)}
          placeholder="alex@example.com"
          className="form-input-custom"
        />
      </div>

      <div>
        <label htmlFor="qc-service" className="block text-xs font-semibold uppercase tracking-wider text-[#94A3B8] mb-1.5">
          Service Interested In *
        </label>
        <select
          id="qc-service"
          value={serviceType}
          onChange={e => setServiceType(e.target.value)}
          className="form-input-custom bg-[#0E1526] cursor-pointer"
        >
          {SERVICE_OPTIONS.map(option => (
            <option key={option} value={option} className="bg-[#0E1526]">
              {option}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="qc-details" className="block text-xs font-semibold uppercase tracking-wider text-[#94A3B8] mb-1.5">
          Message &amp; Scope *
        </label>
        <textarea
          id="qc-details"
          rows={4}
          required
          value={details}
          onChange={e => setDetails(e.target.value)}
          placeholder="Briefly describe your objectives or questions..."
          className="form-input-custom"
        />
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="btn-primary w-full justify-center py-3"
      >
        {isSubmitting ? (
          <>
            <span className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin" />
            <span>Sending...</span>
          </>
        ) : (
          <>
            <span>Send Direct Message</span>
            <Send className="w-4 h-4" />
          </>
        )}
      </button>

      <p className="text-[11px] text-[#64748B] text-center mt-2">
        We respond to all technical and project inquiries within 24 business hours.
      </p>
    </form>
  );
}
