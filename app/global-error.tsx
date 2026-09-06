'use client';

import React from 'react';

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body className="bg-[#0B0F19] text-[#F8FAFC] min-h-screen flex items-center justify-center p-6">
        <div className="max-w-md text-center bg-[#111827] border border-[#1F2937] p-8 rounded-2xl">
          <div className="w-12 h-12 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 flex items-center justify-center mx-auto mb-4 font-mono font-bold text-xl">
            !
          </div>
          <h2 className="text-xl font-bold text-white mb-2">Application Error</h2>
          <p className="text-xs text-[#94A3B8] leading-relaxed mb-6">
            An unexpected system error occurred while rendering.
          </p>
          <button
            type="button"
            onClick={() => reset()}
            className="inline-flex items-center justify-center px-5 py-2.5 bg-[#06B6D4] hover:bg-[#0EA5E9] text-white font-semibold text-xs rounded-lg transition-colors cursor-pointer"
          >
            Try again
          </button>
        </div>
      </body>
    </html>
  );
}
