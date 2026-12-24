'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Eye, EyeOff, Lock, Mail, ArrowRight, ShieldCheck } from 'lucide-react';
import { createClientBrowser } from '@/lib/supabase/client';

function sanitizeRedirect(raw: string | null): string {
  if (!raw || !raw.startsWith('/') || raw.startsWith('//') || raw.includes('\\')) {
    return '/admin';
  }
  return raw;
}

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectedFrom = sanitizeRedirect(searchParams.get('redirectedFrom'));
  const urlError = searchParams.get('error');

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(
    urlError === 'unauthorized_email'
      ? 'This account is not authorized to access the Kelvyra Admin Panel.'
      : null
  );

  const supabase = createClientBrowser();

  useEffect(() => {
    if (!supabase) return;
    supabase.auth
      .getUser()
      .then(({ data: { user } }) => {
        if (user && urlError !== 'unauthorized_email') {
          router.push(redirectedFrom);
        }
      })
      .catch(() => {});
  }, [supabase, router, redirectedFrom, urlError]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!supabase) {
      setErrorMsg('Authentication service is not configured. Check your Supabase environment variables.');
      return;
    }

    setLoading(true);
    try {
      const { error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });
      if (error) throw error;
      router.push(redirectedFrom);
      router.refresh();
    } catch (err: unknown) {
      const msg =
        err instanceof Error ? err.message : 'Invalid email or password.';
      setErrorMsg(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md card-studio p-8 sm:p-10 relative overflow-hidden">
      <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#06B6D4] to-transparent" />

      <div className="text-center mb-8">
        <Link href="/" className="inline-flex flex-col items-center leading-none mb-5 group">
          <span className="font-[family-name:var(--font-display)] font-extrabold text-[1.6rem] tracking-[-0.04em] bg-gradient-to-b from-white via-[#F1F5F9] to-[#CBD5E1] bg-clip-text text-transparent">
            Kelvyra
            <span className="inline-block ml-[1px] text-[#22D3EE]">.</span>
          </span>
          <span className="font-mono text-[8px] font-semibold tracking-[0.38em] uppercase text-[#64748B] mt-1">
            Agency Admin
          </span>
        </Link>

        <h1 className="text-2xl font-bold text-white tracking-tight">Admin Sign In</h1>
        <p className="text-xs text-[#94A3B8] mt-1.5">
          Sign in with your authorized email and password.
        </p>
      </div>

      {errorMsg && (
        <div
          role="alert"
          className="bg-red-950/40 border border-red-500/30 text-red-300 px-4 py-3 rounded-xl text-xs mb-5 leading-relaxed"
        >
          {errorMsg}
        </div>
      )}

      <form onSubmit={handleLogin} className="space-y-4">
        <div>
          <label
            htmlFor="admin-email"
            className="block text-[11px] font-mono uppercase tracking-wider text-[#94A3B8] mb-1.5"
          >
            Admin Email
          </label>
          <div className="relative">
            <Mail className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              id="admin-email"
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

        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label
              htmlFor="admin-password"
              className="block text-[11px] font-mono uppercase tracking-wider text-[#94A3B8]"
            >
              Password
            </label>
            <Link
              href="/auth/reset-password"
              className="text-xs font-medium text-[#22D3EE] hover:text-[#67E8F9] transition-colors"
            >
              Forgot password?
            </Link>
          </div>
          <div className="relative">
            <Lock className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              id="admin-password"
              type={showPassword ? 'text' : 'password'}
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="form-input-custom pl-10 pr-11 text-sm"
              placeholder="Enter your password"
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[#64748B] hover:text-white transition-colors p-1 cursor-pointer"
            >
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="btn-primary w-full justify-center py-3 text-sm mt-2 disabled:opacity-60"
        >
          <span>{loading ? 'Signing in...' : 'Sign In'}</span>
          {!loading && <ArrowRight className="w-4 h-4" />}
        </button>
      </form>

      <div className="mt-6 pt-5 border-t border-white/[0.07] flex items-center justify-center gap-2 text-[11px] text-[#64748B]">
        <ShieldCheck className="w-3.5 h-3.5 text-[#10B981]" />
        <span>Email &amp; Password only &middot; Role-protected access</span>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <section className="agency-hero min-h-screen flex items-center justify-center pt-28 pb-16 px-4">
      <div className="relative z-10 w-full flex justify-center">
        <Suspense
          fallback={
            <div className="text-xs font-mono text-[#94A3B8]">
              Loading secure sign-in...
            </div>
          }
        >
          <LoginForm />
        </Suspense>
      </div>
    </section>
  );
}
