'use client';

import { createContext, useContext } from 'react';

/** Dashboard and inbox already load this count; share it with the sidebar. */
export const AdminUnreadCountContext = createContext<(count: number) => void>(() => {});

export function useAdminUnreadCount() {
  return useContext(AdminUnreadCountContext);
}
