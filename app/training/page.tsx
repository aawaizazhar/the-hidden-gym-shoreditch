import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import SubpageShell from '@/components/SubpageShell';
import TrainingIndex from '@/components/TrainingIndex';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Training Disciplines & Programs',
  description:
    'Strength floor, 18 weekly small-group classes, resident karate and kickboxing clubs, personal training, and in-house physiotherapy and osteopathy in London E2.',
  path: '/training',
});

export default function TrainingPage() {
  return (
    <SubpageShell
      breadcrumbs={[
        { name: 'Home', path: '/' },
        { name: 'Training', path: '/training' },
      ]}
    >
      <TrainingIndex headingLevel="h1" />
      <section className="max-w-[1400px] mx-auto px-[clamp(20px,4vw,48px)] pb-[clamp(56px,7vw,96px)]">
        <div className="border-t border-[rgba(22,21,15,0.18)] pt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <Link
            href="/first-visit"
            className="group border border-[rgba(22,21,15,0.18)] p-5 hover:border-[#16150F] transition-colors flex flex-col justify-between gap-4"
          >
            <div>
              <p className="font-mono text-[10.5px] tracking-[0.14em] uppercase text-[#E44E12]">
                Day One
              </p>
              <h2 className="mt-2 font-serif text-[1.35rem] text-[#16150F] group-hover:text-[#E44E12] transition-colors">
                New to Copperfield Mews?
              </h2>
              <p className="mt-1.5 text-sm text-[#6E6A5E]">
                See how your Free First Day Pass works, what kit to pack, and
                room etiquette.
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] tracking-[0.12em] uppercase text-[#16150F]">
              <span>Read first visit guide</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
            </span>
          </Link>

          <Link
            href="/timetable"
            className="group border border-[rgba(22,21,15,0.18)] p-5 hover:border-[#16150F] transition-colors flex flex-col justify-between gap-4"
          >
            <div>
              <p className="font-mono text-[10.5px] tracking-[0.14em] uppercase text-[#E44E12]">
                Schedule
              </p>
              <h2 className="mt-2 font-serif text-[1.35rem] text-[#16150F] group-hover:text-[#E44E12] transition-colors">
                Browse 18 weekly sessions
              </h2>
              <p className="mt-1.5 text-sm text-[#6E6A5E]">
                Filter live coached classes by day and focus, or ask the
                timetable for a tailored week.
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] tracking-[0.12em] uppercase text-[#16150F]">
              <span>Open timetable</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
            </span>
          </Link>

          <Link
            href="/membership"
            className="group border border-[rgba(22,21,15,0.18)] p-5 hover:border-[#16150F] transition-colors flex flex-col justify-between gap-4"
          >
            <div>
              <p className="font-mono text-[10.5px] tracking-[0.14em] uppercase text-[#E44E12]">
                Access &amp; Pricing
              </p>
              <h2 className="mt-2 font-serif text-[1.35rem] text-[#16150F] group-hover:text-[#E44E12] transition-colors">
                Compare memberships &amp; passes
              </h2>
              <p className="mt-1.5 text-sm text-[#6E6A5E]">
                Month-to-month tiers from £35 alongside Flexi and single-visit
                passes with zero contracts.
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] tracking-[0.12em] uppercase text-[#16150F]">
              <span>View membership matrix</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
            </span>
          </Link>
        </div>
      </section>
    </SubpageShell>
  );
}
