import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/seo';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const pages = ['', '/partners'];
  return pages.map((p) => ({
    url: `${SITE_URL}${p || '/'}`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: p === '' ? 1 : 0.8,
    alternates: { languages: { en: `${SITE_URL}${p || '/'}`, ar: `${SITE_URL}/ar${p}` } }
  }));
}
