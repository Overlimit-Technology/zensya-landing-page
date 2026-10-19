'use client';

import type { ReactNode } from 'react';
import Navbar from '@/components/sections/Navbar';
import Footer from '@/components/sections/Footer';

/**
 * Marco compartido por las páginas internas (legales, partnership).
 * Reutiliza el Navbar y el Footer de la landing y deja el espacio superior
 * que necesita el navbar flotante.
 */
export default function SubPageShell({ children }: { children: ReactNode }) {
  return (
    <main className="min-h-screen overflow-x-hidden bg-background text-foreground">
      <Navbar />
      <div className="pt-32 md:pt-36">{children}</div>
      <Footer />
    </main>
  );
}
