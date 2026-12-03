import type { Metadata } from 'next';
import MembershipsSection from '@/components/MembershipsSection';
import SubpageShell from '@/components/SubpageShell';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Membership Plans & Passes',
  description:
    'Month-to-month gym memberships from £35/month, Flexi 10-visit passes, £10 day passes, and free first-visit passes. Zero contracts, zero joining fees.',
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
    </SubpageShell>
  );
}
