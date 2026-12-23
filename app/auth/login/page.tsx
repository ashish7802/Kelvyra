'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { createClientBrowser } from '@/lib/supabase/client';
import Link from 'next/link';
import Image from 'next/image';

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

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSignUp, setIsSignUp] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const supabase = createClientBrowser();

  useEffect(() => {
    if (!supabase) return;
    supabase.auth.getUser().then(({ data: { user } }) => {
      if (user) {
        router.push(redirectedFrom);
      }
    }).catch(() => {});
  }, [supabase, router, redirectedFrom]);

  const handleOAuthLogin = async (provider: 'google' | 'github') => {
    setErrorMsg(null);
    if (!supabase) {
      setErrorMsg('Authentication service is optional and currently unconfigured.');
      return;
    }
    setLoading(true);
    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider,
        options: {
          redirectTo: `${window.location.origin}/auth/callback?next=${encodeURIComponent(redirectedFrom)}`,
        },
      });
      if (error) throw error;
    } catch (err: any) {
      setErrorMsg(err.message || 'OAuth authentication failed.');
      setLoading(false);
    }
  };

  const handleEmailAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);

    if (!supabase) {
      setErrorMsg('Authentication service is optional and currently unconfigured.');
      return;
    }

    setLoading(true);

    try {
      if (isSignUp) {
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            emailRedirectTo: `${window.location.origin}/auth/callback?next=${encodeURIComponent(redirectedFrom)}`,
          },
        });
        if (error) throw error;
        setSuccessMsg('Verification link sent. Please check your inbox.');
      } else {
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });
        if (error) throw error;
        router.push(redirectedFrom);
      }
    } catch (err: any) {
      setErrorMsg(err.message || 'Authentication failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md bg-[#0d0d0d] border border-white/5 rounded-2xl p-8 backdrop-blur-md shadow-2xl relative">
      <div className="text-center mb-8">
        <Link href="/" className="inline-flex items-center gap-2 font-display font-bold text-xl text-white mb-3">
          <Image src="/logo.png" alt="Kelvyra Logo" width={28} height={28} className="object-contain" />
          <span>KELVYRA</span>
        </Link>
        <h2 className="text-2xl font-bold font-display text-white">
          {isSignUp ? 'Create Corporate Account' : 'Authenticate Console'}
        </h2>
        <p className="text-sm text-gray-500 mt-2">
          {isSignUp ? 'Enter your details to register.' : 'Access secure admin dashboard nodes.'}
        </p>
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

      {/* OAuth Buttons */}
      <div className="flex flex-col gap-3 mb-6">
        <button 
          type="button" 
          disabled={loading}
          onClick={() => handleOAuthLogin('github')}
          className="w-full flex items-center justify-center gap-3 bg-white/5 hover:bg-white/10 text-white font-medium py-2.5 px-4 rounded-lg border border-white/5 transition-colors cursor-pointer text-sm"
        >
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/></svg>
          Continue with GitHub
        </button>
        
        <button 
          type="button" 
          disabled={loading}
          onClick={() => handleOAuthLogin('google')}
          className="w-full flex items-center justify-center gap-3 bg-white/5 hover:bg-white/10 text-white font-medium py-2.5 px-4 rounded-lg border border-white/5 transition-colors cursor-pointer text-sm"
        >
          <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none"><path fillRule="evenodd" clipRule="evenodd" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/><path fillRule="evenodd" clipRule="evenodd" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path fillRule="evenodd" clipRule="evenodd" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l3.66-2.85z" fill="#FBBC05"/><path fillRule="evenodd" clipRule="evenodd" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.85c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/></svg>
          Continue with Google
        </button>
      </div>

      <div className="relative flex items-center justify-center my-6">
        <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-white/5"></div></div>
        <span className="relative px-3 bg-[#0d0d0d] text-xs text-gray-500 font-mono uppercase">Or credentials</span>
      </div>

      {/* Credentials Form */}
      <form onSubmit={handleEmailAuth} className="space-y-4">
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
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-mono text-gray-400 uppercase">Password</label>
          <input 
            type="password" 
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="form-input text-sm" 
            placeholder="••••••••"
            required 
          />
        </div>

        <button 
          type="submit" 
          disabled={loading}
          className="w-full btn btn-accent py-2.5 rounded-lg font-bold text-sm cursor-pointer mt-4"
        >
          {loading ? 'Processing...' : isSignUp ? 'Create Account' : 'Authenticate'}
        </button>
      </form>

      <div className="text-center mt-6">
        <button 
          onClick={() => setIsSignUp(!isSignUp)}
          className="text-xs text-gray-400 hover:text-white transition-colors bg-transparent border-none cursor-pointer underline"
        >
          {isSignUp ? 'Already registered? Login here' : 'Need corporate access? Sign up here'}
        </button>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <section className="min-h-screen flex items-center justify-center pt-24 pb-12">
      <Suspense fallback={<div className="text-sm font-mono text-gray-500">Initializing console secure connection...</div>}>
        <LoginForm />
      </Suspense>
    </section>
  );
}
