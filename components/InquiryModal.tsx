'use client';

import React, { useState, useEffect } from 'react';
import { submitInquiry } from '@/actions/contact';

export default function InquiryModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    const handleOpen = () => {
      setIsOpen(true);
      document.body.style.overflow = 'hidden';
    };
    
    window.addEventListener('open-inquiry-modal', handleOpen);
    return () => {
      window.removeEventListener('open-inquiry-modal', handleOpen);
    };
  }, []);

  const handleClose = () => {
    setIsOpen(false);
    document.body.style.overflow = '';
    setErrorMessage(null);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage(null);

    const formData = new FormData(e.currentTarget);

    try {
      const result = await submitInquiry(null, formData);
      if (result.success) {
        setToastMessage(result.message || 'Inquiry submitted successfully.');
        setTimeout(() => setToastMessage(null), 7000);
        handleClose();
      } else {
        setErrorMessage(result.message || 'Validation failed. Check inputs.');
      }
    } catch (err) {
      setErrorMessage('Critical transmission failure.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen && !toastMessage) return null;

  return (
    <>
      {isOpen && (
        <div className="inquiry-overlay open" role="dialog" aria-modal="true" aria-labelledby="modal-heading">
          <div className="inquiry-modal">
            <button className="modal-close-btn" onClick={handleClose} aria-label="Close modal">×</button>
            <h2 id="modal-heading" className="modal-title gradient-text">Start Your Project</h2>
            <p className="modal-desc">Provide your technical specifications below and our lead developer will contact you within 24 hours.</p>
            
            {errorMessage && (
              <div className="bg-red-950/50 border border-red-500/30 text-red-300 p-3 rounded-lg text-sm mb-4">
                {errorMessage}
              </div>
            )}

            <form onSubmit={handleSubmit} id="project-inquiry-form">
              <div className="form-group-grid">
                <div className="form-group">
                  <label htmlFor="user-name" className="form-label">Full Name</label>
                  <input type="text" id="user-name" name="name" className="form-input" placeholder="Your full name" required />
                </div>
                <div className="form-group">
                  <label htmlFor="user-email" className="form-label">Corporate Email</label>
                  <input type="email" id="user-email" name="email" className="form-input" placeholder="you@company.com" required />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="project-type" className="form-label">Target Capability</label>
                <select id="project-type" name="serviceType" className="form-select" defaultValue="" required>
                  <option value="" disabled>Select service vertical...</option>
                  <option value="custom-web-development">Custom Web Development (React / Next.js)</option>
                  <option value="webgl-3d-experiences">3D Immersive Experience (WebGL)</option>
                  <option value="backend-architecture">Backend & Database Architecture</option>
                  <option value="infrastructure-devops">Core Web Vitals & Performance Audit</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="project-details" className="form-label">Specifications Details</label>
                <textarea id="project-details" name="details" className="form-textarea" placeholder="Detail any specific rendering protocols, database sizes, or target page load times..." required></textarea>
              </div>

              <div className="form-submit-row">
                <button type="submit" disabled={isSubmitting} className="btn btn-accent">
                  {isSubmitting ? 'TRANSMITTING PROTOCOLS...' : 'Transmit Protocols'}
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Success Toast Alert */}
      {toastMessage && (
        <div 
          className="success-toast show cursor-pointer" 
          role="alert"
          onClick={() => setToastMessage(null)}
          title="Click to dismiss"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" className="shrink-0"><polyline points="20 6 9 17 4 12"></polyline></svg>
          <span className="toast-message text-sm leading-relaxed">{toastMessage}</span>
        </div>
      )}
    </>
  );
}
