import type { Metadata } from 'next';
import { Fraunces, Archivo, IBM_Plex_Mono } from 'next/font/google';
import './globals.css';

const fraunces = Fraunces({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-fraunces',
  display: 'swap',
});

const archivo = Archivo({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-archivo',
  display: 'swap',
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-ibm-plex-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'The Hidden Gym · A hidden gym in plain sight, London SE1',
  description:
    'An independent gym two minutes from London Bridge. Strength floor, classes, martial arts and therapies. No contracts, no joining fees, no admin fees.',
  openGraph: {
    title: 'The Hidden Gym · A hidden gym in plain sight, London SE1',
    description:
      'An independent gym two minutes from London Bridge. Strength floor, classes, martial arts and therapies. No contracts, no joining fees, no admin fees.',
    type: 'website',
    locale: 'en_GB',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'The Hidden Gym · A hidden gym in plain sight, London SE1',
    description:
      'An independent gym two minutes from London Bridge. Strength floor, classes, martial arts and therapies. No contracts, no joining fees, no admin fees.',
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
      <body className="bg-[#F3F1EA] text-[#16150F] font-sans antialiased" suppressHydrationWarning>
        <div className="paper-grain" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
