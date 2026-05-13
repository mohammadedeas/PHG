import type { ReactNode } from 'react';
import { Tajawal, Plus_Jakarta_Sans, Barlow } from 'next/font/google';
// import localFont from 'next/font/local';
import './globals.css';

// TODO: Add ClashDisplay-Variable.ttf to public/fonts/ for the custom display font
// const clashDisplay = localFont({
//   src: '../../public/fonts/ClashDisplay-Variable.ttf',
//   variable: '--font-clash-display',
//   display: 'swap',
//   fallback: ['sans-serif'],
// });

const tajawal = Tajawal({
  subsets: ['arabic'],
  weight: ['400', '500', '700'],
  variable: '--font-tajawal',
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-plus-jakarta',
});

const barlow = Barlow({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-barlow',
});

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      className={`${tajawal.variable} ${plusJakarta.variable} ${barlow.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
