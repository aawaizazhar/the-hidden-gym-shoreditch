import type { Metadata } from 'next';
import QuestionsDirectory from '@/components/QuestionsDirectory';
import SubpageShell from '@/components/SubpageShell';
import { EXTENDED_FAQS } from '@/data/expandedContent';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Questions & Practical Answers',
  description:
    'Complete answers on rolling memberships, free first day passes, class booking, strength floor equipment, martial arts loan gear, and clinic access in E2.',
  path: '/questions',
});

export default function QuestionsPage() {
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: EXTENDED_FAQS.map((faq) => ({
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
      <QuestionsDirectory />
    </SubpageShell>
  );
}
