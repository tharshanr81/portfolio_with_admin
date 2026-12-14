'use client';

import React from 'react';
import Link from 'next/link';
import { ThemeToggle } from '@/components/theme/ThemeToggle';
import { ShieldCheck, ExternalLink } from 'lucide-react';

interface HeaderProps {
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
}

export function AdminHeader({ title, subtitle, action }: HeaderProps) {
  return (
    <header className="border-b border-portfolio-border bg-portfolio-surface px-6 py-4 sticky top-0 z-30 flex items-center justify-between">
      <div>
        <h1 className="admin-heading text-xl font-bold tracking-tight text-portfolio-text">
          {title}
        </h1>
        {subtitle && (
          <p className="text-xs text-portfolio-secondary mt-0.5">{subtitle}</p>
        )}
      </div>

      <div className="flex items-center gap-3">
        {action}

        {/* Public view shortcut */}
        <Link prefetch={false}
          href="/"
          target="_blank"
          className="admin-action hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-portfolio-border bg-portfolio-surface text-xs font-medium text-portfolio-secondary hover:text-portfolio-text hover:bg-portfolio-elevated transition-colors"
        >
          <ExternalLink className="w-3.5 h-3.5 text-portfolio-accent" />
          <span>Live Site</span>
        </Link>

        {/* Theme Toggle */}
        <ThemeToggle portfolio />

        {/* Admin Identity */}
        <div className="flex items-center gap-2 pl-3 border-l border-portfolio-border">
          <div className="w-8 h-8 rounded-full bg-portfolio-accent/10 border border-portfolio-accent/20 flex items-center justify-center text-portfolio-accent text-xs font-bold">
            TR
          </div>
          <div className="hidden md:block text-left">
            <div className="text-xs font-semibold text-portfolio-text">Tharshan R</div>
            <div className="text-[10px] text-portfolio-accent font-mono">Administrator</div>
          </div>
        </div>
      </div>
    </header>
  );
}
