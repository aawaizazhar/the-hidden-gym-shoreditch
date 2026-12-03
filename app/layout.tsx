import type { Metadata } from 'next';
import { Fraunces, Archivo, IBM_Plex_Mono } from 'next/font/google';
import './globals.css';

const fraunces = Fraunces({
  subsets: ['latin'],
  style: ['normal', 'italic'],
  variable: '--font-fraunces',
  display: 'swap',
});

const archivo = Archivo({
  subsets: ['latin'],
  weight: ['400', '600'],
  variable: '--font-archivo',
  display: 'swap',
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-ibm-plex-mono',
  display: 'swap',
});

function resolveMetadataBase(): URL {
  const appUrl = process.env.APP_URL?.trim();
  if (appUrl && /^https?:\/\//i.test(appUrl)) {
    try {
      return new URL(appUrl);
    } catch {
      return new URL('http://localhost:3000');
    }
  }
  return new URL('http://localhost:3000');
}

export const metadata: Metadata = {
  metadataBase: resolveMetadataBase(),
  alternates: {
    canonical: '/',
  },
  title: 'The Hidden Gym · A hidden gym in plain sight, London E2',
  description:
    'An independent gym three minutes from Shoreditch High Street. Strength floor, classes, martial arts and therapies. No contracts, no joining fees, no admin fees.',
  openGraph: {
    title: 'The Hidden Gym · A hidden gym in plain sight, London E2',
    description:
      'An independent gym three minutes from Shoreditch High Street. Strength floor, classes, martial arts and therapies. No contracts, no joining fees, no admin fees.',
    url: '/',
    siteName: 'The Hidden Gym',
    type: 'website',
    locale: 'en_GB',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'The Hidden Gym · A hidden gym in plain sight, London E2',
    description:
      'An independent gym three minutes from Shoreditch High Street. Strength floor, classes, martial arts and therapies. No contracts, no joining fees, no admin fees.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${archivo.variable} ${ibmPlexMono.variable}`}
    >
      <body
        className="bg-[#F3F1EA] text-[#16150F] font-sans antialiased"
        suppressHydrationWarning
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2.5 focus:bg-[#16150F] focus:text-[#F3F1EA] focus:font-mono focus:text-[11px] focus:tracking-[0.14em] focus:uppercase focus:outline-2 focus:outline-offset-2 focus:outline-[#E44E12]"
        >
          Skip to main content
        </a>
        <div className="paper-grain" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
