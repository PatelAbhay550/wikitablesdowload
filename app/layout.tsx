import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

export const metadata: Metadata = {
  metadataBase: new URL('https://wikitables.vercel.app'),
  title: {
    default: 'Wiki Table Downloader — Free Wikipedia tables to CSV / XLSX / JSON',
    template: '%s | Wiki Table Downloader',
  },
  description:
    'Turn any Wikipedia wikitable into a clean CSV, Excel (XLSX) or JSON file in one click. Free, no sign-up, no database.',
  openGraph: {
    title: 'Wiki Table Downloader',
    description: 'Download Wikipedia tables as CSV, XLSX or JSON — instantly, for free.',
    type: 'website',
    siteName: 'Wiki Table Downloader',
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className={inter.variable}>{children}</body>
    </html>
  );
}