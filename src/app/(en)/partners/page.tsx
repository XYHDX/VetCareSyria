import type { Metadata } from 'next';
import PartnersPage from '@/components/pages/PartnersPage';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata('en', 'partners');

export default function Page() {
  return <PartnersPage lang="en" />;
}
