import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#0f766e',
};

export const metadata: Metadata = {
  metadataBase: new URL('https://wikitablesdownload.vercel.app'),
  title: {
    default: 'Wiki Table Downloader — Turn any Wikipedia table into CSV, XLSX or JSON',
    template: '%s · Wiki Table Downloader',
  },
  description:
    'Free Wikipedia table downloader. Paste any Wikipedia URL and export every wikitable as CSV, Excel (XLSX) or JSON in one click. No sign-up, no database, merges rowspan/colspan cells.',
  applicationName: 'Wiki Table Downloader',
  category: 'Developer Tools',
  keywords: [
    'wikipedia table downloader',
    'wikipedia to csv',
    'wikipedia to excel',
    'wikitable to csv',
    'wikitable to xlsx',
    'wikipedia table to json',
    'extract tables from wikipedia',
    'download wikipedia tables',
    'wikipedia scraper',
  ],
  creator: 'Abhay Patel',
  authors: [{ name: 'Abhay Patel' }],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: '/',
    siteName: 'Wiki Table Downloader',
    title: 'Wiki Table Downloader — Wikipedia tables → CSV / XLSX / JSON',
    description:
      'Paste any Wikipedia URL and download every table as clean CSV, Excel (XLSX) or JSON — instantly, free, no sign-up.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Wiki Table Downloader — Wikipedia tables → CSV / XLSX / JSON',
    description: 'Export any Wikipedia table to CSV, XLSX or JSON in one click. Free, no sign-up.',
  },
  formatDetection: { telephone: false },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className={inter.variable}>{children}</body>
    </html>
  );
}