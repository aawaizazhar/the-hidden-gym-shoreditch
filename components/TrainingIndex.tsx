'use client';

import { useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import { ArrowRight } from 'lucide-react';
import EditorialImage from '@/components/EditorialImage';
import {
  DISCIPLINES,
  type DisciplineCategory,
  type DisciplineItem,
} from '@/data/gymData';

const DisciplineDrawer = dynamic(
  () => import('@/components/DisciplineDrawer'),
  { ssr: false }
);

interface TrainingIndexProps {
  onFilterTimetable: (category: DisciplineCategory) => void;
  onClaimPass: (goal: string) => void;
}

const GOAL_MAP: Record<string, string> = {
  'strength-floor': 'Strength floor & free weights',
  classes: 'Group classes & conditioning',
  'martial-arts': 'Martial arts (Karate / Kickboxing)',
  'personal-training': 'Personal training (1 : 1)',
  therapies: 'Physiotherapy or osteopathy',
};

export default function TrainingIndex({
  onFilterTimetable,
  onClaimPass,
}: TrainingIndexProps) {
  const [activeDiscipline, setActiveDiscipline] =
    useState<DisciplineItem | null>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);

  const closeDrawer = () => {
    setActiveDiscipline(null);
    lastTriggerRef.current?.focus();
  };

  const handleViewTimetable = (discipline: DisciplineItem) => {
    const category = discipline.timetableCategory;
    setActiveDiscipline(null);
    if (category) {
      onFilterTimetable(category);
    }
    const target = document.getElementById('timetable');
    target?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleBookPass = (discipline: DisciplineItem) => {
    setActiveDiscipline(null);
    onClaimPass(GOAL_MAP[discipline.id] || 'Just coming to look around');
    const target = document.getElementById('visit');
    target?.scrollIntoView({ behavior: 'smooth' });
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
        <span
          className="flex-1 h-px bg-[rgba(22,21,15,0.18)]"
          aria-hidden="true"
        />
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
              onClick={(event) => {
                lastTriggerRef.current = event.currentTarget;
                setActiveDiscipline(discipline);
              }}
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

      {activeDiscipline && (
        <DisciplineDrawer
          discipline={activeDiscipline}
          onClose={closeDrawer}
          onBookPass={handleBookPass}
          onViewTimetable={handleViewTimetable}
        />
      )}
    </section>
  );
}
