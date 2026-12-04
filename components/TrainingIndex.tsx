'use client';

import { useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import { useRouter } from 'next/navigation';
import { ArrowRight } from 'lucide-react';
import EditorialImage from '@/components/EditorialImage';
import RevealOnScroll from '@/components/RevealOnScroll';
import {
  DISCIPLINES,
  DISCIPLINE_GOAL_MAP,
  INTEREST_OPTIONS,
  getDisciplineBySlug,
  type DisciplineCategory,
  type DisciplineItem,
} from '@/data/gymData';
import { scrollToSection } from '@/lib/scroll';

const DisciplineDrawer = dynamic(
  () => import('@/components/DisciplineDrawer'),
  { ssr: false }
);

interface TrainingIndexProps {
  headingLevel?: 'h1' | 'h2';
  onFilterTimetable?: (category: DisciplineCategory | 'All') => void;
  onClaimPass?: (goal: string) => void;
}

export default function TrainingIndex({
  headingLevel = 'h2',
  onFilterTimetable,
  onClaimPass,
}: TrainingIndexProps) {
  const router = useRouter();
  const [activeDiscipline, setActiveDiscipline] =
    useState<DisciplineItem | null>(null);
  const [drawerMounted, setDrawerMounted] = useState(false);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);
  const originPathRef = useRef<string>('/');
  const pushedUrlRef = useRef<boolean>(false);

  const restoreParentUrl = () => {
    if (
      typeof window !== 'undefined' &&
      window.location.pathname.startsWith('/training/')
    ) {
      if (pushedUrlRef.current) {
        pushedUrlRef.current = false;
        window.history.back();
      } else {
        window.history.replaceState(null, '', originPathRef.current || '/');
      }
    }
  };

  useEffect(() => {
    const handlePopState = () => {
      const path = window.location.pathname;
      const match = path.match(/^\/training\/([^/]+)$/);
      if (match) {
        const found = getDisciplineBySlug(match[1]);
        if (found) {
          pushedUrlRef.current = true;
          setDrawerMounted(true);
          setActiveDiscipline(found);
          return;
        }
      }
      pushedUrlRef.current = false;
      setActiveDiscipline(null);
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const openDrawerWithUrl = (
    discipline: DisciplineItem,
    trigger: HTMLButtonElement
  ) => {
    lastTriggerRef.current = trigger;
    if (typeof window !== 'undefined') {
      if (!window.location.pathname.startsWith('/training/')) {
        originPathRef.current =
          window.location.pathname + window.location.search;
      }
      const nextUrl = `/training/${discipline.id}`;
      if (window.location.pathname !== nextUrl) {
        window.history.pushState(
          { drawer: 'discipline', slug: discipline.id },
          '',
          nextUrl
        );
        pushedUrlRef.current = true;
      }
    }
    setDrawerMounted(true);
    setActiveDiscipline(discipline);
  };

  const closeDrawer = () => {
    setActiveDiscipline(null);
    restoreParentUrl();
    requestAnimationFrame(() => {
      lastTriggerRef.current?.focus({ preventScroll: true });
    });
  };

  const handleViewTimetable = (discipline: DisciplineItem) => {
    const category = discipline.timetableCategory;
    setActiveDiscipline(null);
    pushedUrlRef.current = false;
    if (onFilterTimetable) {
      if (
        typeof window !== 'undefined' &&
        window.location.pathname.startsWith('/training/')
      ) {
        window.history.replaceState(null, '', originPathRef.current || '/');
      }
      if (category) {
        onFilterTimetable(category);
      }
      scrollToSection('timetable');
      return;
    }

    router.push(
      category && category !== 'All'
        ? `/timetable?category=${encodeURIComponent(category)}`
        : '/timetable'
    );
  };

  const handleBookPass = (discipline: DisciplineItem) => {
    const goal =
      DISCIPLINE_GOAL_MAP[discipline.id] || 'Just coming to look around';
    setActiveDiscipline(null);
    pushedUrlRef.current = false;
    if (onClaimPass) {
      if (
        typeof window !== 'undefined' &&
        window.location.pathname.startsWith('/training/')
      ) {
        window.history.replaceState(null, '', originPathRef.current || '/');
      }
      onClaimPass(goal);
      scrollToSection('visit', 'pass-name');
      return;
    }

    router.push(
      `/contact?goal=${encodeURIComponent(goal)}&interest=${encodeURIComponent(
        INTEREST_OPTIONS[0]
      )}`
    );
  };

  const HeadingTag = headingLevel;

  return (
    <section
      id="training"
      className="max-w-[1400px] mx-auto px-[clamp(20px,4vw,48px)] py-[clamp(72px,10vw,136px)]"
    >
      <RevealOnScroll className="flex items-center gap-4 mb-[clamp(36px,5vw,72px)]">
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
      </RevealOnScroll>

      <RevealOnScroll className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-[clamp(36px,5vw,64px)]">
        <HeadingTag className="font-serif font-normal text-[clamp(2.1rem,4.6vw,3.9rem)] leading-[1.05] tracking-[-0.015em] text-[#16150F] [text-wrap:balance]">
          Five ways
          <br />
          to <em className="italic">work</em> it.
        </HeadingTag>
        <p className="font-mono text-[11px] tracking-[0.14em] uppercase text-[#6E6A5E] max-w-[34ch]">
          Select any discipline below to inspect equipment, coaching &amp; hours.
        </p>
      </RevealOnScroll>

      <ul className="border-b border-[rgba(22,21,15,0.18)]">
        {DISCIPLINES.map((discipline, index) => (
          <li
            key={discipline.id}
            className="border-t border-[rgba(22,21,15,0.18)]"
          >
            <RevealOnScroll delayMs={index * 45}>
              <button
                type="button"
                onClick={(event) =>
                  openDrawerWithUrl(discipline, event.currentTarget)
                }
                aria-haspopup="dialog"
                className="group relative w-full text-left grid grid-cols-[44px_1fr_32px] md:grid-cols-[70px_1fr_auto_44px] items-center gap-4 md:gap-5 py-[clamp(22px,3vw,34px)] px-2.5 transition-[color,background-color] duration-250 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-[#16150F] hover:text-[#F3F1EA] active:bg-[#16150F]/95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E44E12] cursor-pointer"
              >
                <span className="font-mono text-[11px] tracking-[0.14em] uppercase text-[#E44E12] tabular-nums">
                  {discipline.indexLabel}
                </span>

                <div className="min-w-0">
                  <h3 className="font-serif font-normal text-[clamp(1.5rem,3.2vw,2.5rem)] leading-[1.1] tracking-[-0.01em]">
                    {discipline.title}
                  </h3>
                  <p className="text-[#6E6A5E] group-hover:text-[#F3F1EA]/70 max-w-[54ch] text-[0.95rem] mt-1.5 transition-colors duration-250 ease-[cubic-bezier(0.16,1,0.3,1)]">
                    {discipline.shortDescription}
                  </p>
                </div>

                <span className="hidden md:inline font-mono text-[11px] tracking-[0.14em] uppercase whitespace-nowrap">
                  {discipline.tag}
                </span>

                <span className="justify-self-end transition-transform duration-250 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1.5 group-hover:text-[#E44E12] motion-reduce:transition-none motion-reduce:group-hover:translate-x-0">
                  <ArrowRight className="w-5 h-5" strokeWidth={1.5} />
                </span>

                {/* Desktop Hover Editorial Preview */}
                <div
                  aria-hidden="true"
                  className="hidden lg:block pointer-events-none absolute right-[14%] top-1/2 z-10 w-[185px] aspect-[3/4] opacity-0 -translate-y-[46%] rotate-3 scale-95 transition-[opacity,transform] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:opacity-100 group-hover:-translate-y-1/2 group-hover:-rotate-2 group-hover:scale-100 motion-reduce:hidden shadow-2xl"
                >
                  <EditorialImage
                    src={discipline.image}
                    alt=""
                    className="w-full h-full"
                    sizes="185px"
                  />
                </div>
              </button>
            </RevealOnScroll>
          </li>
        ))}
      </ul>

      {drawerMounted && (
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
