import type { Metadata } from 'next';
import FirstVisitGuide from '@/components/FirstVisitGuide';
import SubpageShell from '@/components/SubpageShell';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Your First Visit & Arrival Guide',
  description:
    'Everything to know before your free first visit at The Hidden Gym in Shoreditch: directions to Copperfield Mews, what to bring, loan gear, and room etiquette.',
  path: '/first-visit',
});

export default function FirstVisitPage() {
  return (
    <SubpageShell
      breadcrumbs={[
        { name: 'Home', path: '/' },
        { name: 'First Visit', path: '/first-visit' },
      ]}
    >
      <FirstVisitGuide />
    </SubpageShell>
  );
}
