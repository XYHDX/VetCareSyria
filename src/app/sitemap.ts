import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/seo';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  // every language version is its own entry, and each lists all its alternates
  return ['', '/partners'].flatMap((p) => {
    const en = `${SITE_URL}${p || '/'}`;
    const ar = `${SITE_URL}/ar${p}`;
    return [en, ar].map((url) => ({
      url,
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: p === '' ? 1 : 0.8,
      alternates: { languages: { en, ar, 'x-default': en } }
    }));
  });
}
