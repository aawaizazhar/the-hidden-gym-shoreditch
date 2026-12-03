'use client';

import { useEffect, useState } from 'react';
import { ArrowRight, Calendar, Check, User, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import EditorialImage from '@/components/EditorialImage';
import {
  DISCIPLINES,
  type DisciplineCategory,
  type DisciplineItem,
} from '@/data/gymData';

interface TrainingIndexProps {
  onFilterTimetable: (category: DisciplineCategory) => void;
  onClaimPass: (goal: string) => void;
}

export default function TrainingIndex({
  onFilterTimetable,
  onClaimPass,
}: TrainingIndexProps) {
  const [activeDiscipline, setActiveDiscipline] =
    useState<DisciplineItem | null>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!activeDiscipline) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveDiscipline(null);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeDiscipline]);

  const handleViewTimetable = (discipline: DisciplineItem) => {
    const category = discipline.timetableCategory;
    setActiveDiscipline(null);
    if (category) {
      onFilterTimetable(category);
    }
    const target = document.getElementById('timetable');
    target?.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  };

  const handleBookPass = (discipline: DisciplineItem) => {
    const goalMap: Record<string, string> = {
      'strength-floor': 'Strength floor & free weights',
      classes: 'Group classes & conditioning',
      'martial-arts': 'Martial arts (Karate / Kickboxing)',
      'personal-training': 'Personal training (1 : 1)',
      therapies: 'Physiotherapy or osteopathy',
    };
    setActiveDiscipline(null);
    onClaimPass(goalMap[discipline.id] || 'Just coming to look around');
    const target = document.getElementById('visit');
    target?.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  };

  return (
    <section
      id="training"
      className="max-w-[1400px] mx-auto px-[clamp(20px,4vw,48px)] py-[clamp(72px,10vw,136px)]"
    >
      <div className="flex items-center gap-4 mb-[clamp(36px,5vw,72px)]">
        <span className="font-mono text-[11px] tracking-[0.14em] text-[#E44E12]">
          02
        </span>
        <span className="font-mono text-[11px] tracking-[0.14em] uppercase text-[#16150F]">
          Training &amp; Therapies · Index
        </span>
        <span className="flex-1 h-px bg-[rgba(22,21,15,0.18)]" aria-hidden="true" />
      </div>

      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-[clamp(36px,5vw,64px)]">
        <h2 className="font-serif font-normal text-[clamp(2.1rem,4.6vw,3.9rem)] leading-[1.05] tracking-[-0.015em] text-[#16150F] [text-wrap:balance]">
          Five ways
          <br />
          to <em className="italic">work</em> it.
        </h2>
        <p className="font-mono text-[11px] tracking-[0.14em] uppercase text-[#6E6A5E] max-w-[34ch]">
          Select any discipline below to inspect equipment, coaching &amp; hours.
        </p>
      </div>

      <ul className="border-b border-[rgba(22,21,15,0.18)]">
        {DISCIPLINES.map((discipline) => (
          <li
            key={discipline.id}
            className="border-t border-[rgba(22,21,15,0.18)]"
          >
            <button
              type="button"
              onClick={() => setActiveDiscipline(discipline)}
              aria-haspopup="dialog"
              className="group relative w-full text-left grid grid-cols-[44px_1fr_32px] md:grid-cols-[70px_1fr_auto_44px] items-center gap-4 md:gap-5 py-[clamp(22px,3vw,34px)] px-2.5 transition-colors duration-300 hover:bg-[#16150F] hover:text-[#F3F1EA] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E44E12] cursor-pointer"
            >
              <span className="font-mono text-[11px] tracking-[0.14em] uppercase text-[#E44E12] tabular-nums">
                {discipline.indexLabel}
              </span>

              <div className="min-w-0">
                <h3 className="font-serif font-normal text-[clamp(1.5rem,3.2vw,2.5rem)] leading-[1.1] tracking-[-0.01em]">
                  {discipline.title}
                </h3>
                <p className="text-[#6E6A5E] group-hover:text-[#F3F1EA]/70 max-w-[54ch] text-[0.95rem] mt-1.5 transition-colors duration-300">
                  {discipline.shortDescription}
                </p>
              </div>

              <span className="hidden md:inline font-mono text-[11px] tracking-[0.14em] uppercase whitespace-nowrap">
                {discipline.tag}
              </span>

              <span className="justify-self-end transition-transform duration-300 group-hover:translate-x-1.5 group-hover:text-[#E44E12]">
                <ArrowRight className="w-5 h-5" strokeWidth={1.5} />
              </span>

              {/* Desktop Hover Editorial Preview */}
              <div
                aria-hidden="true"
                className="hidden lg:block pointer-events-none absolute right-[14%] top-1/2 z-10 w-[185px] aspect-[3/4] opacity-0 -translate-y-[46%] rotate-3 scale-95 transition-all duration-300 ease-out group-hover:opacity-100 group-hover:-translate-y-1/2 group-hover:-rotate-2 group-hover:scale-100 shadow-2xl"
              >
                <EditorialImage
                  src={discipline.image}
                  alt=""
                  className="w-full h-full"
                  sizes="185px"
                />
              </div>
            </button>
          </li>
        ))}
      </ul>

      {/* Accessible Slide-Over Discipline Detail Drawer */}
      <AnimatePresence>
        {activeDiscipline && (
          <div
            className="fixed inset-0 z-90 flex justify-end"
            role="dialog"
            aria-modal="true"
            aria-labelledby="discipline-drawer-title"
          >
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setActiveDiscipline(null)}
              className="fixed inset-0 bg-[#16150F]/55 backdrop-blur-[2px]"
            />

            <motion.aside
              initial={prefersReducedMotion ? false : { x: '100%' }}
              animate={{ x: 0 }}
              exit={prefersReducedMotion ? undefined : { x: '100%' }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 w-full max-w-[540px] h-full overflow-y-auto bg-[#F3F1EA] text-[#16150F] border-l border-[rgba(22,21,15,0.2)] p-6 sm:p-10 flex flex-col justify-between gap-8"
            >
              <div>
                <div className="flex items-center justify-between gap-4 pb-4 border-b border-[rgba(22,21,15,0.18)]">
                  <div className="flex items-center gap-3 font-mono text-[11px] tracking-[0.14em] uppercase">
                    <span className="text-[#E44E12]">
                      {activeDiscipline.indexLabel}
                    </span>
                    <span className="text-[#6E6A5E]" aria-hidden="true">
                      ·
                    </span>
                    <span className="text-[#6E6A5E]">{activeDiscipline.tag}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveDiscipline(null)}
                    aria-label="Close discipline details"
                    className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] border border-[rgba(22,21,15,0.2)] hover:bg-[#16150F] hover:text-[#F3F1EA] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E44E12]"
                  >
                    <X className="w-5 h-5" strokeWidth={1.6} />
                  </button>
                </div>

                <div className="mt-6">
                  <h3
                    id="discipline-drawer-title"
                    className="font-serif text-[clamp(2rem,4vw,2.75rem)] leading-[1.08] tracking-[-0.015em]"
                  >
                    {activeDiscipline.title}
                  </h3>
                  <p className="mt-4 text-[#16150F]/85 leading-relaxed">
                    {activeDiscipline.overview}
                  </p>
                </div>

                <div className="mt-6 aspect-[16/10] w-full overflow-hidden border border-[rgba(22,21,15,0.15)]">
                  <EditorialImage
                    src={activeDiscipline.image}
                    alt={activeDiscipline.imageAlt}
                    className="w-full h-full"
                    sizes="500px"
                  />
                </div>

                <div className="mt-7 space-y-5">
                  <div>
                    <h4 className="font-mono text-[10.5px] tracking-[0.16em] uppercase text-[#6E6A5E] mb-3">
                      What to expect
                    </h4>
                    <ul className="space-y-2.5 border-t border-[rgba(22,21,15,0.15)] pt-3">
                      {activeDiscipline.highlights.map((item) => (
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

                  <dl className="border-t border-[rgba(22,21,15,0.18)] pt-4 space-y-3 font-mono text-[11px] tracking-[0.08em]">
                    <div className="flex items-start gap-2.5">
                      <Calendar
                        className="w-4 h-4 text-[#E44E12] shrink-0 mt-0.5"
                        strokeWidth={1.6}
                      />
                      <div>
                        <dt className="uppercase text-[#6E6A5E]">Hours &amp; Cadence</dt>
                        <dd className="text-[#16150F] mt-0.5">
                          {activeDiscipline.scheduleSummary}
                        </dd>
                      </div>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <User
                        className="w-4 h-4 text-[#E44E12] shrink-0 mt-0.5"
                        strokeWidth={1.6}
                      />
                      <div>
                        <dt className="uppercase text-[#6E6A5E]">Lead Coach / Practice</dt>
                        <dd className="text-[#16150F] mt-0.5">
                          {activeDiscipline.leadCoach}
                        </dd>
                      </div>
                    </div>
                  </dl>

                  <div className="border-t border-[rgba(22,21,15,0.18)] pt-4">
                    <h4 className="font-mono text-[10.5px] tracking-[0.16em] uppercase text-[#6E6A5E] mb-2">
                      Included in
                    </h4>
                    <p className="font-mono text-[11.5px] leading-relaxed text-[#16150F]">
                      {activeDiscipline.includedInPlans.join(' · ')}
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-5 border-t border-[rgba(22,21,15,0.18)] flex flex-col sm:flex-row gap-3">
                <button
                  type="button"
                  onClick={() => handleBookPass(activeDiscipline)}
                  className="flex-1 inline-flex items-center justify-center min-h-[44px] px-5 py-3 bg-[#16150F] text-[#F3F1EA] font-mono text-[11px] tracking-[0.14em] uppercase hover:bg-[#E44E12] transition-colors cursor-pointer"
                >
                  Book free first visit →
                </button>
                {activeDiscipline.timetableCategory && (
                  <button
                    type="button"
                    onClick={() => handleViewTimetable(activeDiscipline)}
                    className="inline-flex items-center justify-center min-h-[44px] px-5 py-3 border border-[#16150F] text-[#16150F] font-mono text-[11px] tracking-[0.14em] uppercase hover:bg-[#16150F] hover:text-[#F3F1EA] transition-colors cursor-pointer"
                  >
                    See timetable
                  </button>
                )}
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
