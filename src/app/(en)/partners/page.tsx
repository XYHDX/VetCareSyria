import type { Metadata } from 'next';
import PartnersPage from '@/components/pages/PartnersPage';
import JsonLd from '@/components/seo/JsonLd';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata('en', 'partners');

export default function Page() {
  return (
    <>
      <JsonLd lang="en" page="partners" />
      <PartnersPage lang="en" />
    </>
  );
}
