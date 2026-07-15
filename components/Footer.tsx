'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { subscribeNewsletter } from '@/actions/newsletter';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{ success: boolean; message: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setIsSubmitting(true);
    setFeedback(null);

    const formData = new FormData();
    formData.append('email', email);

    try {
      const result = await subscribeNewsletter(null, formData);
      if (result.success) {
        setFeedback({ success: true, message: result.message || 'Subscribed successfully.' });
        setEmail('');
      } else {
        setFeedback({ 
          success: false, 
          message: result.errors?.email?.[0] || result.message || 'Subscription failed.' 
        });
      }
    } catch (err) {
      setFeedback({ success: false, message: 'Platform connection error.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link href="/" className="footer-logo">
              <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '24px', height: '24px' }}>
                <path d="M25 15V85M25 50L65 15M35 42L75 85" stroke="var(--primary-emerald)" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <span>KELVYRA</span>
            </Link>
            <p className="footer-brand-desc">Engineering Premium Web Experiences. We build high-performance visual portals for modern companies.</p>
            <div className="footer-socials">
              <a href="https://github.com/ashish7802" className="social-link" aria-label="Github Profile" target="_blank" rel="noreferrer">
                <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/></svg>
              </a>
              <a href="https://linkedin.com/company/kelvyra" className="social-link" aria-label="LinkedIn Page" target="_blank" rel="noreferrer">
                <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
              </a>
            </div>
          </div>

          <div>
            <h4 className="footer-title-sm">Platform</h4>
            <ul className="footer-links">
              <li className="footer-link"><Link href="/#services">Services</Link></li>
              <li className="footer-link"><Link href="/#why-us">Standards</Link></li>
              <li className="footer-link"><Link href="/#process">Lifecycle</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="footer-title-sm">Resources</h4>
            <ul className="footer-links">
              <li className="footer-link"><Link href="/blog">Blog</Link></li>
              <li className="footer-link"><Link href="/#faq">FAQ</Link></li>
              <li className="footer-link"><Link href="/auth/login">Client Login</Link></li>
            </ul>
          </div>

          <div className="footer-newsletter">
            <h4 className="footer-title-sm">Subscribe to Newsletter</h4>
            <p className="newsletter-text">Secure engineering updates and case study briefs, directly to your inbox.</p>
            <form onSubmit={handleSubmit} className="newsletter-form">
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="newsletter-input" 
                placeholder="CTO email address" 
                aria-label="Newsletter email address" 
                required
              />
              <button 
                type="submit" 
                disabled={isSubmitting} 
                className="newsletter-btn"
              >
                {isSubmitting ? '...' : 'Subscribe'}
              </button>
            </form>
            {feedback && (
              <p style={{ 
                color: feedback.success ? 'var(--primary-emerald)' : '#ef4444', 
                fontSize: '0.8rem', 
                marginTop: '0.5rem' 
              }}>
                {feedback.message}
              </p>
            )}
          </div>
        </div>

        <div className="footer-bottom">
          <span className="copyright">© 2026 Kelvyra Inc. All rights reserved. Deployed at the edge.</span>
          <div className="footer-bottom-links">
            <Link className="footer-bottom-link" href="/#faq">Terms of Service</Link>
            <Link className="footer-bottom-link" href="/#faq">Privacy Policy</Link>
            <Link className="footer-bottom-link" href="/#faq">Security SLA</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
