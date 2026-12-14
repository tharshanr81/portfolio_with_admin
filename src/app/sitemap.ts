import type { MetadataRoute } from 'next';
import { prisma } from '@/lib/prisma';
import { getSiteUrl, isIndexable, projectPath } from '@/lib/seo';

export const dynamic = 'force-dynamic';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = getSiteUrl();
  if (!siteUrl || !isIndexable()) return [];

  const projects = await prisma.project.findMany({
    where: { published: true },
    select: { slug: true, updatedAt: true },
    orderBy: { displayOrder: 'asc' },
  });

  return [
    { url: siteUrl.href },
    ...projects.map((project) => ({
      url: new URL(projectPath(project.slug), siteUrl).href,
      lastModified: project.updatedAt,
    })),
  ];
}
