'use client';

import React, { useState, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { ShieldCheck, Lock, Mail, ArrowRight, AlertCircle, Loader2 } from 'lucide-react';
import { ThemeToggle } from '@/components/theme/ThemeToggle';

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const from = searchParams.get('from') || '/admin';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Authentication failed');
      }

      router.push(from);
      router.refresh();
    } catch (err: any) {
      setError(err.message || 'Invalid credentials');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md relative z-10">
      <div className="admin-login-card p-8 sm:p-10 rounded-3xl bg-portfolio-surface border border-portfolio-border shadow-2xl">
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-8">
          <div className="w-12 h-12 rounded-2xl bg-portfolio-fill flex items-center justify-center text-portfolio-on-fill mb-4">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <h1 className="admin-heading text-2xl font-bold tracking-tight text-portfolio-text">
            Admin CMS Console
          </h1>
          <p className="text-xs text-portfolio-secondary mt-1">
            Enter your authorized administrative credentials to manage portfolio state.
          </p>
        </div>

        {/* Error Message */}
        {error && (
          <div className="p-4 rounded-xl bg-portfolio-danger/10 border border-portfolio-danger/20 text-portfolio-danger text-xs sm:text-sm flex items-center gap-2.5 mb-6">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-mono text-portfolio-secondary mb-1.5">
              Admin Email
            </label>
            <div className="relative">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@portfolio.com"
                className="w-full pl-10 pr-4 py-3 rounded-xl bg-portfolio-elevated border border-portfolio-border text-portfolio-text text-sm focus:outline-none focus:ring-2 focus:ring-portfolio-accent/40 transition-colors placeholder:text-portfolio-muted"
              />
              <Mail className="w-4 h-4 text-portfolio-secondary absolute left-3.5 top-1/2 -translate-y-1/2" />
            </div>
          </div>

          <div>
            <label className="block text-xs font-mono text-portfolio-secondary mb-1.5">
              Security Password
            </label>
            <div className="relative">
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full pl-10 pr-4 py-3 rounded-xl bg-portfolio-elevated border border-portfolio-border text-portfolio-text text-sm focus:outline-none focus:ring-2 focus:ring-portfolio-accent/40 transition-colors placeholder:text-portfolio-muted"
              />
              <Lock className="w-4 h-4 text-portfolio-secondary absolute left-3.5 top-1/2 -translate-y-1/2" />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full mt-2 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl admin-action-primary bg-portfolio-fill text-portfolio-on-fill font-semibold text-sm transition-colors duration-300 disabled:opacity-50"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Validating Credentials...</span>
              </>
            ) : (
              <>
                <span>Authenticate Session</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        {/* Environment helper note */}
        <div className="mt-8 pt-6 border-t border-portfolio-border/60 text-center">
          <p className="text-[11px] text-portfolio-muted font-mono leading-relaxed">
            Configured via environment variables <br />
            
          </p>
        </div>
      </div>
    </div>
  );
}

export default function AdminLoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden bg-portfolio-canvas">
      {/* Background Lighting Gradients */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[350px] admin-login-ambient rounded-full pointer-events-none" />

      {/* Top Controls */}
      <div className="absolute top-6 right-6 flex items-center gap-3">
        <ThemeToggle portfolio />
        <Link prefetch={false}
          href="/"
          className="admin-action text-xs font-medium text-portfolio-secondary hover:text-portfolio-text transition-colors px-3 py-1.5 rounded-full border border-portfolio-border bg-portfolio-surface"
        >
          Back to Public Site
        </Link>
      </div>

      <Suspense
        fallback={
          <div className="p-8 rounded-3xl bg-portfolio-surface border border-portfolio-border flex items-center gap-2 text-xs font-mono text-portfolio-secondary">
            <Loader2 className="w-4 h-4 animate-spin text-portfolio-accent" />
            <span>Loading authentication console...</span>
          </div>
        }
      >
        <LoginForm />
      </Suspense>
    </div>
  );
}
