import { Analytics } from '@vercel/analytics/react';
import type { Metadata } from 'next';
import './globals.css';

const isVercel = process.env.VERCEL === '1';

export const metadata: Metadata = {
  metadataBase: new URL('https://donatellidigital.com'),
  title: 'Donatelli Digital | Strategy, Design & Development',
  description:
    'Independent digital studio building distinctive websites, brand experiences, and managed website care plans.',
  alternates: {
    canonical: '/'
  },
  openGraph: {
    title: 'Donatelli Digital | Strategy, Design & Development',
    description:
      'Independent digital studio building distinctive websites, brand experiences, and managed website care plans.',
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
    title: 'Donatelli Digital | Strategy, Design & Development',
    description:
      'Independent digital studio building distinctive websites, brand experiences, and managed website care plans.',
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
      <head>
        <link
          rel="preload"
          as="image"
          href="https://images.unsplash.com/photo-1717169375815-607a9a72a114?auto=format&fit=crop&fm=jpg&q=80&w=1600"
          fetchPriority="high"
        />
      </head>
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
