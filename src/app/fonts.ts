import { Manrope, Space_Grotesk, Tajawal } from 'next/font/google';

export const body = Manrope({ variable: '--font-body', subsets: ['latin'], display: 'swap' });
export const display = Space_Grotesk({ variable: '--font-display', subsets: ['latin'], display: 'swap' });
export const arabic = Tajawal({ variable: '--font-arabic', subsets: ['arabic'], weight: ['400', '500', '700', '800'], display: 'swap' });
export const fontVars = `${body.variable} ${display.variable} ${arabic.variable}`;
