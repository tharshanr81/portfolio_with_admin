'use client';

import React, { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { AdminSidebar } from '@/components/admin/AdminSidebar';
import { AdminUnreadCountContext } from '@/components/admin/AdminUnreadCount';
import './admin.css';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isLoginPage = pathname === '/admin/login';
  const [unreadCount, setUnreadCount] = useState(0);

  useEffect(() => {
    if (isLoginPage) {
      setUnreadCount(0);
      return;
    }
    // Dashboard and inbox supply the count from data they already fetch.
    if (pathname === '/admin' || pathname === '/admin/messages') return;

    const controller = new AbortController();
    fetch('/api/admin/messages/unread-count', { signal: controller.signal, cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!controller.signal.aborted && typeof data?.unreadCount === 'number') {
          setUnreadCount(data.unreadCount);
        }
      })
      .catch(() => {});
    return () => controller.abort();
  }, [pathname, isLoginPage]);

  if (isLoginPage) {
    return <div className="admin-theme min-h-screen bg-portfolio-canvas text-portfolio-text">{children}</div>;
  }

  return (
    <AdminUnreadCountContext.Provider value={setUnreadCount}>
      <div className="admin-theme min-h-screen bg-portfolio-canvas text-portfolio-text flex">
        {/* CMS Sidebar */}
        <AdminSidebar unreadMessagesCount={unreadCount} />

        {/* Main Administrative Canvas */}
        <div className="flex-1 flex flex-col min-w-0 overflow-y-auto">
          {children}
        </div>
      </div>
    </AdminUnreadCountContext.Provider>
  );
}
