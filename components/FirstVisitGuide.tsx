import Link from 'next/link';
import { ArrowRight, Clock, MapPin } from 'lucide-react';
import FirstVisitEtiquetteTabs from '@/components/FirstVisitEtiquetteTabs';
import RevealOnScroll from '@/components/RevealOnScroll';
import {
  FIRST_VISIT_KIT,
  FIRST_VISIT_STEPS,
} from '@/data/expandedContent';
import { INTEREST_OPTIONS, VISIT_INFO } from '@/data/gymData';

export default function FirstVisitGuide() {
  const freePassHref = `/contact?interest=${encodeURIComponent(
    INTEREST_OPTIONS[0]
  )}`;

  return (
    <section className="max-w-[1400px] mx-auto px-[clamp(20px,4vw,48px)] py-[clamp(48px,7vw,96px)]">
      {/* Editorial Section Kicker */}
      <RevealOnScroll className="flex items-center gap-4 mb-[clamp(36px,5vw,64px)]">
        <span className="font-mono text-[11px] tracking-[0.14em] text-[#E44E12]">
          Guide
        </span>
        <span className="font-mono text-[11px] tracking-[0.14em] uppercase text-[#16150F]">
          Your First Visit · Copperfield Mews
        </span>
        <span
          className="flex-1 h-px bg-[rgba(22,21,15,0.18)]"
          aria-hidden="true"
        />
      </RevealOnScroll>

      {/* Hero Split */}
      <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-[clamp(28px,5vw,72px)] items-end pb-[clamp(40px,5vw,64px)] border-b border-[rgba(22,21,15,0.18)]">
        <RevealOnScroll>
          <h1 className="font-serif font-normal text-[clamp(2.3rem,5vw,4.3rem)] leading-[1.03] tracking-[-0.02em] text-[#16150F] [text-wrap:balance]">
            How day one works,
            <br />
            from <em className="italic">Redchurch Street</em> in.
          </h1>
          <p className="mt-5 text-[1.05rem] leading-[1.65] text-[#6E6A5E] max-w-[60ch]">
            Walking into an unfamiliar gym can feel awkward. Here is exactly
            where to find us in Shoreditch, what to pack in your bag, and what
            your Free First Day Pass covers across the strength floor, small-group
            classes, and adult martial arts mats.
          </p>
        </RevealOnScroll>

        <RevealOnScroll
          delayMs={60}
          className="border border-[rgba(22,21,15,0.2)] bg-[#EBE7DC]/60 p-6 space-y-4"
        >
          <div className="flex items-start gap-2.5 font-mono text-[11px] tracking-[0.1em] uppercase text-[#16150F]">
            <MapPin
              className="w-4 h-4 text-[#E44E12] shrink-0 mt-0.5"
              strokeWidth={1.7}
            />
            <div>
              <p className="font-medium">
                {VISIT_INFO.addressLines[0]}, {VISIT_INFO.addressLines[1]}
              </p>
              <p className="text-[#6E6A5E] mt-0.5">
                {VISIT_INFO.addressLines[2]} · {VISIT_INFO.addressLines[3]}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-2.5 font-mono text-[11px] tracking-[0.1em] uppercase text-[#16150F] pt-3 border-t border-[rgba(22,21,15,0.14)] tabular-nums">
            <Clock
              className="w-4 h-4 text-[#E44E12] shrink-0 mt-0.5"
              strokeWidth={1.7}
            />
            <div className="space-y-0.5">
              {VISIT_INFO.hours.map((row) => (
                <p key={row.days}>
                  <span className="text-[#6E6A5E]">{row.days}:</span>{' '}
                  {row.hours}
                </p>
              ))}
            </div>
          </div>

          <div className="pt-2">
            <Link
              href={freePassHref}
              className="group w-full inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 bg-[#16150F] text-[#F3F1EA] font-mono text-[11px] tracking-[0.14em] uppercase hover:bg-[#E44E12] transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E44E12]"
            >
              <span>Claim free first day pass</span>
              <ArrowRight
                className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                strokeWidth={1.7}
              />
            </Link>
          </div>
        </RevealOnScroll>
      </div>

      {/* 4-Step Arrival Sequence */}
      <div className="py-[clamp(48px,6vw,84px)] border-b border-[rgba(22,21,15,0.18)]">
        <RevealOnScroll className="mb-8">
          <p className="font-mono text-[11px] tracking-[0.14em] uppercase text-[#E44E12]">
            Arrival Sequence
          </p>
          <h2 className="mt-2 font-serif font-normal text-[clamp(1.75rem,3.4vw,2.6rem)] leading-[1.08] tracking-[-0.015em] text-[#16150F] [text-wrap:balance]">
            Four steps from booking code to warm-up.
          </h2>
        </RevealOnScroll>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-t border-[rgba(22,21,15,0.18)]">
          {FIRST_VISIT_STEPS.map((item, index) => (
            <RevealOnScroll
              key={item.stepNumber}
              delayMs={index * 50}
              className={`py-6 ${
                index > 0
                  ? 'border-t lg:border-t-0 lg:border-l border-[rgba(22,21,15,0.18)] lg:pl-6'
                  : ''
              } ${index < FIRST_VISIT_STEPS.length - 1 ? 'lg:pr-6' : ''}`}
            >
              <span className="font-mono text-[11px] tracking-[0.14em] uppercase text-[#E44E12]">
                {item.stepNumber}
              </span>
              <h3 className="mt-2.5 font-serif text-[1.35rem] leading-snug text-[#16150F]">
                {item.title}
              </h3>
              <p className="mt-2.5 text-[0.95rem] leading-relaxed text-[#6E6A5E]">
                {item.detail}
              </p>
            </RevealOnScroll>
          ))}
        </div>
      </div>

      {/* What to Bring & Facilities */}
      <div className="py-[clamp(48px,6vw,84px)] border-b border-[rgba(22,21,15,0.18)] grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-10 items-start">
        <RevealOnScroll>
          <p className="font-mono text-[11px] tracking-[0.14em] uppercase text-[#E44E12]">
            Kit &amp; Facilities
          </p>
          <h2 className="mt-2 font-serif font-normal text-[clamp(1.75rem,3.4vw,2.6rem)] leading-[1.08] tracking-[-0.015em] text-[#16150F] [text-wrap:balance]">
            What to pack, what we keep ready.
          </h2>
          <p className="mt-4 text-[#6E6A5E] leading-relaxed max-w-[46ch]">
            You do not need specialist lifting shoes, a cotton karate gi, or your
            own boxing gloves to walk in for session one.
          </p>
        </RevealOnScroll>

        <dl className="border-b border-[rgba(22,21,15,0.18)]">
          {FIRST_VISIT_KIT.map((item, idx) => (
            <RevealOnScroll key={item.label} delayMs={idx * 45}>
              <div className="py-5 border-t border-[rgba(22,21,15,0.18)] grid grid-cols-1 sm:grid-cols-[200px_1fr] gap-2 sm:gap-6 items-baseline">
                <dt className="font-mono text-[11px] tracking-[0.12em] uppercase text-[#16150F]">
                  {item.label}
                </dt>
                <dd className="text-[0.96rem] leading-relaxed text-[#6E6A5E]">
                  {item.detail}
                </dd>
              </div>
            </RevealOnScroll>
          ))}
        </dl>
      </div>

      {/* Room-by-Room Etiquette Tabs */}
      <div className="py-[clamp(48px,6vw,84px)]">
        <RevealOnScroll className="mb-8">
          <p className="font-mono text-[11px] tracking-[0.14em] uppercase text-[#E44E12]">
            Room Etiquette
          </p>
          <h2 className="mt-2 font-serif font-normal text-[clamp(1.75rem,3.4vw,2.6rem)] leading-[1.08] tracking-[-0.015em] text-[#16150F] [text-wrap:balance]">
            Choose how you want to spend your first visit.
          </h2>
        </RevealOnScroll>

        <FirstVisitEtiquetteTabs />
      </div>

      {/* Helpful Cross-Links */}
      <div className="pt-8 border-t border-[rgba(22,21,15,0.18)] flex flex-wrap items-center justify-between gap-4">
        <p className="font-serif text-lg text-[#16150F]">
          Still weighing up times, coaches, or pricing?
        </p>
        <div className="flex flex-wrap items-center gap-6 font-mono text-[11px] tracking-[0.14em] uppercase">
          <Link
            href="/timetable"
            className="text-[#16150F] border-b border-[rgba(22,21,15,0.3)] pb-0.5 hover:text-[#E44E12] hover:border-[#E44E12] transition-colors whitespace-nowrap"
          >
            Weekly timetable
          </Link>
          <Link
            href="/trainers"
            className="text-[#16150F] border-b border-[rgba(22,21,15,0.3)] pb-0.5 hover:text-[#E44E12] hover:border-[#E44E12] transition-colors whitespace-nowrap"
          >
            Meet the coaches
          </Link>
          <Link
            href="/questions"
            className="text-[#16150F] border-b border-[rgba(22,21,15,0.3)] pb-0.5 hover:text-[#E44E12] hover:border-[#E44E12] transition-colors whitespace-nowrap"
          >
            Read all questions
          </Link>
        </div>
      </div>
    </section>
  );
}
