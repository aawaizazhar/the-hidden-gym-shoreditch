'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Calendar, Check, User, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import EditorialImage from '@/components/EditorialImage';
import type { DisciplineItem } from '@/data/gymData';

interface DisciplineDrawerProps {
  discipline: DisciplineItem | null;
  onClose: () => void;
  onBookPass: (discipline: DisciplineItem) => void;
  onViewTimetable: (discipline: DisciplineItem) => void;
}

export default function DisciplineDrawer({
  discipline,
  onClose,
  onBookPass,
  onViewTimetable,
}: DisciplineDrawerProps) {
  const prefersReducedMotion = useReducedMotion();
  const drawerRef = useRef<HTMLElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!discipline) return;

    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key === 'Tab' && drawerRef.current) {
        const focusable = drawerRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [discipline, onClose]);

  return (
    <AnimatePresence>
      {discipline && (
        <div
          className="fixed inset-0 z-90 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="discipline-drawer-title"
        >
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0.01 : 0.18, ease: 'easeOut' }}
            onClick={onClose}
            className="fixed inset-0 bg-[#16150F]/55 backdrop-blur-[2px]"
          />

          <motion.aside
            ref={drawerRef}
            initial={prefersReducedMotion ? false : { x: '100%' }}
            animate={{ x: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { x: '100%' }}
            transition={{
              duration: prefersReducedMotion ? 0.01 : 0.26,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="relative z-10 w-full max-w-[540px] h-full overflow-y-auto bg-[#F3F1EA] text-[#16150F] border-l border-[rgba(22,21,15,0.2)] p-6 sm:p-10 flex flex-col justify-between gap-8 shadow-2xl"
          >
            <div>
              <div className="flex items-center justify-between gap-3 pb-4 border-b border-[rgba(22,21,15,0.18)]">
                <div className="flex items-center gap-3 font-mono text-[11px] tracking-[0.14em] uppercase min-w-0">
                  <span className="text-[#E44E12] shrink-0">
                    {discipline.indexLabel}
                  </span>
                  <span className="text-[#6E6A5E]" aria-hidden="true">
                    ·
                  </span>
                  <span className="text-[#6E6A5E] truncate">
                    {discipline.tag}
                  </span>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <Link
                    href={`/training/${discipline.id}`}
                    className="inline-flex items-center gap-1 min-h-[38px] px-2.5 py-1.5 border border-[rgba(22,21,15,0.18)] font-mono text-[10px] tracking-[0.12em] uppercase text-[#16150F] hover:border-[#16150F] hover:text-[#E44E12] transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E44E12]"
                  >
                    <span>Full page</span>
                    <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.6} />
                  </Link>
                  <button
                    ref={closeButtonRef}
                    type="button"
                    onClick={onClose}
                    aria-label="Close discipline details"
                    className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] border border-[rgba(22,21,15,0.2)] hover:bg-[#16150F] hover:text-[#F3F1EA] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E44E12] cursor-pointer"
                  >
                    <X className="w-5 h-5" strokeWidth={1.6} />
                  </button>
                </div>
              </div>

              <div className="mt-6">
                <h3
                  id="discipline-drawer-title"
                  className="font-serif text-[clamp(2rem,4vw,2.75rem)] leading-[1.08] tracking-[-0.015em]"
                >
                  {discipline.title}
                </h3>
                <p className="mt-4 text-[#16150F]/85 leading-relaxed">
                  {discipline.overview}
                </p>
              </div>

              <div className="group mt-6 aspect-[16/10] w-full overflow-hidden border border-[rgba(22,21,15,0.15)]">
                <EditorialImage
                  src={discipline.image}
                  alt={discipline.imageAlt}
                  hoverZoom
                  className="w-full h-full"
                  sizes="(max-width: 640px) 100vw, 460px"
                />
              </div>

              <div className="mt-7 space-y-5">
                <div>
                  <h4 className="font-mono text-[10.5px] tracking-[0.16em] uppercase text-[#6E6A5E] mb-3">
                    What to expect
                  </h4>
                  <ul className="space-y-2.5 border-t border-[rgba(22,21,15,0.15)] pt-3">
                    {discipline.highlights.map((item) => (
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
                      <dt className="uppercase text-[#6E6A5E]">
                        Hours &amp; Cadence
                      </dt>
                      <dd className="text-[#16150F] mt-0.5">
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
                      <dd className="text-[#16150F] mt-0.5">
                        {discipline.leadCoach}
                      </dd>
                    </div>
                  </div>
                </dl>

                <div className="border-t border-[rgba(22,21,15,0.18)] pt-4">
                  <h4 className="font-mono text-[10.5px] tracking-[0.16em] uppercase text-[#6E6A5E] mb-2">
                    Included in
                  </h4>
                  <p className="font-mono text-[11.5px] leading-relaxed text-[#16150F]">
                    {discipline.includedInPlans.join(' · ')}
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-5 border-t border-[rgba(22,21,15,0.18)] flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={() => onBookPass(discipline)}
                className="flex-1 inline-flex items-center justify-center min-h-[44px] px-5 py-3 bg-[#16150F] text-[#F3F1EA] font-mono text-[11px] tracking-[0.14em] uppercase hover:bg-[#E44E12] active:scale-[0.985] transition-[color,background-color,transform] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] cursor-pointer"
              >
                {discipline.visitCtaLabel} →
              </button>
              {discipline.timetableCategory && (
                <button
                  type="button"
                  onClick={() => onViewTimetable(discipline)}
                  className="inline-flex items-center justify-center min-h-[44px] px-5 py-3 border border-[#16150F] text-[#16150F] font-mono text-[11px] tracking-[0.14em] uppercase hover:bg-[#16150F] hover:text-[#F3F1EA] active:scale-[0.985] transition-[color,background-color,transform] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] cursor-pointer"
                >
                  {discipline.timetableCategory === 'All'
                    ? 'See full timetable'
                    : 'See timetable'}
                </button>
              )}
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
