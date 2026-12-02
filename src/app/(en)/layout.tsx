import type { Metadata, Viewport } from 'next';
import '../globals.css';
import { fontVars } from '../fonts';
import { pageMetadata } from '@/lib/seo';
import JsonLd from '@/components/seo/JsonLd';
import PointerFX from '@/components/motion/PointerFX';

export const metadata: Metadata = pageMetadata('en', 'home');
export const viewport: Viewport = { themeColor: '#0C4A53', width: 'device-width', initialScale: 1 };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" dir="ltr">
      <body className={`${fontVars} antialiased bg-background text-foreground`}>
        <JsonLd lang="en" />
        {children}
        <PointerFX />
      </body>
    </html>
  );
}
