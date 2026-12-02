import type { Metadata } from 'next';
import PartnersPage from '@/components/pages/PartnersPage';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata('ar', 'partners');

export default function Page() {
  return <PartnersPage lang="ar" />;
}
