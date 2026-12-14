import { NextResponse } from 'next/server';
import { getAdminSession } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

export const revalidate = 0;

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const unreadCount = await prisma.contactMessage.count({ where: { isRead: false } });
    return NextResponse.json({ unreadCount }, { headers: { 'Cache-Control': 'private, no-store' } });
  } catch (error) {
    console.error('Admin unread count error:', error);
    return NextResponse.json({ error: 'Failed to fetch unread count' }, { status: 500 });
  }
}
