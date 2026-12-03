'use client';

import { useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import { useRouter } from 'next/navigation';
import { ArrowRight } from 'lucide-react';
import EditorialImage from '@/components/EditorialImage';
import RevealOnScroll from '@/components/RevealOnScroll';
import {
  INTEREST_OPTIONS,
  TRAINERS,
  getTrainerBySlug,
  type DisciplineCategory,
  type TrainerProfile,
} from '@/data/gymData';
import { scrollToSection } from '@/lib/scroll';

const TrainerDrawer = dynamic(() => import('@/components/TrainerDrawer'), {
  ssr: false,
});

interface TrainersSectionProps {
  headingLevel?: 'h1' | 'h2';
  onFilterTimetable?: (category: DisciplineCategory) => void;
  onClaimPass?: (goal: string) => void;
}

export default function TrainersSection({
  headingLevel = 'h2',
  onFilterTimetable,
  onClaimPass,
}: TrainersSectionProps) {
  const router = useRouter();
  const [activeTrainer, setActiveTrainer] = useState<TrainerProfile | null>(
    null
  );
  const [drawerMounted, setDrawerMounted] = useState(false);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);
  const originPathRef = useRef<string>('/');
  const pushedUrlRef = useRef<boolean>(false);

  const restoreParentUrl = () => {
    if (
      typeof window !== 'undefined' &&
      window.location.pathname.startsWith('/trainers/')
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
      const match = path.match(/^\/trainers\/([^/]+)$/);
      if (match) {
        const found = getTrainerBySlug(match[1]);
        if (found) {
          pushedUrlRef.current = true;
          setDrawerMounted(true);
          setActiveTrainer(found);
          return;
        }
      }
      pushedUrlRef.current = false;
      setActiveTrainer(null);
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const openDrawerWithUrl = (
    trainer: TrainerProfile,
    trigger: HTMLButtonElement
  ) => {
    lastTriggerRef.current = trigger;
    if (typeof window !== 'undefined') {
      if (!window.location.pathname.startsWith('/trainers/')) {
        originPathRef.current =
          window.location.pathname + window.location.search;
      }
      const nextUrl = `/trainers/${trainer.id}`;
      if (window.location.pathname !== nextUrl) {
        window.history.pushState(
          { drawer: 'trainer', slug: trainer.id },
          '',
          nextUrl
        );
        pushedUrlRef.current = true;
      }
    }
    setDrawerMounted(true);
    setActiveTrainer(trainer);
  };

  const closeDrawer = () => {
    setActiveTrainer(null);
    restoreParentUrl();
    requestAnimationFrame(() => {
      lastTriggerRef.current?.focus({ preventScroll: true });
    });
  };

  const handleBookPass = (trainer: TrainerProfile) => {
    setActiveTrainer(null);
    pushedUrlRef.current = false;
    if (onClaimPass) {
      if (
        typeof window !== 'undefined' &&
        window.location.pathname.startsWith('/trainers/')
      ) {
        window.history.replaceState(null, '', originPathRef.current || '/');
      }
      onClaimPass(trainer.defaultPassGoal);
      scrollToSection('visit', 'pass-name');
      return;
    }

    router.push(
      `/contact?goal=${encodeURIComponent(
        trainer.defaultPassGoal
      )}&interest=${encodeURIComponent(INTEREST_OPTIONS[0])}`
    );
  };

  const handleViewTimetable = (trainer: TrainerProfile) => {
    const category = trainer.timetableCategory;
    setActiveTrainer(null);
    pushedUrlRef.current = false;
    if (onFilterTimetable) {
      if (
        typeof window !== 'undefined' &&
        window.location.pathname.startsWith('/trainers/')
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
      category
        ? `/timetable?category=${encodeURIComponent(category)}`
        : '/timetable'
    );
  };

  const HeadingTag = headingLevel;

  return (
    <section
      id="trainers"
      className="relative max-w-[1400px] mx-auto px-[clamp(20px,4vw,48px)] py-[clamp(72px,10vw,136px)] border-t border-[rgba(22,21,15,0.18)]"
    >
      {/* Legacy anchor continuity for #coaches deep links */}
      <span
        id="coaches"
        aria-hidden="true"
        className="block h-0 overflow-hidden scroll-mt-[84px]"
      />

      <RevealOnScroll className="flex items-center gap-4 mb-[clamp(36px,5vw,72px)]">
        <span className="font-mono text-[11px] tracking-[0.14em] text-[#E44E12]">
          05
        </span>
        <span className="font-mono text-[11px] tracking-[0.14em] uppercase text-[#16150F]">
          Trainers · Coaches &amp; Practitioners
        </span>
        <span
          className="flex-1 h-px bg-[rgba(22,21,15,0.18)]"
          aria-hidden="true"
        />
      </RevealOnScroll>

      <RevealOnScroll className="grid grid-cols-1 lg:grid-cols-[1fr_minmax(0,42ch)] gap-6 items-end mb-[clamp(40px,5vw,64px)]">
        <HeadingTag className="font-serif font-normal text-[clamp(2.1rem,4.6vw,3.9rem)] leading-[1.05] tracking-[-0.015em] text-[#16150F] [text-wrap:balance]">
          People who know
          <br />
          your <em className="italic">name</em>.
        </HeadingTag>
        <p className="text-[#6E6A5E]">
          Strength coaches, resident martial arts instructors, and registered
          in-house practitioners under one roof at Copperfield Mews. Click any
          trainer below to explore their specializations and training options.
        </p>
      </RevealOnScroll>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-[rgba(22,21,15,0.18)]">
        {TRAINERS.map((trainer, index) => (
          <article
            key={trainer.id}
            className="border-b border-[rgba(22,21,15,0.18)] py-8 md:px-5 lg:px-6 first:md:pl-0 md:[&:nth-child(2n+1)]:pl-0 lg:[&:nth-child(2n+1)]:px-6 lg:[&:nth-child(3n+1)]:pl-0 lg:[&:nth-child(3n)]:pr-0 hover:border-b-[#16150F] transition-[border-color] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)]"
          >
            <RevealOnScroll delayMs={(index % 3) * 55} className="h-full">
              <button
                type="button"
                onClick={(event) =>
                  openDrawerWithUrl(trainer, event.currentTarget)
                }
                aria-haspopup="dialog"
                aria-expanded={activeTrainer?.id === trainer.id}
                className="group w-full h-full min-h-[44px] text-left flex flex-col justify-between gap-5 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E44E12]"
              >
                <div className="w-full">
                  <div className="flex items-baseline justify-between gap-4 font-mono text-[11px] tracking-[0.14em] uppercase mb-3">
                    <span className="text-[#E44E12]">{trainer.indexLabel}</span>
                    <span className="text-[#6E6A5E] text-right">
                      {trainer.role}
                    </span>
                  </div>

                  <div className="aspect-[3/4] w-full overflow-hidden border border-[rgba(22,21,15,0.16)] mb-5">
                    <EditorialImage
                      src={trainer.image}
                      alt={trainer.imageAlt}
                      hoverZoom
                      className="w-full h-full"
                      imgClassName="object-top"
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 410px"
                    />
                  </div>

                  <h3 className="font-serif text-[1.65rem] leading-tight text-[#16150F] group-hover:text-[#E44E12] transition-colors duration-200">
                    {trainer.name}
                  </h3>

                  <p className="font-mono text-[11px] tracking-[0.08em] uppercase text-[#6E6A5E] mt-1.5">
                    {trainer.specialties}
                  </p>

                  <p className="text-[0.95rem] text-[#16150F]/80 leading-relaxed mt-3.5">
                    {trainer.bio}
                  </p>
                </div>

                <div className="w-full pt-3.5 border-t border-[rgba(22,21,15,0.12)] flex items-center justify-between gap-3 font-mono text-[10.5px] tracking-[0.12em] uppercase">
                  <span className="text-[#6E6A5E] truncate">
                    {trainer.credentials}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[#16150F] group-hover:text-[#E44E12] whitespace-nowrap shrink-0 transition-colors duration-200">
                    <span>View profile</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1 motion-reduce:transition-none" />
                  </span>
                </div>
              </button>
            </RevealOnScroll>
          </article>
        ))}
      </div>

      {drawerMounted && (
        <TrainerDrawer
          trainer={activeTrainer}
          onClose={closeDrawer}
          onBookPass={handleBookPass}
          onViewTimetable={handleViewTimetable}
        />
      )}
    </section>
  );
}
