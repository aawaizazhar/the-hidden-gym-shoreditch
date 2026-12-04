import type { MetadataRoute } from 'next';
import { DISCIPLINES, TRAINERS } from '@/data/gymData';
import { getSiteUrl } from '@/lib/siteUrl';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getSiteUrl();
  const lastModified = new Date();

  const staticRoutes: { path: string; priority: number }[] = [
    { path: '', priority: 1 },
    { path: '/ethos', priority: 0.85 },
    { path: '/training', priority: 0.9 },
    { path: '/timetable', priority: 0.9 },
    { path: '/membership', priority: 0.9 },
    { path: '/trainers', priority: 0.85 },
    { path: '/first-visit', priority: 0.85 },
    { path: '/questions', priority: 0.75 },
    { path: '/contact', priority: 0.95 },
  ];

  const disciplineRoutes = DISCIPLINES.map((discipline) => ({
    url: `${baseUrl}/training/${discipline.id}`,
    lastModified,
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }));

  const trainerRoutes = TRAINERS.map((trainer) => ({
    url: `${baseUrl}/trainers/${trainer.id}`,
    lastModified,
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }));

  return [
    ...staticRoutes.map((route) => ({
      url: `${baseUrl}${route.path}`,
      lastModified,
      changeFrequency: 'weekly' as const,
      priority: route.priority,
    })),
    ...disciplineRoutes,
    ...trainerRoutes,
  ];
}
