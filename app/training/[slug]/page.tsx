import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Check,
  User,
} from 'lucide-react';
import EditorialImage from '@/components/EditorialImage';
import SubpageShell from '@/components/SubpageShell';
import { DISCIPLINE_DEEP_DIVES } from '@/data/expandedContent';
import {
  DISCIPLINES,
  DISCIPLINE_GOAL_MAP,
  INTEREST_OPTIONS,
  TIMETABLE_SESSIONS,
  getDisciplineBySlug,
  getTrainersForDiscipline,
} from '@/data/gymData';
import { buildPageMetadata } from '@/lib/seo';

interface TrainingDetailPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return DISCIPLINES.map((discipline) => ({
    slug: discipline.id,
  }));
}

export async function generateMetadata({
  params,
}: TrainingDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const discipline = getDisciplineBySlug(slug);

  if (!discipline) {
    return {};
  }

  return buildPageMetadata({
    title: `${discipline.title} · Training`,
    description: `${discipline.shortDescription} ${discipline.scheduleSummary}.`,
    path: `/training/${discipline.id}`,
  });
}

export default async function TrainingDetailPage({
  params,
}: TrainingDetailPageProps) {
  const { slug } = await params;
  const discipline = getDisciplineBySlug(slug);

  if (!discipline) {
    notFound();
  }

  const relatedTrainers = getTrainersForDiscipline(discipline);
  const deepDive = DISCIPLINE_DEEP_DIVES[discipline.id];
  const matchingSessions = deepDive
    ? TIMETABLE_SESSIONS.filter((session) =>
        deepDive.relatedTimetableCategories.includes(session.category)
      )
    : [];
  const siblingDisciplines = DISCIPLINES.filter(
    (item) => item.id !== discipline.id
  );
  const contactGoal =
    DISCIPLINE_GOAL_MAP[discipline.id] ?? 'Strength floor & free weights';
  const contactHref = `/contact?goal=${encodeURIComponent(
    contactGoal
  )}&interest=${encodeURIComponent(INTEREST_OPTIONS[0])}`;
  const timetableTryHref =
    discipline.id === 'therapies'
      ? `/contact?goal=${encodeURIComponent(
          'Group classes & conditioning'
        )}&interest=${encodeURIComponent(INTEREST_OPTIONS[0])}`
      : contactHref;

  return (
    <SubpageShell
      breadcrumbs={[
        { name: 'Home', path: '/' },
        { name: 'Training', path: '/training' },
        { name: discipline.title, path: `/training/${discipline.id}` },
      ]}
    >
      <article className="max-w-[1400px] mx-auto px-[clamp(20px,4vw,48px)] py-[clamp(44px,7vw,96px)]">
        <div className="mb-8">
          <Link
            href="/training"
            className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.14em] uppercase text-[#6E6A5E] hover:text-[#E44E12] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" strokeWidth={1.7} />
            <span>All training disciplines</span>
          </Link>
        </div>

        <div className="flex items-center gap-4 mb-6">
          <span className="font-mono text-[11px] tracking-[0.14em] text-[#E44E12]">
            {discipline.indexLabel}
          </span>
          <span className="font-mono text-[11px] tracking-[0.14em] uppercase text-[#16150F]">
            {discipline.tag}
          </span>
          <span
            className="flex-1 h-px bg-[rgba(22,21,15,0.18)]"
            aria-hidden="true"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-[clamp(32px,5vw,72px)] items-start">
          <div>
            <h1 className="font-serif font-normal text-[clamp(2.4rem,5vw,4.3rem)] leading-[1.03] tracking-[-0.02em] text-[#16150F] [text-wrap:balance]">
              {discipline.title}
            </h1>
            <p className="mt-5 font-serif text-[clamp(1.2rem,2vw,1.5rem)] leading-[1.35] text-[#16150F]">
              {discipline.shortDescription}
            </p>
            <p className="mt-5 text-[1rem] leading-[1.7] text-[#6E6A5E] max-w-[60ch]">
              {discipline.overview}
            </p>

            <div className="mt-8 pt-6 border-t border-[rgba(22,21,15,0.18)]">
              <h2 className="font-mono text-[11px] tracking-[0.16em] uppercase text-[#6E6A5E] mb-4">
                What to expect
              </h2>
              <ul className="space-y-3">
                {discipline.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-[0.98rem] leading-relaxed text-[#16150F]"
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

            <dl className="mt-8 pt-6 border-t border-[rgba(22,21,15,0.18)] grid grid-cols-1 sm:grid-cols-2 gap-6 font-mono text-[11px] tracking-[0.08em]">
              <div className="flex items-start gap-2.5">
                <Calendar
                  className="w-4 h-4 text-[#E44E12] shrink-0 mt-0.5"
                  strokeWidth={1.6}
                />
                <div>
                  <dt className="uppercase text-[#6E6A5E]">
                    Hours &amp; Cadence
                  </dt>
                  <dd className="text-[#16150F] mt-1 leading-relaxed">
                    {discipline.scheduleSummary}
                  </dd>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <User
                  className="w-4 h-4 text-[#E44E12] shrink-0 mt-0.5"
                  strokeWidth={1.6}
                />
                <div>
                  <dt className="uppercase text-[#6E6A5E]">
                    Lead Coach / Practice
                  </dt>
                  <dd className="text-[#16150F] mt-1 leading-relaxed">
                    {discipline.leadCoach}
                  </dd>
                </div>
              </div>
            </dl>

            <div className="mt-8 pt-6 border-t border-[rgba(22,21,15,0.18)]">
              <h2 className="font-mono text-[11px] tracking-[0.16em] uppercase text-[#6E6A5E] mb-2.5">
                Included in
              </h2>
              <p className="font-mono text-[12px] leading-relaxed text-[#16150F]">
                {discipline.includedInPlans.join(' · ')}
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-[rgba(22,21,15,0.18)] flex flex-col sm:flex-row gap-3">
              <Link
                href={contactHref}
                className="group inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-3 bg-[#16150F] text-[#F3F1EA] font-mono text-[11px] tracking-[0.14em] uppercase hover:bg-[#E44E12] transition-colors"
              >
                <span>{discipline.visitCtaLabel}</span>
                <ArrowRight
                  className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                  strokeWidth={1.7}
                />
              </Link>
              {discipline.timetableCategory && (
                <Link
                  href={
                    discipline.timetableCategory === 'All'
                      ? '/timetable'
                      : `/timetable?category=${encodeURIComponent(
                          discipline.timetableCategory
                        )}`
                  }
                  className="inline-flex items-center justify-center min-h-[46px] px-6 py-3 border border-[#16150F] text-[#16150F] font-mono text-[11px] tracking-[0.14em] uppercase hover:bg-[#16150F] hover:text-[#F3F1EA] transition-colors"
                >
                  {discipline.timetableCategory === 'All'
                    ? 'See full timetable'
                    : `See ${discipline.timetableCategory} timetable`}
                </Link>
              )}
            </div>
          </div>

          <div className="space-y-8">
            <div className="aspect-[4/3] w-full overflow-hidden border border-[rgba(22,21,15,0.18)]">
              <EditorialImage
                src={discipline.image}
                alt={discipline.imageAlt}
                preload
                className="w-full h-full"
                sizes="(max-width: 1024px) 100vw, 45vw"
              />
            </div>

            {relatedTrainers.length > 0 && (
              <div className="border-t border-[#16150F] pt-6">
                <h2 className="font-mono text-[11px] tracking-[0.16em] uppercase text-[#6E6A5E] mb-4">
                  Coaches &amp; practitioners in this room
                </h2>
                <div className="divide-y divide-[rgba(22,21,15,0.15)] border-y border-[rgba(22,21,15,0.15)]">
                  {relatedTrainers.map((trainer) => (
                    <Link
                      key={trainer.id}
                      href={`/trainers/${trainer.id}`}
                      className="group flex items-center justify-between gap-4 py-4 hover:text-[#E44E12] transition-colors"
                    >
                      <div className="min-w-0">
                        <p className="font-serif text-[1.25rem] leading-snug text-[#16150F] group-hover:text-[#E44E12] transition-colors">
                          {trainer.name}
                        </p>
                        <p className="font-mono text-[11px] tracking-[0.1em] uppercase text-[#6E6A5E] mt-1 truncate">
                          {trainer.role} · {trainer.specialties}
                        </p>
                      </div>
                      <ArrowRight
                        className="w-4 h-4 text-[#6E6A5E] group-hover:text-[#E44E12] group-hover:translate-x-0.5 transition-all shrink-0"
                        strokeWidth={1.6}
                      />
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {deepDive && (
          <section className="mt-[clamp(48px,6vw,84px)] pt-8 border-t border-[rgba(22,21,15,0.18)] grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14">
            <div className="space-y-6">
              <div>
                <p className="font-mono text-[11px] tracking-[0.14em] uppercase text-[#E44E12]">
                  How a session runs
                </p>
                <ol className="mt-4 border-b border-[rgba(22,21,15,0.16)]">
                  {deepDive.sessionStructure.map((step, idx) => (
                    <li
                      key={step}
                      className="py-3.5 border-t border-[rgba(22,21,15,0.16)] flex items-baseline gap-4 text-[0.96rem] leading-relaxed text-[#16150F]"
                    >
                      <span className="font-mono text-[11px] tracking-[0.12em] uppercase text-[#E44E12] shrink-0 tabular-nums">
                        0{idx + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="border border-[rgba(22,21,15,0.18)] bg-[#EBE7DC]/50 p-5 space-y-2.5">
                <p className="font-mono text-[10.5px] tracking-[0.14em] uppercase text-[#6E6A5E]">
                  Who it suits &amp; day one
                </p>
                <p className="text-[0.95rem] leading-relaxed text-[#16150F]">
                  {deepDive.whoItSuits}
                </p>
                <p className="text-[0.92rem] leading-relaxed text-[#6E6A5E]">
                  {deepDive.firstVisitPath}
                </p>
                <div className="pt-1">
                  <Link
                    href="/first-visit"
                    className="inline-flex items-center gap-1.5 font-mono text-[10.5px] tracking-[0.14em] uppercase text-[#16150F] border-b border-[#16150F] pb-0.5 hover:text-[#E44E12] hover:border-[#E44E12] transition-colors"
                  >
                    <span>Read full first visit guide</span>
                    <ArrowRight className="w-3 h-3" strokeWidth={1.7} />
                  </Link>
                </div>
              </div>
            </div>

            <div>
              <p className="font-mono text-[11px] tracking-[0.14em] uppercase text-[#E44E12]">
                Room setup &amp; details
              </p>
              <ul className="mt-4 border-b border-[rgba(22,21,15,0.16)]">
                {deepDive.facilitySpecs.map((spec) => (
                  <li
                    key={spec}
                    className="py-3.5 border-t border-[rgba(22,21,15,0.16)] flex items-start gap-3 text-[0.96rem] leading-relaxed text-[#16150F]"
                  >
                    <Check
                      className="w-4 h-4 text-[#E44E12] shrink-0 mt-1"
                      strokeWidth={2}
                    />
                    <span>{spec}</span>
                  </li>
                ))}
              </ul>

              {matchingSessions.length > 0 && (
                <div className="mt-8">
                  <div className="flex items-baseline justify-between gap-4 mb-3">
                    <p className="font-mono text-[11px] tracking-[0.14em] uppercase text-[#6E6A5E]">
                      On this week&apos;s timetable
                    </p>
                    <Link
                      href={
                        discipline.timetableCategory &&
                        discipline.timetableCategory !== 'All'
                          ? `/timetable?category=${encodeURIComponent(
                              discipline.timetableCategory
                            )}`
                          : '/timetable'
                      }
                      className="font-mono text-[10.5px] tracking-[0.12em] uppercase text-[#16150F] hover:text-[#E44E12] transition-colors whitespace-nowrap"
                    >
                      All sessions →
                    </Link>
                  </div>
                  <ul className="border-b border-[rgba(22,21,15,0.16)]">
                    {matchingSessions.map((session) => (
                      <li
                        key={session.id}
                        className="py-3 border-t border-[rgba(22,21,15,0.16)] flex flex-wrap items-center justify-between gap-2 text-sm"
                      >
                        <div className="min-w-0">
                          <span className="font-mono text-[11px] uppercase text-[#E44E12] mr-2.5 tabular-nums">
                            {session.day} {session.startTime}
                          </span>
                          <span className="font-serif text-[1.05rem] text-[#16150F]">
                            {session.title}
                          </span>
                          <span className="block sm:inline font-mono text-[10.5px] uppercase text-[#6E6A5E] sm:ml-2.5">
                            {session.coach}
                          </span>
                        </div>
                        <Link
                          href={timetableTryHref}
                          className="font-mono text-[10.5px] tracking-[0.12em] uppercase text-[#16150F] border-b border-[rgba(22,21,15,0.3)] hover:text-[#E44E12] hover:border-[#E44E12] transition-colors whitespace-nowrap"
                        >
                          Try free →
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </section>
        )}

        <nav
          aria-label="Other training disciplines"
          className="mt-[clamp(56px,8vw,96px)] pt-8 border-t border-[rgba(22,21,15,0.18)]"
        >
          <p className="font-mono text-[11px] tracking-[0.14em] uppercase text-[#6E6A5E] mb-5">
            Also under the same roof
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {siblingDisciplines.map((item) => (
              <Link
                key={item.id}
                href={`/training/${item.id}`}
                className="group border border-[rgba(22,21,15,0.18)] p-4 hover:border-[#16150F] transition-colors flex flex-col justify-between gap-3"
              >
                <div className="flex items-center justify-between font-mono text-[10.5px] tracking-[0.12em] uppercase">
                  <span className="text-[#E44E12]">{item.indexLabel}</span>
                  <span className="text-[#6E6A5E]">{item.tag}</span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-serif text-[1.25rem] text-[#16150F] group-hover:text-[#E44E12] transition-colors">
                    {item.title}
                  </span>
                  <ArrowRight
                    className="w-4 h-4 text-[#6E6A5E] group-hover:text-[#E44E12] group-hover:translate-x-0.5 transition-all shrink-0"
                    strokeWidth={1.6}
                  />
                </div>
              </Link>
            ))}
          </div>
        </nav>
      </article>
    </SubpageShell>
  );
}
