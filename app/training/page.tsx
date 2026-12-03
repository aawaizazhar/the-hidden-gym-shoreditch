import type { Metadata } from 'next';
import SubpageShell from '@/components/SubpageShell';
import TrainingIndex from '@/components/TrainingIndex';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Training Disciplines & Programs',
  description:
    'Strength floor, small-group classes, resident karate and kickboxing clubs, personal training, and in-house physiotherapy and osteopathy in London E2.',
  path: '/training',
});

export default function TrainingPage() {
  return (
    <SubpageShell
      breadcrumbs={[
        { name: 'Home', path: '/' },
        { name: 'Training', path: '/training' },
      ]}
    >
      <TrainingIndex headingLevel="h1" />
    </SubpageShell>
  );
}
