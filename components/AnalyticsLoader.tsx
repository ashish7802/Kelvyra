'use client';

import { useEffect } from 'react';
import { CANONICAL_HOST } from '@/lib/config/site';

const GTM_ID = 'GTM-TPL9RRGP';

declare global {
  interface Window {
    dataLayer?: unknown[];
    __kelvyraGtmLoaded?: boolean;
  }
}

/**
 * Loads Google Tag Manager strictly on the approved production hostname
 * (`www.kelvyra.in`) immediately after mount (async, non-blocking) so
 * fast visits are captured while localhost/preview URLs never pollute GA4.
 */
export default function AnalyticsLoader() {
  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.location.hostname !== CANONICAL_HOST) return;
    if (window.__kelvyraGtmLoaded) return;

    window.__kelvyraGtmLoaded = true;
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });

    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`;
    document.head.appendChild(script);
  }, []);

  return null;
}
