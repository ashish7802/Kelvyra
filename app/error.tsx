'use client';

import React, { useEffect } from 'react';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('Application error boundary triggered:', error);
  }, [error]);

  return (
    <div className="min-h-[60vh] flex items-center justify-center p-6 text-center">
      <div className="max-w-md w-full bg-[#111827] border border-[#1F2937] p-8 rounded-2xl shadow-xl">
        <div className="w-12 h-12 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 flex items-center justify-center mx-auto mb-4 font-mono font-bold text-xl">
          !
        </div>
        <h2 className="text-xl font-bold text-white mb-2">Something went wrong</h2>
        <p className="text-xs text-[#94A3B8] leading-relaxed mb-6">
          An unexpected error occurred while processing your request.
        </p>
        <button
          type="button"
          onClick={() => reset()}
          className="inline-flex items-center justify-center px-5 py-2.5 bg-[#06B6D4] hover:bg-[#0EA5E9] text-white font-semibold text-xs rounded-lg transition-colors cursor-pointer"
        >
          Try again
        </button>
      </div>
    </div>
  );
}
