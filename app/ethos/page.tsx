import type { Metadata } from 'next';
import EthosDeepDive from '@/components/EthosDeepDive';
import EthosSection from '@/components/EthosSection';
import SubpageShell from '@/components/SubpageShell';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Ethos, Rooms & Operating Code',
  description:
    'Inside The Hidden Gym at Copperfield Mews: five working spaces under one roof, zero-contract operating commitments, and coach-to-clinic coordination in London E2.',
  path: '/ethos',
});

export default function EthosPage() {
  return (
    <SubpageShell
      breadcrumbs={[
        { name: 'Home', path: '/' },
        { name: 'Ethos', path: '/ethos' },
      ]}
    >
      <EthosSection headingLevel="h1" standalone />
      <EthosDeepDive />
    </SubpageShell>
  );
}
