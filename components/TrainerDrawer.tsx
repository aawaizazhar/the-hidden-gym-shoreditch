'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Award, Calendar, Check, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import EditorialImage from '@/components/EditorialImage';
import type { TrainerProfile } from '@/data/gymData';

interface TrainerDrawerProps {
  trainer: TrainerProfile | null;
  onClose: () => void;
  onBookPass: (trainer: TrainerProfile) => void;
  onViewTimetable: (trainer: TrainerProfile) => void;
}

export default function TrainerDrawer({
  trainer,
  onClose,
  onBookPass,
  onViewTimetable,
}: TrainerDrawerProps) {
  const prefersReducedMotion = useReducedMotion();
  const drawerRef = useRef<HTMLElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!trainer) return;

    const frameId = requestAnimationFrame(() => {
      closeButtonRef.current?.focus({ preventScroll: true });
    });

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
      cancelAnimationFrame(frameId);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [trainer, onClose]);

  return (
    <AnimatePresence>
      {trainer && (
        <div
          className="fixed inset-0 z-90 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="trainer-drawer-title"
        >
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{
              duration: prefersReducedMotion ? 0.01 : 0.18,
              ease: 'easeOut',
            }}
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
            className="relative z-10 w-full max-w-[560px] h-full overflow-y-auto bg-[#F3F1EA] text-[#16150F] border-l border-[rgba(22,21,15,0.2)] p-6 sm:p-10 flex flex-col justify-between gap-8 shadow-2xl"
          >
            <div>
              {/* Top Index & Close Controls */}
              <div className="flex items-center justify-between gap-3 pb-4 border-b border-[rgba(22,21,15,0.18)]">
                <div className="flex items-center gap-3 font-mono text-[11px] tracking-[0.14em] uppercase min-w-0">
                  <span className="text-[#E44E12] shrink-0">
                    {trainer.indexLabel}
                  </span>
                  <span className="text-[#6E6A5E]" aria-hidden="true">
                    ·
                  </span>
                  <span className="text-[#6E6A5E] truncate">
                    {trainer.role}
                  </span>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <Link
                    href={`/trainers/${trainer.id}`}
                    className="inline-flex items-center gap-1 min-h-[38px] px-2.5 py-1.5 border border-[rgba(22,21,15,0.18)] font-mono text-[10px] tracking-[0.12em] uppercase text-[#16150F] hover:border-[#16150F] hover:text-[#E44E12] transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E44E12]"
                  >
                    <span>Full profile</span>
                    <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.6} />
                  </Link>
                  <button
                    ref={closeButtonRef}
                    type="button"
                    onClick={onClose}
                    aria-label={`Close ${trainer.name} profile`}
                    className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] shrink-0 border border-[rgba(22,21,15,0.2)] hover:bg-[#16150F] hover:text-[#F3F1EA] active:scale-[0.96] transition-[color,background-color,transform] duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E44E12] cursor-pointer"
                  >
                    <X className="w-5 h-5" strokeWidth={1.6} />
                  </button>
                </div>
              </div>

              {/* Portrait + Editorial Bio Lead */}
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-[148px_1fr] gap-5 items-start">
                <div className="group aspect-[3/4] w-[148px] max-w-full overflow-hidden border border-[rgba(22,21,15,0.18)]">
                  <EditorialImage
                    src={trainer.image}
                    alt={trainer.imageAlt}
                    hoverZoom
                    className="w-full h-full"
                    imgClassName="object-top"
                    sizes="148px"
                  />
                </div>

                <div className="min-w-0">
                  <h3
                    id="trainer-drawer-title"
                    className="font-serif text-[clamp(1.85rem,3.6vw,2.45rem)] leading-[1.06] tracking-[-0.015em] text-[#16150F]"
                  >
                    {trainer.name}
                  </h3>
                  <p className="mt-2 font-mono text-[11px] tracking-[0.1em] uppercase text-[#E44E12]">
                    {trainer.specialties}
                  </p>
                  <p className="mt-3 text-[0.95rem] text-[#16150F]/85 leading-relaxed">
                    {trainer.overview}
                  </p>
                </div>
              </div>

              {/* Areas of Specialization */}
              <div className="mt-7 pt-5 border-t border-[rgba(22,21,15,0.18)]">
                <h4 className="font-mono text-[10.5px] tracking-[0.16em] uppercase text-[#6E6A5E] mb-3">
                  Areas of specialization
                </h4>
                <ul className="space-y-2.5">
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

              {/* Coaching & Clinical Expertise */}
              <div className="mt-6 pt-5 border-t border-[rgba(22,21,15,0.18)]">
                <h4 className="font-mono text-[10.5px] tracking-[0.16em] uppercase text-[#6E6A5E] mb-3">
                  Expertise &amp; background
                </h4>
                <ul className="space-y-2 text-[0.93rem] text-[#16150F]/85 leading-relaxed">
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

              {/* Types of Training Offered */}
              <div className="mt-6 pt-5 border-t border-[rgba(22,21,15,0.18)]">
                <h4 className="font-mono text-[10.5px] tracking-[0.16em] uppercase text-[#6E6A5E] mb-3">
                  Types of training offered
                </h4>
                <div className="border-t border-[rgba(22,21,15,0.12)]">
                  {trainer.trainingTypes.map((offer) => (
                    <div
                      key={offer.format}
                      className="py-3 border-b border-[rgba(22,21,15,0.12)]"
                    >
                      <p className="font-serif text-[1.1rem] leading-snug text-[#16150F]">
                        {offer.format}
                      </p>
                      <p className="mt-1 text-[0.88rem] leading-relaxed text-[#6E6A5E]">
                        {offer.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Credentials & Availability */}
              <dl className="mt-6 pt-5 border-t border-[rgba(22,21,15,0.18)] space-y-3 font-mono text-[11px] tracking-[0.08em]">
                <div className="flex items-start gap-2.5">
                  <Award
                    className="w-4 h-4 text-[#E44E12] shrink-0 mt-0.5"
                    strokeWidth={1.6}
                  />
                  <div>
                    <dt className="uppercase text-[#6E6A5E]">Credentials</dt>
                    <dd className="text-[#16150F] mt-0.5">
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
                    <dt className="uppercase text-[#6E6A5E]">
                      Usual Schedule
                    </dt>
                    <dd className="text-[#16150F] mt-0.5">
                      {trainer.availability}
                    </dd>
                  </div>
                </div>
              </dl>
            </div>

            {/* Conversion Actions */}
            <div className="pt-5 border-t border-[rgba(22,21,15,0.18)] flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={() => onBookPass(trainer)}
                className="group flex-1 inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-3 bg-[#16150F] text-[#F3F1EA] font-mono text-[11px] tracking-[0.14em] uppercase hover:bg-[#E44E12] active:scale-[0.985] transition-[color,background-color,transform] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E44E12]"
              >
                <span>{trainer.visitCtaLabel}</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0.5 motion-reduce:transition-none" />
              </button>
              {trainer.timetableCategory && (
                <button
                  type="button"
                  onClick={() => onViewTimetable(trainer)}
                  className="inline-flex items-center justify-center min-h-[44px] px-5 py-3 border border-[#16150F] text-[#16150F] font-mono text-[11px] tracking-[0.14em] uppercase hover:bg-[#16150F] hover:text-[#F3F1EA] active:scale-[0.985] transition-[color,background-color,transform] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E44E12]"
                >
                  See {trainer.timetableCategory} classes
                </button>
              )}
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
