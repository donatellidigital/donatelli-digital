import { Analytics } from '@vercel/analytics/react';
import type { Metadata } from 'next';
import './globals.css';

const isVercel = process.env.VERCEL === '1';

export const metadata: Metadata = {
  metadataBase: new URL('https://donatellidigital.com'),
  title: 'Donatelli Digital | Web Design for North Shore Businesses',
  description:
    'Custom websites and ongoing website care for North Shore service businesses. Designed and built by Mark Donatelli in Swampscott, Massachusetts.',
  alternates: {
    canonical: '/'
  },
  openGraph: {
    title: 'Donatelli Digital | Web Design for North Shore Businesses',
    description:
      'Custom websites and ongoing website care for North Shore service businesses. Designed and built by Mark Donatelli in Swampscott, Massachusetts.',
    url: '/',
    siteName: 'Donatelli Digital',
    images: [
      {
        url: '/donatelli-digital-avatar.png',
        width: 1024,
        height: 1024,
        alt: 'Donatelli Digital'
      }
    ],
    locale: 'en_US',
    type: 'website'
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Donatelli Digital | Web Design for North Shore Businesses',
    description:
      'Custom websites and ongoing website care for North Shore service businesses. Designed and built by Mark Donatelli in Swampscott, Massachusetts.',
    images: ['/donatelli-digital-avatar.png']
  },
  robots: {
    index: true,
    follow: true
  },
  icons: {
    icon: [
      {
        url: '/icon.svg',
        type: 'image/svg+xml'
      },
      {
        url: '/favicon.ico'
      }
    ],
    apple: '/donatelli-digital-icon.png'
  }
};

export default function RootLayout({
  children
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-ink focus:px-4 focus:py-3 focus:text-white-soft"
        >
          Skip to content
        </a>
        {children}
        {isVercel && <Analytics />}
      </body>
    </html>
  );
}
