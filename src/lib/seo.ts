export const portfolioTitle = 'Tharshan R | Frontend & Full-Stack Developer';
export const portfolioDescription =
  'Final-year B.Tech AI & Data Science student (2027) in Chennai, India. Explore React, Next.js, TypeScript and Python projects, skills and internship experience.';

// Prefer an explicitly configured canonical origin, then Vercel's stable
// production domain, then this portfolio's verified live origin. Never use
// VERCEL_URL (it can be a preview deployment).
export function getSiteUrl(): URL | undefined {
  const candidates = [
    process.env.NEXT_PUBLIC_SITE_URL?.trim(),
    process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : undefined,
    'https://tharshanr81-portfoliowithadmin-8fp9.vercel.app',
  ];

  for (const candidate of candidates) {
    if (!candidate) continue;
    try {
      const url = new URL(candidate);
      if (
        (url.protocol === 'https:' || url.protocol === 'http:') &&
        !url.username && !url.password &&
        !['localhost', '127.0.0.1', '0.0.0.0', '[::1]'].includes(url.hostname)
      ) {
        return new URL(url.origin);
      }
    } catch {
      // Try the next configured origin.
    }
  }
  return undefined;
}

export function isIndexable(): boolean {
  return Boolean(getSiteUrl()) &&
    process.env.NODE_ENV === 'production' &&
    (!process.env.VERCEL_ENV || process.env.VERCEL_ENV === 'production');
}

export function projectPath(slug: string): string {
  return `/projects/${encodeURIComponent(slug)}`;
}

export function publicHttpUrl(value?: string | null, base?: URL): string | undefined {
  if (!value) return undefined;
  try {
    const url = new URL(value, base);
    if ((url.protocol === 'https:' || url.protocol === 'http:') && !url.username && !url.password) {
      return url.href;
    }
  } catch {
    // Ignore malformed URLs.
  }
  return undefined;
}

export function parseStringArray(value?: string | null): string[] {
  if (!value?.trim()) return [];
  try {
    const result: unknown = JSON.parse(value);
    if (Array.isArray(result)) {
      return result.filter((item): item is string => typeof item === 'string' && Boolean(item.trim()));
    }
    return typeof result === 'string' && result.trim() ? [result] : [];
  } catch {
    return [value];
  }
}

export function serializeJsonLd(value: object): string {
  // Prevent user-editable portfolio content from closing the script element.
  return JSON.stringify(value).replace(/</g, '\\u003c');
}
