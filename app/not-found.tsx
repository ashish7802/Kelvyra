import React from 'react';
import Link from 'next/link';
import { ArrowLeft, Home } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen agency-hero flex items-center justify-center pt-24 pb-16 px-6">
      <div className="relative z-10 max-w-md w-full text-center card-studio p-9 sm:p-11">
        <span className="agency-eyebrow mb-4">404 &bull; Not Found</span>
        <h1 className="text-3xl font-extrabold text-white mt-4 mb-3 tracking-tight">
          Page Does Not Exist
        </h1>
        <p className="text-sm text-[#94A3B8] leading-relaxed mb-8">
          The requested page or resource could not be located. It may have been moved, renamed, or is unavailable.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link href="/" className="btn-primary w-full sm:w-auto text-xs py-2.5 px-5">
            <Home className="w-3.5 h-3.5" />
            <span>Return Home</span>
          </Link>
          <Link href="/services" className="btn-secondary w-full sm:w-auto text-xs py-2.5 px-5">
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>View Services</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
