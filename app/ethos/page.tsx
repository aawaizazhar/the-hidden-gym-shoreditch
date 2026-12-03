import type { Metadata } from 'next';
import EthosSection from '@/components/EthosSection';
import SubpageShell from '@/components/SubpageShell';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Ethos & Gym Culture',
  description:
    'A Shoreditch gym where coaches know your name and your training history. Five disciplines under one roof in Copperfield Mews with zero contracts or joining fees.',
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
    </SubpageShell>
  );
}
