import type { Metadata } from 'next';
import { Playfair_Display, Inter } from 'next/font/google';
import './globals.css';

const playfair = Playfair_Display({
  variable: '--font-playfair',
  subsets: ['latin'],
  display: 'swap',
});

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://singfu.ch'),
  title: {
    default: 'SingFu — Fine Dining Geneva',
    template: '%s | SingFu',
  },
  description:
    'Singaporean fusion fine dining in the heart of Geneva. A culinary dialogue between Southeast Asia and European technique.',
  openGraph: {
    type: 'website',
    siteName: 'SingFu Restaurant',
    locale: 'en_CH',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html className={`${playfair.variable} ${inter.variable}`}>
      <body>{children}</body>
    </html>
  );
}
