import type { Metadata } from 'next';
import MembershipGuide from '@/components/MembershipGuide';
import MembershipsSection from '@/components/MembershipsSection';
import SubpageShell from '@/components/SubpageShell';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Membership Plans, Matrix & Passes',
  description:
    'Compare rolling memberships (£35 to £75/mo), 10-visit Flexi Passes, £10 day passes, and Free First Day Passes side by side. Zero contracts or joining fees.',
  path: '/membership',
});

export default function MembershipPage() {
  return (
    <SubpageShell
      breadcrumbs={[
        { name: 'Home', path: '/' },
        { name: 'Membership', path: '/membership' },
      ]}
    >
      <MembershipsSection headingLevel="h1" />
      <MembershipGuide />
    </SubpageShell>
  );
}
