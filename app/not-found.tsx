import React from 'react';
import Link from 'next/link';
import { ArrowLeft, Home } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#0B0F19] text-[#F8FAFC] flex items-center justify-center pt-24 pb-16 px-6">
      <div className="max-w-md w-full text-center bg-[#111827] border border-[#1F2937] p-8 sm:p-10 rounded-2xl shadow-xl">
        <span className="text-xs font-mono font-semibold uppercase tracking-wider text-[#06B6D4] bg-[#06B6D4]/10 px-3 py-1 rounded">
          404 &bull; Not Found
        </span>
        <h1 className="text-3xl font-extrabold text-white mt-4 mb-3">
          Page Does Not Exist
        </h1>
        <p className="text-sm text-[#94A3B8] leading-relaxed mb-8">
          The requested page or resource could not be located. It may have been moved, renamed, or is temporarily unavailable.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link href="/" className="btn-primary w-full sm:w-auto text-xs py-2.5">
            <Home className="w-3.5 h-3.5" />
            <span>Return to Home</span>
          </Link>
          <Link href="/services" className="btn-secondary w-full sm:w-auto text-xs py-2.5">
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>View Services</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
