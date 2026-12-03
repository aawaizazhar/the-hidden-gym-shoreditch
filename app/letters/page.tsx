import type { Metadata } from 'next';
import LettersSection from '@/components/LettersSection';
import SubpageShell from '@/components/SubpageShell';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Letters to the Gym',
  description:
    'Unedited notes and words left on the front desk by members of The Hidden Gym in Shoreditch, London E2.',
  path: '/letters',
});

export default function LettersPage() {
  return (
    <SubpageShell
      breadcrumbs={[
        { name: 'Home', path: '/' },
        { name: 'Letters to the Gym', path: '/letters' },
      ]}
    >
      <LettersSection headingLevel="h1" standalone />
    </SubpageShell>
  );
}
