import type { Metadata, Viewport } from 'next';
import '../globals.css';
import { fontVars } from '../fonts';
import { pageMetadata } from '@/lib/seo';
import JsonLd from '@/components/seo/JsonLd';
import PointerFX from '@/components/motion/PointerFX';

export const metadata: Metadata = pageMetadata('ar', 'home');
export const viewport: Viewport = { themeColor: '#0C4A53', width: 'device-width', initialScale: 1 };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ar" dir="rtl">
      <body className={`${fontVars} antialiased bg-background text-foreground`}>
        <JsonLd lang="ar" />
        {children}
        <PointerFX />
      </body>
    </html>
  );
}
