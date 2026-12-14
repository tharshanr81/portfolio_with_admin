import type { MetadataRoute } from 'next';
import { getSiteUrl, isIndexable } from '@/lib/seo';

export default function robots(): MetadataRoute.Robots {
  const siteUrl = getSiteUrl();
  if (!siteUrl || !isIndexable()) {
    return { rules: { userAgent: '*', disallow: '/' } };
  }
  // Admin and API responses use X-Robots-Tag: noindex. Crawlers must be
  // allowed to fetch a URL to see that header; authentication stays unchanged.
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: new URL('/sitemap.xml', siteUrl).href,
  };
}
