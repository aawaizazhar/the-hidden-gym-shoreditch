import type { Metadata } from 'next';
import FaqSection from '@/components/FaqSection';
import SubpageShell from '@/components/SubpageShell';
import { FAQS } from '@/data/gymData';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Questions & Small Print',
  description:
    'Answers on rolling monthly memberships, free first day passes, martial arts loan gear, clinic access, and strength floor hours in Copperfield Mews.',
  path: '/questions',
});

export default function QuestionsPage() {
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };

  return (
    <SubpageShell
      breadcrumbs={[
        { name: 'Home', path: '/' },
        { name: 'Questions', path: '/questions' },
      ]}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <FaqSection headingLevel="h1" />
    </SubpageShell>
  );
}
