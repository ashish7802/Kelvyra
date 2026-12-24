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
 * (`www.kelvyra.in`) and defers execution until after initial paint so it
 * never contaminates GA4 from localhost/preview URLs or blocks mobile LCP.
 */
export default function AnalyticsLoader() {
  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.location.hostname !== CANONICAL_HOST) return;
    if (window.__kelvyraGtmLoaded) return;

    const loadGtm = () => {
      if (window.__kelvyraGtmLoaded) return;
      window.__kelvyraGtmLoaded = true;
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });

      const script = document.createElement('script');
      script.async = true;
      script.src = `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`;
      document.head.appendChild(script);
    };

    const idleWin = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    if (typeof idleWin.requestIdleCallback === 'function') {
      const id = idleWin.requestIdleCallback(loadGtm, { timeout: 3000 });
      return () => idleWin.cancelIdleCallback?.(id);
    }

    const timer = globalThis.setTimeout(loadGtm, 1500);
    return () => globalThis.clearTimeout(timer);
  }, []);

  return null;
}
