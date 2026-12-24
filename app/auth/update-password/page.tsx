'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Eye, EyeOff, Lock, CheckCircle2, ArrowRight, ArrowLeft } from 'lucide-react';
import { createClientBrowser } from '@/lib/supabase/client';

export default function UpdatePasswordPage() {
  const router = useRouter();
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [checkingSession, setCheckingSession] = useState(true);
  const [hasSession, setHasSession] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const supabase = createClientBrowser();

  useEffect(() => {
    if (!supabase) {
      setCheckingSession(false);
      return;
    }

    supabase.auth
      .getSession()
      .then(({ data: { session } }) => {
        setHasSession(Boolean(session));
      })
      .finally(() => setCheckingSession(false));

    const { data: authListener } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === 'PASSWORD_RECOVERY' || session) {
        setHasSession(true);
      }
    });

    return () => {
      authListener.subscription.unsubscribe();
    };
  }, [supabase]);

  const handleUpdatePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);

    if (password.length < 10) {
      setErrorMsg('New password must be at least 10 characters long.');
      return;
    }
    if (password !== confirmPassword) {
      setErrorMsg('Passwords do not match.');
      return;
    }
    if (!supabase) {
      setErrorMsg('Authentication service is not configured.');
      return;
    }

    setLoading(true);
    try {
      const { error } = await supabase.auth.updateUser({ password });
      if (error) throw error;
      setSuccessMsg('Password updated successfully! Redirecting to Admin Panel...');
      setTimeout(() => {
        router.push('/admin');
        router.refresh();
      }, 1500);
    } catch (err: unknown) {
      setErrorMsg(
        err instanceof Error ? err.message : 'Unable to update password. Request a new reset link.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="agency-hero min-h-screen flex items-center justify-center pt-28 pb-16 px-4">
      <div className="relative z-10 w-full max-w-md card-studio p-8 sm:p-10 overflow-hidden">
        <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#10B981] to-transparent" />

        <div className="text-center mb-8">
          <Link href="/" className="inline-flex flex-col items-center leading-none mb-5">
            <span className="font-[family-name:var(--font-display)] font-extrabold text-[1.6rem] tracking-[-0.04em] bg-gradient-to-b from-white via-[#F1F5F9] to-[#CBD5E1] bg-clip-text text-transparent">
              Kelvyra
              <span className="inline-block ml-[1px] text-[#22D3EE]">.</span>
            </span>
            <span className="font-mono text-[8px] font-semibold tracking-[0.38em] uppercase text-[#64748B] mt-1">
              Set New Password
            </span>
          </Link>

          <h1 className="text-2xl font-bold text-white tracking-tight">Create New Password</h1>
          <p className="text-xs text-[#94A3B8] mt-1.5">
            Choose a strong password (minimum 10 characters).
          </p>
        </div>

        {checkingSession ? (
          <div className="text-center py-8 text-xs font-mono text-[#94A3B8]">
            Verifying recovery session...
          </div>
        ) : !hasSession ? (
          <div className="text-center space-y-4">
            <div className="bg-amber-950/35 border border-amber-500/30 text-amber-200 px-4 py-3.5 rounded-xl text-xs leading-relaxed">
              This reset link is invalid or expired. Please request a new password reset link.
            </div>
            <Link href="/auth/reset-password" className="btn-primary w-full justify-center py-2.5 text-sm">
              <span>Request New Reset Link</span>
            </Link>
          </div>
        ) : (
          <>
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
                className="bg-emerald-950/40 border border-emerald-500/30 text-emerald-300 px-4 py-3 rounded-xl text-xs mb-5 flex items-start gap-2.5"
              >
                <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-[#10B981]" />
                <span>{successMsg}</span>
              </div>
            )}

            <form onSubmit={handleUpdatePassword} className="space-y-4">
              <div>
                <label
                  htmlFor="new-password"
                  className="block text-[11px] font-mono uppercase tracking-wider text-[#94A3B8] mb-1.5"
                >
                  New Password
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="new-password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="new-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="form-input-custom pl-10 pr-11 text-sm"
                    placeholder="At least 10 characters"
                    minLength={10}
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#64748B] hover:text-white p-1 cursor-pointer"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div>
                <label
                  htmlFor="confirm-password"
                  className="block text-[11px] font-mono uppercase tracking-wider text-[#94A3B8] mb-1.5"
                >
                  Confirm New Password
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="confirm-password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="new-password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="form-input-custom pl-10 text-sm"
                    placeholder="Re-enter new password"
                    minLength={10}
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="btn-primary w-full justify-center py-3 text-sm mt-2 disabled:opacity-60"
              >
                <span>{loading ? 'Updating Password...' : 'Save New Password'}</span>
                {!loading && <ArrowRight className="w-4 h-4" />}
              </button>
            </form>
          </>
        )}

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
