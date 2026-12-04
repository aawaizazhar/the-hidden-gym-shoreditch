import type { Metadata } from 'next';
import SubpageShell from '@/components/SubpageShell';
import WeeklyTimetable from '@/components/WeeklyTimetable';
import {
  TIMETABLE_CATEGORIES,
  type DisciplineCategory,
} from '@/data/gymData';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Weekly Class Timetable',
  description:
    '18 weekly small-group strength, conditioning, yoga, mobility, karate, and kickboxing sessions (70+ a month) in Shoreditch. Filter by day or discipline.',
  path: '/timetable',
});

interface TimetablePageProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export default async function TimetablePage({
  searchParams,
}: TimetablePageProps) {
  const sp = await searchParams;
  const rawCategory = Array.isArray(sp.category)
    ? sp.category[0]
    : sp.category;

  const initialCategory: DisciplineCategory | 'All' =
    rawCategory &&
    TIMETABLE_CATEGORIES.includes(rawCategory as DisciplineCategory)
      ? (rawCategory as DisciplineCategory)
      : 'All';

  return (
    <SubpageShell
      breadcrumbs={[
        { name: 'Home', path: '/' },
        { name: 'Timetable', path: '/timetable' },
      ]}
    >
      <WeeklyTimetable
        key={initialCategory}
        headingLevel="h1"
        initialCategory={initialCategory}
      />
    </SubpageShell>
  );
}
