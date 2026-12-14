'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { AdminHeader } from '@/components/admin/AdminHeader';
import { useAdminUnreadCount } from '@/components/admin/AdminUnreadCount';
import {
  FolderGit2,
  Award,
  Sparkles,
  Briefcase,
  Mail,
  ArrowUpRight,
  Plus,
  Clock,
  CheckCircle,
  Eye,
  Loader2,
  ExternalLink,
} from 'lucide-react';

interface Metrics {
  totalProjects: number;
  totalCertificates: number;
  totalSkills: number;
  totalExperience: number;
  unreadMessages: number;
  totalMessages: number;
}

interface DashboardData {
  metrics: Metrics;
  recentProjects: Array<{
    id: string;
    title: string;
    status: string;
    published: boolean;
    updatedAt: string;
  }>;
  recentMessages: Array<{
    id: string;
    name: string;
    email: string;
    subject: string | null;
    isRead: boolean;
    createdAt: string;
  }>;
}

export default function AdminDashboardPage() {
  const setUnreadCount = useAdminUnreadCount();
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();
    const fetchDashboard = async () => {
      try {
        setLoading(true);
        const res = await fetch('/api/admin/dashboard', { signal: controller.signal, cache: 'no-store' });
        if (res.ok) {
          const json: DashboardData = await res.json();
          if (!controller.signal.aborted) {
            setData(json);
            setUnreadCount(json.metrics.unreadMessages);
          }
        }
      } catch (err) {
        if (!controller.signal.aborted) console.error('Error loading dashboard data:', err);
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    };
    fetchDashboard();
    return () => controller.abort();
  }, [setUnreadCount]);

  return (
    <div>
      <AdminHeader
        title="Administrative Overview"
        subtitle="Real-time persistent database statistics & quick operations"
      />

      <div className="p-6 sm:p-8 max-w-7xl mx-auto space-y-8">
        {loading ? (
          <div className="py-20 flex flex-col items-center justify-center gap-3">
            <Loader2 className="w-8 h-8 animate-spin text-portfolio-accent" />
            <p className="text-xs font-mono text-portfolio-secondary">
              Synchronizing database telemetry...
            </p>
          </div>
        ) : (
          <>
            {/* 4 Primary Metric Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* Projects Stat */}
              <div className="admin-metric-card p-6 rounded-3xl bg-portfolio-surface border border-portfolio-border shadow-sm flex flex-col justify-between">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-mono text-portfolio-secondary uppercase">
                    Projects in Database
                  </span>
                  <div className="w-9 h-9 rounded-xl bg-portfolio-accent/10 border border-portfolio-accent/20 flex items-center justify-center text-portfolio-accent">
                    <FolderGit2 className="w-4 h-4" />
                  </div>
                </div>
                <div className="text-3xl font-bold font-mono text-portfolio-text mb-2">
                  {data?.metrics.totalProjects || 0}
                </div>
                <div className="flex items-center justify-between text-xs text-portfolio-secondary pt-3 border-t border-portfolio-border">
                  <span className="text-portfolio-success font-medium">Published & Active</span>
                  <Link prefetch={false}
                    href="/admin/projects"
                    className="text-portfolio-accent hover:text-portfolio-accent font-medium inline-flex items-center gap-1"
                  >
                    <span>Manage</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>

              {/* Certificates Stat */}
              <div className="admin-metric-card p-6 rounded-3xl bg-portfolio-surface border border-portfolio-border shadow-sm flex flex-col justify-between">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-mono text-portfolio-secondary uppercase">
                    Verified Certificates
                  </span>
                  <div className="w-9 h-9 rounded-xl bg-portfolio-accent/10 border border-portfolio-accent/20 flex items-center justify-center text-portfolio-accent">
                    <Award className="w-4 h-4" />
                  </div>
                </div>
                <div className="text-3xl font-bold font-mono text-portfolio-text mb-2">
                  {data?.metrics.totalCertificates || 0}
                </div>
                <div className="flex items-center justify-between text-xs text-portfolio-secondary pt-3 border-t border-portfolio-border">
                  <span>Across 5 categories</span>
                  <Link prefetch={false}
                    href="/admin/certificates"
                    className="text-portfolio-accent hover:text-portfolio-accent font-medium inline-flex items-center gap-1"
                  >
                    <span>Manage</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>

              {/* Skills Stat */}
              <div className="admin-metric-card p-6 rounded-3xl bg-portfolio-surface border border-portfolio-border shadow-sm flex flex-col justify-between">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-mono text-portfolio-secondary uppercase">
                    Cataloged Skills
                  </span>
                  <div className="w-9 h-9 rounded-xl bg-portfolio-accent/10 border border-portfolio-accent/20 flex items-center justify-center text-portfolio-accent">
                    <Sparkles className="w-4 h-4" />
                  </div>
                </div>
                <div className="text-3xl font-bold font-mono text-portfolio-text mb-2">
                  {data?.metrics.totalSkills || 0}
                </div>
                <div className="flex items-center justify-between text-xs text-portfolio-secondary pt-3 border-t border-portfolio-border">
                  <span>Frontend, AI & Tools</span>
                  <Link prefetch={false}
                    href="/admin/skills"
                    className="text-portfolio-accent hover:text-portfolio-accent font-medium inline-flex items-center gap-1"
                  >
                    <span>Manage</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>

              {/* Messages Stat */}
              <div className="admin-metric-card p-6 rounded-3xl bg-portfolio-surface border border-portfolio-border shadow-sm flex flex-col justify-between">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-mono text-portfolio-secondary uppercase">
                    Inbox Inquiries
                  </span>
                  <div className="w-9 h-9 rounded-xl bg-portfolio-accent/10 border border-portfolio-accent/20 flex items-center justify-center text-portfolio-accent">
                    <Mail className="w-4 h-4" />
                  </div>
                </div>
                <div className="flex items-baseline gap-2 mb-2">
                  <div className="text-3xl font-bold font-mono text-portfolio-text">
                    {data?.metrics.unreadMessages || 0}
                  </div>
                  <span className="text-xs text-portfolio-secondary font-mono">
                    unread / {data?.metrics.totalMessages || 0} total
                  </span>
                </div>
                <div className="flex items-center justify-between text-xs text-portfolio-secondary pt-3 border-t border-portfolio-border">
                  <span className={data?.metrics.unreadMessages ? 'text-portfolio-accent font-bold' : ''}>
                    {data?.metrics.unreadMessages ? 'Requires attention' : 'All caught up'}
                  </span>
                  <Link prefetch={false}
                    href="/admin/messages"
                    className="text-portfolio-accent hover:text-portfolio-accent font-medium inline-flex items-center gap-1"
                  >
                    <span>View Inbox</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Quick Actions Bar */}
            <div className="p-6 rounded-3xl bg-portfolio-surface border border-portfolio-border shadow-sm">
              <h3 className="text-sm font-bold text-portfolio-text mb-4 font-mono uppercase tracking-wider">
                Quick Editorial Actions
              </h3>
              <div className="flex flex-wrap gap-3">
                <Link prefetch={false}
                  href="/admin/projects"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl admin-action-primary bg-portfolio-fill text-portfolio-on-fill text-xs font-semibold transition-colors"
                >
                  <Plus className="w-4 h-4" />
                  <span>New Project</span>
                </Link>

                <Link prefetch={false}
                  href="/admin/certificates"
                  className="admin-action inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-portfolio-border bg-portfolio-elevated hover:bg-portfolio-surface text-portfolio-text text-xs font-semibold hover:border-portfolio-accent/40 transition-colors"
                >
                  <Plus className="w-4 h-4 text-portfolio-accent" />
                  <span>Upload Certificate</span>
                </Link>

                <Link prefetch={false}
                  href="/admin/profile"
                  className="admin-action inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-portfolio-border bg-portfolio-elevated hover:bg-portfolio-surface text-portfolio-text text-xs font-semibold hover:border-portfolio-accent/40 transition-colors"
                >
                  <span>Update Profile & Resume</span>
                </Link>

                <Link prefetch={false}
                  href="/admin/settings"
                  className="admin-action inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-portfolio-border bg-portfolio-elevated hover:bg-portfolio-surface text-portfolio-text text-xs font-semibold hover:border-portfolio-accent/40 transition-colors"
                >
                  <span>Global SEO & Theme</span>
                </Link>
              </div>
            </div>

            {/* Two Column Layout: Recent Projects & Recent Inquiries */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Recent Projects */}
              <div className="p-6 sm:p-8 rounded-3xl bg-portfolio-surface border border-portfolio-border shadow-sm">
                <div className="flex items-center justify-between mb-6 pb-4 border-b border-portfolio-border">
                  <div>
                    <h3 className="font-bold text-base text-portfolio-text">
                      Recent Projects
                    </h3>
                    <p className="text-xs text-portfolio-secondary mt-0.5">
                      Latest managed portfolio case studies
                    </p>
                  </div>
                  <Link prefetch={false}
                    href="/admin/projects"
                    className="text-xs font-semibold text-portfolio-accent hover:text-portfolio-accent"
                  >
                    View All →
                  </Link>
                </div>

                <div className="space-y-3">
                  {data?.recentProjects && data.recentProjects.length > 0 ? (
                    data.recentProjects.map((p) => (
                      <div
                        key={p.id}
                        className="p-3.5 rounded-2xl bg-portfolio-elevated border border-portfolio-border flex items-center justify-between"
                      >
                        <div>
                          <div className="font-semibold text-xs sm:text-sm text-portfolio-text">
                            {p.title}
                          </div>
                          <div className="flex items-center gap-2 mt-1">
                            <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-portfolio-accent/10 text-portfolio-accent">
                              {p.status}
                            </span>
                            <span className={`text-[10px] font-mono ${p.published ? 'text-portfolio-success' : 'text-portfolio-accent'}`}>
                              {p.published ? '● Published' : '○ Draft'}
                            </span>
                          </div>
                        </div>

                        <Link prefetch={false}
                          href="/admin/projects"
                          className="p-2 rounded-lg hover:bg-portfolio-surface text-portfolio-secondary hover:text-portfolio-text transition-colors"
                        >
                          <ArrowUpRight className="w-4 h-4" />
                        </Link>
                      </div>
                    ))
                  ) : (
                    <div className="text-center py-6 text-xs text-portfolio-secondary">
                      No projects currently found.
                    </div>
                  )}
                </div>
              </div>

              {/* Recent Contact Messages */}
              <div className="p-6 sm:p-8 rounded-3xl bg-portfolio-surface border border-portfolio-border shadow-sm">
                <div className="flex items-center justify-between mb-6 pb-4 border-b border-portfolio-border">
                  <div>
                    <h3 className="font-bold text-base text-portfolio-text">
                      Recent Inquiries
                    </h3>
                    <p className="text-xs text-portfolio-secondary mt-0.5">
                      Messages received via contact portal
                    </p>
                  </div>
                  <Link prefetch={false}
                    href="/admin/messages"
                    className="text-xs font-semibold text-portfolio-accent hover:text-portfolio-accent"
                  >
                    View Inbox →
                  </Link>
                </div>

                <div className="space-y-3">
                  {data?.recentMessages && data.recentMessages.length > 0 ? (
                    data.recentMessages.map((m) => (
                      <div
                        key={m.id}
                        className="p-3.5 rounded-2xl bg-portfolio-elevated border border-portfolio-border flex items-center justify-between"
                      >
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-semibold text-xs sm:text-sm text-portfolio-text">
                              {m.name}
                            </span>
                            {!m.isRead && (
                              <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-portfolio-accent/20 text-portfolio-accent border border-portfolio-accent/30">
                                NEW
                              </span>
                            )}
                          </div>
                          <div className="text-xs text-portfolio-secondary truncate max-w-xs mt-0.5">
                            {m.subject || m.email}
                          </div>
                        </div>

                        <Link prefetch={false}
                          href="/admin/messages"
                          className="p-2 rounded-lg hover:bg-portfolio-surface text-portfolio-secondary hover:text-portfolio-text transition-colors"
                        >
                          <Eye className="w-4 h-4" />
                        </Link>
                      </div>
                    ))
                  ) : (
                    <div className="text-center py-6 text-xs text-portfolio-secondary">
                      No contact messages received yet. Test by submitting through the public contact form!
                    </div>
                  )}
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
