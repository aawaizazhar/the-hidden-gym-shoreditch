import {
  FAQS,
  MEMBERSHIP_PLANS,
  SITE_META,
  TRAINERS,
  VISIT_INFO,
} from '@/data/gymData';
import { getSiteUrl } from '@/lib/siteUrl';

export default function StructuredData() {
  const siteUrl = getSiteUrl();

  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${siteUrl}/#website`,
        url: siteUrl,
        name: SITE_META.brandName,
        description:
          'An independent gym three minutes from Shoreditch High Street. Strength floor, classes, martial arts and therapies. No contracts, no joining fees, no admin fees.',
        inLanguage: 'en-GB',
      },
      {
        '@type': 'ExerciseGym',
        '@id': `${siteUrl}/#gym`,
        name: SITE_META.brandName,
        url: siteUrl,
        telephone: '+442079460418',
        email: VISIT_INFO.emailDisplay,
        priceRange: 'Free first visit · £10 - £75',
        address: {
          '@type': 'PostalAddress',
          streetAddress: `${VISIT_INFO.addressLines[0]}, ${VISIT_INFO.addressLines[1]}`,
          addressLocality: 'London',
          postalCode: 'E2 7DP',
          addressCountry: 'GB',
        },
        geo: {
          '@type': 'GeoCoordinates',
          latitude: 51.5245,
          longitude: -0.0751,
        },
        openingHoursSpecification: [
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: [
              'Monday',
              'Tuesday',
              'Wednesday',
              'Thursday',
              'Friday',
            ],
            opens: '06:30',
            closes: '21:00',
          },
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: 'Saturday',
            opens: '09:00',
            closes: '17:00',
          },
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: 'Sunday',
            opens: '09:30',
            closes: '15:30',
          },
        ],
        employee: TRAINERS.map((trainer) => ({
          '@type': 'Person',
          name: trainer.name,
          jobTitle: trainer.role,
          description: trainer.bio,
          knowsAbout: trainer.specializations,
        })),
        makesOffer: [
          ...MEMBERSHIP_PLANS.map((plan) => ({
            '@type': 'Offer',
            name: plan.name,
            price: String(plan.price),
            priceCurrency: 'GBP',
            url: `${siteUrl}/membership`,
          })),
          {
            '@type': 'Offer',
            name: 'First Visit Free Day Pass',
            price: '0',
            priceCurrency: 'GBP',
            url: `${siteUrl}/contact`,
          },
        ],
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${siteUrl}/#breadcrumb`,
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'The Hidden Gym · London E2',
            item: siteUrl,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'First Visit Guide',
            item: `${siteUrl}/first-visit`,
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: 'Weekly Timetable',
            item: `${siteUrl}/timetable`,
          },
          {
            '@type': 'ListItem',
            position: 4,
            name: 'Membership',
            item: `${siteUrl}/membership`,
          },
          {
            '@type': 'ListItem',
            position: 5,
            name: 'Trainers',
            item: `${siteUrl}/trainers`,
          },
          {
            '@type': 'ListItem',
            position: 6,
            name: 'Visit & Free Day Pass',
            item: `${siteUrl}/contact`,
          },
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': `${siteUrl}/#faq`,
        mainEntity: FAQS.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }}
    />
  );
}
