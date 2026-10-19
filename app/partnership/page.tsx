import type { Metadata } from 'next';
import SubPageShell from '@/components/layout/SubPageShell';
import PartnershipHero from '@/components/sections/PartnershipHero';
import PartnershipTypes from '@/components/sections/PartnershipTypes';
import PartnershipHow from '@/components/sections/PartnershipHow';
import PartnershipForm from '@/components/sections/PartnershipForm';

export const metadata: Metadata = {
  title: 'Programa de Partnership — Zensya',
  description:
    'Refiere, revende, integra tu software o firma un convenio gremial. Cuatro modalidades para crecer con Zensya en el sector salud chileno.',
  alternates: { canonical: '/partnership' },
  openGraph: {
    title: 'Programa de Partnership — Zensya',
    description:
      'Cuatro modalidades para sumar Zensya a lo que ya haces: referidor, revendedor, integrador tecnológico o convenio gremial.',
    url: '/partnership',
  },
};

export default function PartnershipPage() {
  return (
    <SubPageShell>
      <PartnershipHero />
      <PartnershipTypes />
      <PartnershipHow />
      <PartnershipForm />
    </SubPageShell>
  );
}
