import type { Metadata, Viewport } from 'next';
import { Manrope, Space_Grotesk, Tajawal } from 'next/font/google';
import './globals.css';

const body = Manrope({
  variable: '--font-body',
  subsets: ['latin'],
  display: 'swap'
});

const display = Space_Grotesk({
  variable: '--font-display',
  subsets: ['latin'],
  display: 'swap'
});

const arabic = Tajawal({
  variable: '--font-arabic',
  subsets: ['arabic'],
  weight: ['400', '500', '700', '800'],
  display: 'swap'
});

export const metadata: Metadata = {
  metadataBase: new URL('https://www.vetcaresyria.com'),
  title: 'VETCARESYRIA — Animal health is our concern',
  description:
    'Since 2005, VETCARESYRIA imports and distributes registered veterinary pharmaceuticals, vaccines and feed additives for Syria’s poultry and livestock.',
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '48x48' },
      { url: '/favicon.svg', type: 'image/svg+xml' }
    ],
    apple: '/apple-touch-icon.png'
  },
  manifest: '/site.webmanifest',
  openGraph: {
    title: 'VETCARESYRIA — Animal health is our concern',
    description: 'Veterinary pharmaceuticals, vaccines and feed additives for Syria’s poultry and livestock since 2005.',
    images: [{ url: '/og-image.png', width: 1200, height: 630 }]
  }
};

export const viewport: Viewport = {
  themeColor: '#0C4A53'
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${body.variable} ${display.variable} ${arabic.variable} antialiased bg-background text-foreground`}>
        {children}
      </body>
    </html>
  );
}
