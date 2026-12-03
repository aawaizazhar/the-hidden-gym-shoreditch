import type { Metadata } from 'next';
import SubpageShell from '@/components/SubpageShell';
import VisitSection from '@/components/VisitSection';
import { INTEREST_OPTIONS, TRAINING_GOALS } from '@/data/gymData';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Contact & Free First Day Pass',
  description:
    'Visit The Hidden Gym at Copperfield Mews, 14 Redchurch Street, London E2 7DP. Reserve a free first day pass or check staffed opening hours.',
  path: '/contact',
});

interface ContactPageProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const sp = await searchParams;
  const rawGoal = Array.isArray(sp.goal) ? sp.goal[0] : sp.goal;
  const rawInterest = Array.isArray(sp.interest)
    ? sp.interest[0]
    : sp.interest;

  const initialGoal =
    rawGoal && TRAINING_GOALS.includes(rawGoal) ? rawGoal : TRAINING_GOALS[0];
  const initialInterest =
    rawInterest && INTEREST_OPTIONS.includes(rawInterest)
      ? rawInterest
      : INTEREST_OPTIONS[0];

  return (
    <SubpageShell
      breadcrumbs={[
        { name: 'Home', path: '/' },
        { name: 'Contact', path: '/contact' },
      ]}
    >
      <VisitSection
        key={`${initialGoal}::${initialInterest}`}
        headingLevel="h1"
        initialGoal={initialGoal}
        initialInterest={initialInterest}
      />
    </SubpageShell>
  );
}
