import './globals.css';
import type { Metadata } from 'next';
import { Inter, Instrument_Serif, JetBrains_Mono } from 'next/font/google';
import { Toaster } from '@/components/ui/toaster';
import { HeroThemeProvider } from '@/lib/hero-theme';
import { cn } from "@/lib/utils";

const inter = Inter({ subsets: ['latin'], variable: '--font-sans' });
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

export const metadata: Metadata = {
  // Necesario para que las imágenes de Open Graph y Twitter resuelvan a una URL
  // absoluta en vez de a localhost.
  metadataBase: new URL('https://www.zensya.cl'),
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
    <html lang="es" className={cn("font-sans", inter.variable)}>
      <body className={`${inter.className} ${instrumentSerif.variable} ${jetbrainsMono.variable}`}>
        <HeroThemeProvider>
          {children}
        </HeroThemeProvider>
        <Toaster />
      </body>
    </html>
  );
}
