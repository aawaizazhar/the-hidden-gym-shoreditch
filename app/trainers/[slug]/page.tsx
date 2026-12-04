import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Calendar,
  Check,
} from 'lucide-react';
import EditorialImage from '@/components/EditorialImage';
import SubpageShell from '@/components/SubpageShell';
import {
  INTEREST_OPTIONS,
  TRAINERS,
  getTrainerBySlug,
} from '@/data/gymData';
import { buildPageMetadata } from '@/lib/seo';

interface TrainerDetailPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return TRAINERS.map((trainer) => ({
    slug: trainer.id,
  }));
}

export async function generateMetadata({
  params,
}: TrainerDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const trainer = getTrainerBySlug(slug);

  if (!trainer) {
    return {};
  }

  return buildPageMetadata({
    title: `${trainer.name} · ${trainer.role}`,
    description: `${trainer.bio} Specialties: ${trainer.specialties}.`,
    path: `/trainers/${trainer.id}`,
  });
}

export default async function TrainerDetailPage({
  params,
}: TrainerDetailPageProps) {
  const { slug } = await params;
  const trainer = getTrainerBySlug(slug);

  if (!trainer) {
    notFound();
  }

  const otherTrainers = TRAINERS.filter((item) => item.id !== trainer.id);
  const bookHref = `/contact?goal=${encodeURIComponent(
    trainer.defaultPassGoal
  )}&interest=${encodeURIComponent(INTEREST_OPTIONS[0])}`;

  return (
    <SubpageShell
      breadcrumbs={[
        { name: 'Home', path: '/' },
        { name: 'Trainers', path: '/trainers' },
        { name: trainer.name, path: `/trainers/${trainer.id}` },
      ]}
    >
      <article className="max-w-[1400px] mx-auto px-[clamp(20px,4vw,48px)] py-[clamp(44px,7vw,96px)]">
        <div className="mb-8">
          <Link
            href="/trainers"
            className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.14em] uppercase text-[#6E6A5E] hover:text-[#E44E12] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" strokeWidth={1.7} />
            <span>All trainers &amp; practitioners</span>
          </Link>
        </div>

        <div className="flex items-center gap-4 mb-8">
          <span className="font-mono text-[11px] tracking-[0.14em] text-[#E44E12]">
            {trainer.indexLabel}
          </span>
          <span className="font-mono text-[11px] tracking-[0.14em] uppercase text-[#16150F]">
            {trainer.role}
          </span>
          <span
            className="flex-1 h-px bg-[rgba(22,21,15,0.18)]"
            aria-hidden="true"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[minmax(260px,380px)_1fr] gap-[clamp(32px,5vw,72px)] items-start">
          <div className="lg:sticky lg:top-28 space-y-6">
            <div className="aspect-[3/4] w-full overflow-hidden border border-[rgba(22,21,15,0.18)]">
              <EditorialImage
                src={trainer.image}
                alt={trainer.imageAlt}
                preload
                className="w-full h-full"
                imgClassName="object-top"
                sizes="(max-width: 1024px) 100vw, 380px"
              />
            </div>

            <dl className="border-t border-[rgba(22,21,15,0.18)] pt-5 space-y-4 font-mono text-[11px] tracking-[0.08em]">
              <div className="flex items-start gap-2.5">
                <Award
                  className="w-4 h-4 text-[#E44E12] shrink-0 mt-0.5"
                  strokeWidth={1.6}
                />
                <div>
                  <dt className="uppercase text-[#6E6A5E]">Credentials</dt>
                  <dd className="text-[#16150F] mt-1 leading-relaxed">
                    {trainer.credentials}
                  </dd>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Calendar
                  className="w-4 h-4 text-[#E44E12] shrink-0 mt-0.5"
                  strokeWidth={1.6}
                />
                <div>
                  <dt className="uppercase text-[#6E6A5E]">Usual Schedule</dt>
                  <dd className="text-[#16150F] mt-1 leading-relaxed">
                    {trainer.availability}
                  </dd>
                </div>
              </div>
            </dl>
          </div>

          <div className="min-w-0">
            <h1 className="font-serif font-normal text-[clamp(2.3rem,5vw,4.1rem)] leading-[1.03] tracking-[-0.02em] text-[#16150F] [text-wrap:balance]">
              {trainer.name}
            </h1>
            <p className="mt-3 font-mono text-[11.5px] tracking-[0.12em] uppercase text-[#E44E12]">
              {trainer.specialties}
            </p>
            <p className="mt-5 font-serif text-[clamp(1.2rem,2vw,1.45rem)] leading-[1.38] text-[#16150F]">
              {trainer.bio}
            </p>
            <p className="mt-4 text-[1rem] leading-[1.7] text-[#6E6A5E] max-w-[64ch]">
              {trainer.overview}
            </p>

            <div className="mt-8 pt-6 border-t border-[rgba(22,21,15,0.18)]">
              <h2 className="font-mono text-[11px] tracking-[0.16em] uppercase text-[#6E6A5E] mb-4">
                Areas of specialization
              </h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {trainer.specializations.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-[0.95rem] text-[#16150F]"
                  >
                    <Check
                      className="w-4 h-4 text-[#E44E12] shrink-0 mt-1"
                      strokeWidth={2}
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 pt-6 border-t border-[rgba(22,21,15,0.18)]">
              <h2 className="font-mono text-[11px] tracking-[0.16em] uppercase text-[#6E6A5E] mb-4">
                Expertise &amp; background
              </h2>
              <ul className="space-y-2.5 text-[0.96rem] text-[#16150F]/85 leading-relaxed">
                {trainer.expertise.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="font-mono text-[11px] text-[#E44E12] mt-1 shrink-0"
                    >
                      /
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 pt-6 border-t border-[rgba(22,21,15,0.18)]">
              <h2 className="font-mono text-[11px] tracking-[0.16em] uppercase text-[#6E6A5E] mb-4">
                Types of training offered
              </h2>
              <div className="border-t border-[rgba(22,21,15,0.15)]">
                {trainer.trainingTypes.map((offer) => (
                  <div
                    key={offer.format}
                    className="py-4 border-b border-[rgba(22,21,15,0.15)]"
                  >
                    <h3 className="font-serif text-[1.2rem] leading-snug text-[#16150F]">
                      {offer.format}
                    </h3>
                    <p className="mt-1.5 text-[0.92rem] leading-relaxed text-[#6E6A5E]">
                      {offer.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-[rgba(22,21,15,0.18)] flex flex-col sm:flex-row gap-3">
              <Link
                href={bookHref}
                className="group inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-3 bg-[#16150F] text-[#F3F1EA] font-mono text-[11px] tracking-[0.14em] uppercase hover:bg-[#E44E12] transition-colors"
              >
                <span>{trainer.visitCtaLabel}</span>
                <ArrowRight
                  className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                  strokeWidth={1.7}
                />
              </Link>
              {trainer.timetableCategory && (
                <Link
                  href={`/timetable?category=${encodeURIComponent(
                    trainer.timetableCategory
                  )}`}
                  className="inline-flex items-center justify-center min-h-[46px] px-6 py-3 border border-[#16150F] text-[#16150F] font-mono text-[11px] tracking-[0.14em] uppercase hover:bg-[#16150F] hover:text-[#F3F1EA] transition-colors"
                >
                  See {trainer.timetableCategory} classes
                </Link>
              )}
            </div>
          </div>
        </div>

        <nav
          aria-label="Other coaches and practitioners"
          className="mt-[clamp(56px,8vw,96px)] pt-8 border-t border-[rgba(22,21,15,0.18)]"
        >
          <p className="font-mono text-[11px] tracking-[0.14em] uppercase text-[#6E6A5E] mb-5">
            More coaches &amp; practitioners
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {otherTrainers.map((item) => (
              <Link
                key={item.id}
                href={`/trainers/${item.id}`}
                className="group border border-[rgba(22,21,15,0.18)] p-4 hover:border-[#16150F] transition-colors flex flex-col justify-between gap-3"
              >
                <div className="font-mono text-[10.5px] tracking-[0.12em] uppercase text-[#E44E12]">
                  {item.indexLabel}
                </div>
                <div>
                  <p className="font-serif text-[1.15rem] text-[#16150F] group-hover:text-[#E44E12] transition-colors">
                    {item.name}
                  </p>
                  <p className="font-mono text-[10px] tracking-[0.08em] uppercase text-[#6E6A5E] mt-1">
                    {item.role}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </nav>
      </article>
    </SubpageShell>
  );
}
