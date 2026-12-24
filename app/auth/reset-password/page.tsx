'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Mail, CheckCircle2, ArrowRight } from 'lucide-react';
import { createClientBrowser } from '@/lib/supabase/client';

export default function ResetPasswordPage() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const supabase = createClientBrowser();

  const handleReset = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);

    if (!supabase) {
      setErrorMsg('Authentication service is not configured.');
      return;
    }

    setLoading(true);
    try {
      const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), {
        redirectTo: `${window.location.origin}/auth/callback?next=/auth/update-password`,
      });
      if (error) throw error;
      setSuccessMsg(
        'Password reset link sent! Check your inbox and open the link to set a new password.'
      );
    } catch (err: unknown) {
      setErrorMsg(
        err instanceof Error ? err.message : 'Unable to send reset link. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="agency-hero min-h-screen flex items-center justify-center pt-28 pb-16 px-4">
      <div className="relative z-10 w-full max-w-md card-studio p-8 sm:p-10 overflow-hidden">
        <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#06B6D4] to-transparent" />

        <div className="text-center mb-8">
          <Link href="/" className="inline-flex flex-col items-center leading-none mb-5">
            <span className="font-[family-name:var(--font-display)] font-extrabold text-[1.6rem] tracking-[-0.04em] bg-gradient-to-b from-white via-[#F1F5F9] to-[#CBD5E1] bg-clip-text text-transparent">
              Kelvyra
              <span className="inline-block ml-[1px] text-[#22D3EE]">.</span>
            </span>
            <span className="font-mono text-[8px] font-semibold tracking-[0.38em] uppercase text-[#64748B] mt-1">
              Password Recovery
            </span>
          </Link>

          <h1 className="text-2xl font-bold text-white tracking-tight">Forgot Password</h1>
          <p className="text-xs text-[#94A3B8] mt-1.5 leading-relaxed">
            Enter your admin email address to receive a secure link to create a new password.
          </p>
        </div>

        {errorMsg && (
          <div
            role="alert"
            className="bg-red-950/40 border border-red-500/30 text-red-300 px-4 py-3 rounded-xl text-xs mb-5"
          >
            {errorMsg}
          </div>
        )}

        {successMsg && (
          <div
            role="status"
            className="bg-emerald-950/40 border border-emerald-500/30 text-emerald-300 px-4 py-3.5 rounded-xl text-xs mb-5 flex items-start gap-2.5 leading-relaxed"
          >
            <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-[#10B981]" />
            <span>{successMsg}</span>
          </div>
        )}

        <form onSubmit={handleReset} className="space-y-4">
          <div>
            <label
              htmlFor="reset-email"
              className="block text-[11px] font-mono uppercase tracking-wider text-[#94A3B8] mb-1.5"
            >
              Admin Email
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="reset-email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="form-input-custom pl-10 text-sm"
                placeholder="you@kelvyra.in"
                required
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn-primary w-full justify-center py-3 text-sm mt-2 disabled:opacity-60"
          >
            <span>{loading ? 'Sending Link...' : 'Send Reset Link'}</span>
            {!loading && <ArrowRight className="w-4 h-4" />}
          </button>
        </form>

        <div className="text-center mt-6 pt-5 border-t border-white/[0.07]">
          <Link
            href="/admin/login"
            className="inline-flex items-center gap-1.5 text-xs text-[#94A3B8] hover:text-white transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Sign In</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
