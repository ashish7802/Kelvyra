'use client';

import React, { useState } from 'react';
import { createClientBrowser } from '@/lib/supabase/client';
import Link from 'next/link';

export default function ResetPasswordPage() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const supabase = createClientBrowser();

  const handleReset = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setSuccessMsg(null);
    setErrorMsg(null);

    try {
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/auth/callback?next=/admin`,
      });
      if (error) throw error;
      setSuccessMsg('A secure password reset link has been dispatched to your email.');
    } catch (err: any) {
      setErrorMsg(err.message || 'Error occurred during reset.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="min-h-screen flex items-center justify-center pt-24 pb-12">
      <div className="w-full max-w-md bg-[#0d0d0d] border border-white/5 rounded-2xl p-8 backdrop-blur-md shadow-2xl">
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2 font-display font-bold text-xl text-white mb-3">
            <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '28px', height: '28px' }}>
              <path d="M25 15V85M25 50L65 15M35 42L75 85" stroke="#10b981" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <span>KELVYRA</span>
          </Link>
          <h2 className="text-2xl font-bold font-display text-white">Reset Console Access</h2>
          <p className="text-sm text-gray-500 mt-2">Enter email to recover access credentials.</p>
        </div>

        {errorMsg && (
          <div className="bg-red-950/30 border border-red-500/20 text-red-400 p-3 rounded-lg text-sm mb-4">
            {errorMsg}
          </div>
        )}

        {successMsg && (
          <div className="bg-emerald-950/30 border border-emerald-500/20 text-emerald-400 p-3 rounded-lg text-sm mb-4">
            {successMsg}
          </div>
        )}

        <form onSubmit={handleReset} className="space-y-4">
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-mono text-gray-400 uppercase">Email Address</label>
            <input 
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="form-input text-sm" 
              placeholder="CTO email"
              required 
            />
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="w-full btn btn-accent py-2.5 rounded-lg font-bold text-sm cursor-pointer mt-4"
          >
            {loading ? 'Dispatched...' : 'Transmit Link'}
          </button>
        </form>

        <div className="text-center mt-6">
          <Link href="/auth/login" className="text-xs text-gray-400 hover:text-white transition-colors underline">
            Back to console login
          </Link>
        </div>
      </div>
    </section>
  );
}
