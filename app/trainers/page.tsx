import type { Metadata } from 'next';
import SubpageShell from '@/components/SubpageShell';
import TrainersSection from '@/components/TrainersSection';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Trainers & Practitioners',
  description:
    'Meet the strength coach, conditioning lead, martial arts instructors, in-house osteopath, and sports physiotherapist at The Hidden Gym in London E2.',
  path: '/trainers',
});

export default function TrainersPage() {
  return (
    <SubpageShell
      breadcrumbs={[
        { name: 'Home', path: '/' },
        { name: 'Trainers', path: '/trainers' },
      ]}
    >
      <TrainersSection headingLevel="h1" />
    </SubpageShell>
  );
}
