import './globals.css';
import type { Metadata } from 'next';
import { Inter, Instrument_Serif, JetBrains_Mono, Syne, DM_Sans } from 'next/font/google';
import { Toaster } from '@/components/ui/toaster';

const inter = Inter({ subsets: ['latin'] });
const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  variable: '--font-serif',
});
const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-mono',
});
const syne = Syne({
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  variable: '--font-syne',
});
const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
});

export const metadata: Metadata = {
  title: 'Zensya — Software médico para clínicas',
  description: 'Software médico diseñado por médicos para optimizar la gestión clínica y administrativa de tu clínica. Potenciado con inteligencia artificial.',
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },
  openGraph: {
    title: 'Zensya — Software médico para clínicas',
    description: 'Software médico diseñado por médicos para optimizar la gestión clínica y administrativa de tu clínica.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Zensya — Software médico',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Zensya — Software médico para clínicas',
    description: 'Software médico diseñado por médicos para optimizar la gestión clínica y administrativa de tu clínica.',
    images: ['/og-image.png'],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body className={`${inter.className} ${instrumentSerif.variable} ${jetbrainsMono.variable} ${syne.variable} ${dmSans.variable}`}>
        {children}
        <Toaster />
      </body>
    </html>
  );
}
