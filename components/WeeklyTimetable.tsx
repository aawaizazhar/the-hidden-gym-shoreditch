'use client';

import { useMemo, useRef, useState, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import {
  AlertCircle,
  ArrowRight,
  Check,
  Compass,
  Loader2,
  RotateCcw,
  X,
} from 'lucide-react';
import ConfirmDialog from '@/components/ConfirmDialog';
import RevealOnScroll from '@/components/RevealOnScroll';
import {
  DAYS_ORDER,
  INTEREST_OPTIONS,
  PLANNER_EXAMPLES,
  TIMETABLE_CATEGORIES,
  TIMETABLE_SESSIONS,
  TRAINING_GOALS,
  type ClassSession,
  type DayOfWeek,
  type DisciplineCategory,
} from '@/data/gymData';
import { scrollToSection } from '@/lib/scroll';

interface PlannedSessionItem {
  session: ClassSession;
  reason: string;
}

interface TimetablePlanResult {
  headline: string;
  rationale: string;
  recommendations: PlannedSessionItem[];
  recommendedGoal: string;
  recommendedInterest: string;
  strengthFloorNote: string;
}

interface WeeklyTimetableProps {
  headingLevel?: 'h1' | 'h2';
  initialCategory?: DisciplineCategory | 'All';
  selectedCategory?: DisciplineCategory | 'All';
  onSelectCategory?: (category: DisciplineCategory | 'All') => void;
  onBookClass?: (classTitle: string, category: DisciplineCategory) => void;
  onApplyPlan?: (selection: { goal: string; interest: string }) => void;
}

function categoryToGoal(category: DisciplineCategory): string {
  if (category === 'Martial Arts') return TRAINING_GOALS[2];
  if (category === 'Yoga & Mobility' || category === 'Conditioning') {
    return TRAINING_GOALS[1];
  }
  return TRAINING_GOALS[0];
}

export default function WeeklyTimetable({
  headingLevel = 'h2',
  initialCategory = 'All',
  selectedCategory,
  onSelectCategory,
  onBookClass,
  onApplyPlan,
}: WeeklyTimetableProps) {
  const router = useRouter();
  const [internalCategory, setInternalCategory] = useState<
    DisciplineCategory | 'All'
  >(initialCategory);
  const activeCategory = selectedCategory ?? internalCategory;
  const setCategory = (next: DisciplineCategory | 'All') => {
    if (onSelectCategory) {
      onSelectCategory(next);
    } else {
      setInternalCategory(next);
    }
  };

  const [selectedDay, setSelectedDay] = useState<DayOfWeek | 'All'>('All');
  const [promptInput, setPromptInput] = useState('');
  const [plannerStatus, setPlannerStatus] = useState<
    'idle' | 'loading' | 'success' | 'error'
  >('idle');
  const [plannerError, setPlannerError] = useState<string | null>(null);
  const [planResult, setPlanResult] = useState<TimetablePlanResult | null>(
    null
  );
  const [appliedPlan, setAppliedPlan] = useState(false);
  const [confirmClearOpen, setConfirmClearOpen] = useState(false);
  const isSubmittingRef = useRef(false);
  const plannerInputRef = useRef<HTMLInputElement>(null);

  const filteredSessions = useMemo(() => {
    return TIMETABLE_SESSIONS.filter((session) => {
      const matchesDay = selectedDay === 'All' || session.day === selectedDay;
      const matchesCategory =
        activeCategory === 'All' || session.category === activeCategory;
      return matchesDay && matchesCategory;
    });
  }, [selectedDay, activeCategory]);

  const plannedSessionIds = useMemo(() => {
    if (!planResult) return new Set<string>();
    return new Set(planResult.recommendations.map((item) => item.session.id));
  }, [planResult]);

  const hiddenPlannedCount = useMemo(() => {
    if (!planResult) return 0;
    const visibleIds = new Set(filteredSessions.map((s) => s.id));
    return planResult.recommendations.filter(
      (item) => !visibleIds.has(item.session.id)
    ).length;
  }, [filteredSessions, planResult]);

  const validatePrompt = (text: string): string | null => {
    const trimmed = text.trim();
    if (trimmed.length < 6) {
      return 'Tell us a little more about your goals or free days (at least 6 characters).';
    }
    if (trimmed.length > 500) {
      return 'Please keep your request under 500 characters.';
    }
    return null;
  };

  const requestPlan = async (queryText: string) => {
    if (isSubmittingRef.current) return;

    const validationError = validatePrompt(queryText);
    if (validationError) {
      setPlannerStatus('error');
      setPlannerError(validationError);
      plannerInputRef.current?.focus();
      return;
    }

    isSubmittingRef.current = true;
    setPlannerStatus('loading');
    setPlannerError(null);
    setAppliedPlan(false);

    try {
      const response = await fetch('/api/timetable-plan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: queryText.trim() }),
      });
      const data = await response.json();

      if (!response.ok || !data.ok || !data.plan) {
        setPlannerStatus('error');
        setPlannerError(
          data.error || 'Could not generate a weekly plan right now.'
        );
        return;
      }

      setPlanResult(data.plan as TimetablePlanResult);
      setPlannerStatus('success');
      setSelectedDay('All');
      setCategory('All');
    } catch {
      setPlannerStatus('error');
      setPlannerError(
        'Network error while reaching the timetable planner. Please check your connection and try again.'
      );
    } finally {
      isSubmittingRef.current = false;
    }
  };

  const handlePlannerSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    await requestPlan(promptInput);
  };

  const handleExampleClick = async (example: string) => {
    if (isSubmittingRef.current) return;
    setPromptInput(example);
    await requestPlan(example);
  };

  const handleConfirmClearPlan = () => {
    setPlanResult(null);
    setPlannerStatus('idle');
    setPlannerError(null);
    setAppliedPlan(false);
    setConfirmClearOpen(false);
    requestAnimationFrame(() => {
      plannerInputRef.current?.focus();
    });
  };

  const handleApplyToPass = () => {
    if (!planResult) return;
    if (onApplyPlan) {
      onApplyPlan({
        goal: planResult.recommendedGoal,
        interest: planResult.recommendedInterest,
      });
      setAppliedPlan(true);
      scrollToSection('visit', 'pass-name');
      return;
    }
    router.push(
      `/contact?goal=${encodeURIComponent(
        planResult.recommendedGoal
      )}&interest=${encodeURIComponent(planResult.recommendedInterest)}`
    );
  };

  const handleBookSession = (
    title: string,
    category: DisciplineCategory
  ) => {
    if (onBookClass) {
      onBookClass(title, category);
      scrollToSection('visit', 'pass-name');
      return;
    }
    router.push(
      `/contact?goal=${encodeURIComponent(
        categoryToGoal(category)
      )}&interest=${encodeURIComponent(INTEREST_OPTIONS[0])}`
    );
  };

  const HeadingTag = headingLevel;

  return (
    <section
      id="timetable"
      className="max-w-[1400px] mx-auto px-[clamp(20px,4vw,48px)] py-[clamp(72px,10vw,136px)] border-t border-[rgba(22,21,15,0.18)]"
    >
      <RevealOnScroll className="flex items-center gap-4 mb-[clamp(36px,5vw,72px)]">
        <span className="font-mono text-[11px] tracking-[0.14em] text-[#E44E12]">
          03
        </span>
        <span className="font-mono text-[11px] tracking-[0.14em] uppercase text-[#16150F]">
          Weekly Timetable · Live Schedule
        </span>
        <span
          className="flex-1 h-px bg-[rgba(22,21,15,0.18)]"
          aria-hidden="true"
        />
      </RevealOnScroll>

      <RevealOnScroll className="grid grid-cols-1 lg:grid-cols-[1fr_minmax(0,38ch)] gap-6 items-end mb-10">
        <HeadingTag className="font-serif font-normal text-[clamp(2.1rem,4.6vw,3.9rem)] leading-[1.05] tracking-[-0.015em] text-[#16150F] [text-wrap:balance]">
          Small rooms,
          <br />
          <em className="italic">real</em> coaching.
        </HeadingTag>
        <p className="text-[#6E6A5E]">
          18 coached sessions every week (70+ a month) across strength,
          conditioning, mobility, and martial arts. Capped at 12 spaces so
          nobody gets lost at the back.
        </p>
      </RevealOnScroll>

      {/* Integrated Natural-Language Timetable Planner */}
      <div
        className="mb-9 border border-[rgba(22,21,15,0.22)] bg-[#EBE7DC]/65 p-5 sm:p-7"
        aria-busy={plannerStatus === 'loading'}
      >
        <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-2 mb-4">
          <div className="flex items-center gap-2 font-mono text-[11px] tracking-[0.14em] uppercase text-[#E44E12]">
            <Compass className="w-4 h-4 shrink-0" strokeWidth={1.7} />
            <span>Ask the timetable</span>
          </div>
          <p className="font-mono text-[11px] tracking-[0.08em] uppercase text-[#6E6A5E]">
            Describe your week, goals, or niggles for a tailored mix
          </p>
        </div>

        <form
          onSubmit={handlePlannerSubmit}
          className="flex flex-col sm:flex-row gap-3"
          noValidate
        >
          <label htmlFor="timetable-planner-input" className="sr-only">
            Describe your weekly schedule, training goals, or physical niggles
          </label>
          <input
            ref={plannerInputRef}
            id="timetable-planner-input"
            type="text"
            value={promptInput}
            onChange={(e) => {
              setPromptInput(e.target.value);
              if (plannerStatus === 'error') {
                setPlannerStatus('idle');
                setPlannerError(null);
              }
            }}
            onBlur={() => {
              if (promptInput.trim().length > 0) {
                const err = validatePrompt(promptInput);
                if (err) {
                  setPlannerStatus('error');
                  setPlannerError(err);
                }
              }
            }}
            placeholder="e.g. Desk worker with stiff shoulders, free Tue and Thu evenings"
            maxLength={500}
            aria-invalid={plannerStatus === 'error'}
            aria-describedby="timetable-planner-hint"
            className="flex-1 min-w-0 min-h-[46px] bg-[#F3F1EA] border border-[rgba(22,21,15,0.24)] px-4 py-2.5 text-[15px] text-[#16150F] placeholder:text-[#6E6A5E]/70 transition-colors duration-200 focus:outline-none focus:border-[#16150F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E44E12]"
          />
          <button
            type="submit"
            disabled={plannerStatus === 'loading'}
            className="group inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-2.5 bg-[#16150F] text-[#F3F1EA] font-mono text-[11px] tracking-[0.14em] uppercase hover:bg-[#E44E12] active:scale-[0.985] transition-[color,background-color,transform] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E44E12]"
          >
            {plannerStatus === 'loading' ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Building week…</span>
              </>
            ) : (
              <>
                <span>Plan my week</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0.5 motion-reduce:transition-none" />
              </>
            )}
          </button>
        </form>

        <div
          id="timetable-planner-hint"
          className="mt-2 flex flex-wrap items-center justify-between gap-2 font-mono text-[10.5px] tracking-[0.1em] uppercase text-[#6E6A5E]"
        >
          <span>Minimum 6 characters · Tailored from real London E2 sessions</span>
          <span className="tabular-nums">{promptInput.length}/500</span>
        </div>

        {/* Quick Starter Examples */}
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <span className="font-mono text-[10.5px] tracking-[0.14em] uppercase text-[#6E6A5E] mr-1">
            Try:
          </span>
          {PLANNER_EXAMPLES.map((example) => (
            <button
              key={example}
              type="button"
              disabled={plannerStatus === 'loading'}
              onClick={() => handleExampleClick(example)}
              className="min-h-[36px] px-3 py-1.5 border border-[rgba(22,21,15,0.18)] bg-[#F3F1EA]/80 text-left text-xs text-[#16150F] hover:border-[#16150F] hover:bg-[#F3F1EA] active:scale-[0.99] transition-[color,background-color,border-color,transform] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E44E12]"
            >
              {example}
            </button>
          ))}
        </div>

        {/* Loading Skeleton State */}
        {plannerStatus === 'loading' && (
          <div
            role="status"
            aria-live="polite"
            className="mt-6 pt-6 border-t border-[rgba(22,21,15,0.2)] space-y-5 animate-editorial-in"
          >
            <div className="space-y-2.5">
              <div className="h-3 w-40 bg-[#16150F]/15 motion-safe:animate-pulse" />
              <div className="h-7 w-3/5 max-w-[380px] bg-[#16150F]/15 motion-safe:animate-pulse" />
              <div className="h-4 w-full max-w-[620px] bg-[#16150F]/10 motion-safe:animate-pulse" />
              <div className="h-4 w-4/5 max-w-[520px] bg-[#16150F]/10 motion-safe:animate-pulse" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {[0, 1].map((idx) => (
                <div
                  key={idx}
                  className="bg-[#F3F1EA] border border-[rgba(22,21,15,0.14)] p-4 space-y-3"
                >
                  <div className="flex justify-between gap-2">
                    <div className="h-3 w-28 bg-[#E44E12]/25 motion-safe:animate-pulse" />
                    <div className="h-3 w-20 bg-[#16150F]/10 motion-safe:animate-pulse" />
                  </div>
                  <div className="h-6 w-44 bg-[#16150F]/15 motion-safe:animate-pulse" />
                  <div className="h-4 w-full bg-[#16150F]/10 motion-safe:animate-pulse" />
                  <div className="h-3 w-36 bg-[#16150F]/10 motion-safe:animate-pulse pt-2" />
                </div>
              ))}
            </div>
            <span className="sr-only">
              Building your tailored weekly timetable plan…
            </span>
          </div>
        )}

        {/* Planner Error Banner with Direct Recovery */}
        {plannerStatus === 'error' && plannerError && (
          <div
            role="alert"
            className="mt-5 p-4 border border-[#E44E12] bg-[#F3F1EA] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-sm text-[#16150F] animate-editorial-in"
          >
            <div className="flex items-start gap-2.5">
              <AlertCircle
                className="w-4 h-4 text-[#E44E12] shrink-0 mt-0.5"
                strokeWidth={1.8}
              />
              <span>{plannerError}</span>
            </div>
            {promptInput.trim().length >= 6 && (
              <button
                type="button"
                onClick={() => requestPlan(promptInput)}
                className="inline-flex items-center gap-1.5 min-h-[36px] px-3.5 py-1.5 border border-[#16150F] font-mono text-[10.5px] tracking-[0.12em] uppercase text-[#16150F] hover:bg-[#16150F] hover:text-[#F3F1EA] active:scale-[0.98] transition-[color,background-color,transform] duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E44E12]"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Try again</span>
              </button>
            )}
          </div>
        )}

        {/* Structured Weekly Plan Output */}
        {plannerStatus !== 'loading' && planResult && (
          <div className="mt-6 pt-6 border-t border-[rgba(22,21,15,0.2)] animate-editorial-in">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="block font-mono text-[10.5px] tracking-[0.14em] uppercase text-[#E44E12] mb-1">
                  Recommended weekly mix
                </span>
                <h3 className="font-serif text-[clamp(1.4rem,2.6vw,1.9rem)] leading-tight text-[#16150F]">
                  {planResult.headline}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setConfirmClearOpen(true)}
                aria-label="Clear weekly plan"
                className="inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1.5 border border-[rgba(22,21,15,0.2)] font-mono text-[10.5px] tracking-[0.12em] uppercase text-[#6E6A5E] hover:text-[#16150F] hover:border-[#16150F] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E44E12]"
              >
                <X className="w-3.5 h-3.5" />
                <span>Clear</span>
              </button>
            </div>

            <p className="mt-3 text-[0.95rem] text-[#16150F]/85 max-w-[72ch] leading-relaxed">
              {planResult.rationale}
            </p>

            <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {planResult.recommendations.map(({ session, reason }) => (
                <article
                  key={session.id}
                  className="bg-[#F3F1EA] border border-[rgba(22,21,15,0.18)] hover:border-[rgba(22,21,15,0.42)] transition-colors duration-200 p-4 flex flex-col justify-between gap-2.5"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] tracking-[0.12em] uppercase">
                      <span className="text-[#E44E12]">
                        {session.day} · {session.startTime}–{session.endTime}
                      </span>
                      <span className="text-[#6E6A5E]">
                        {session.studioArea}
                      </span>
                    </div>
                    <h4 className="font-serif text-[1.25rem] text-[#16150F] mt-1.5">
                      {session.title}
                    </h4>
                    <p className="text-sm text-[#6E6A5E] mt-1 leading-relaxed">
                      {reason}
                    </p>
                  </div>

                  <p className="font-mono text-[10.5px] tracking-[0.1em] uppercase text-[#6E6A5E] pt-2 border-t border-[rgba(22,21,15,0.1)]">
                    {session.coach} · {session.level}
                  </p>
                </article>
              ))}
            </div>

            <p className="mt-4 font-mono text-[11px] tracking-[0.06em] text-[#6E6A5E]">
              <span className="text-[#16150F] uppercase">Floor note:</span>{' '}
              {planResult.strengthFloorNote}
            </p>

            <div className="mt-5 pt-4 border-t border-[rgba(22,21,15,0.15)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="font-mono text-[11px] tracking-[0.1em] uppercase text-[#6E6A5E] space-y-1">
                <div>
                  Suggested tier:{' '}
                  <span className="text-[#16150F] font-medium">
                    {planResult.recommendedInterest}
                  </span>
                </div>
                <div>
                  Visit focus:{' '}
                  <span className="text-[#16150F] font-medium">
                    {planResult.recommendedGoal}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleApplyToPass}
                className={`inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 text-[#F3F1EA] font-mono text-[11px] tracking-[0.14em] uppercase active:scale-[0.985] transition-[color,background-color,transform] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16150F] ${
                  appliedPlan
                    ? 'bg-[#16150F] hover:bg-[#E44E12]'
                    : 'bg-[#E44E12] hover:bg-[#16150F]'
                }`}
              >
                <Check className="w-3.5 h-3.5" />
                <span>
                  {appliedPlan
                    ? planResult.recommendedInterest === INTEREST_OPTIONS[0]
                      ? 'Applied to free pass ✓'
                      : 'Applied to visit form ✓'
                    : planResult.recommendedInterest === INTEREST_OPTIONS[0]
                      ? 'Apply to free pass →'
                      : 'Apply to visit form →'}
                </span>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Filter Controls */}
      <div className="flex flex-col gap-6 pb-6 border-b border-[rgba(22,21,15,0.18)]">
        {/* Day Filter */}
        <div className="flex flex-col sm:grid sm:grid-cols-[76px_1fr] sm:items-baseline gap-2.5 sm:gap-4">
          <span className="font-mono text-[10.5px] tracking-[0.16em] uppercase text-[#6E6A5E]">
            Day
          </span>
          <div
            className="flex flex-wrap items-center gap-2"
            role="group"
            aria-label="Filter timetable by day of week"
          >
            <button
              type="button"
              onClick={() => setSelectedDay('All')}
              aria-pressed={selectedDay === 'All'}
              className={`min-h-[40px] px-3.5 py-2 font-mono text-[11px] tracking-[0.14em] uppercase border active:scale-[0.98] transition-[color,background-color,border-color,transform] duration-180 ease-[cubic-bezier(0.16,1,0.3,1)] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E44E12] ${
                selectedDay === 'All'
                  ? 'bg-[#16150F] text-[#F3F1EA] border-[#16150F]'
                  : 'bg-transparent text-[#16150F] border-[rgba(22,21,15,0.2)] hover:border-[#16150F]'
              }`}
            >
              All Days
            </button>
            {DAYS_ORDER.map((day) => (
              <button
                key={day}
                type="button"
                onClick={() => setSelectedDay(day)}
                aria-pressed={selectedDay === day}
                className={`min-h-[40px] px-3.5 py-2 font-mono text-[11px] tracking-[0.14em] uppercase border active:scale-[0.98] transition-[color,background-color,border-color,transform] duration-180 ease-[cubic-bezier(0.16,1,0.3,1)] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E44E12] ${
                  selectedDay === day
                    ? 'bg-[#16150F] text-[#F3F1EA] border-[#16150F]'
                    : 'bg-transparent text-[#16150F] border-[rgba(22,21,15,0.2)] hover:border-[#16150F]'
                }`}
              >
                {day}
              </button>
            ))}
          </div>
        </div>

        {/* Category Filter */}
        <div className="flex flex-col sm:grid sm:grid-cols-[76px_1fr] sm:items-baseline gap-2.5 sm:gap-4">
          <span className="font-mono text-[10.5px] tracking-[0.16em] uppercase text-[#6E6A5E]">
            Focus
          </span>
          <div
            className="flex flex-wrap items-center gap-2"
            role="group"
            aria-label="Filter timetable by discipline"
          >
            <button
              type="button"
              onClick={() => setCategory('All')}
              aria-pressed={activeCategory === 'All'}
              className={`min-h-[40px] px-3.5 py-2 font-mono text-[11px] tracking-[0.14em] uppercase border active:scale-[0.98] transition-[color,background-color,border-color,transform] duration-180 ease-[cubic-bezier(0.16,1,0.3,1)] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E44E12] ${
                activeCategory === 'All'
                  ? 'bg-[#E44E12] text-[#F3F1EA] border-[#E44E12]'
                  : 'bg-transparent text-[#16150F] border-[rgba(22,21,15,0.2)] hover:border-[#16150F]'
              }`}
            >
              All Disciplines
            </button>
            {TIMETABLE_CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setCategory(category)}
                aria-pressed={activeCategory === category}
                className={`min-h-[40px] px-3.5 py-2 font-mono text-[11px] tracking-[0.14em] uppercase border active:scale-[0.98] transition-[color,background-color,border-color,transform] duration-180 ease-[cubic-bezier(0.16,1,0.3,1)] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E44E12] ${
                  activeCategory === category
                    ? 'bg-[#E44E12] text-[#F3F1EA] border-[#E44E12]'
                    : 'bg-transparent text-[#16150F] border-[rgba(22,21,15,0.2)] hover:border-[#16150F]'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Results Count */}
      <div
        className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 py-4 font-mono text-[11px] tracking-[0.14em] uppercase text-[#6E6A5E]"
        aria-live="polite"
      >
        <span className="tabular-nums">
          {filteredSessions.length} weekly{' '}
          {filteredSessions.length === 1 ? 'session' : 'sessions'}
          {hiddenPlannedCount > 0
            ? ` · ${hiddenPlannedCount} planned hidden by filter`
            : ''}
        </span>
        {(selectedDay !== 'All' || activeCategory !== 'All') && (
          <button
            type="button"
            onClick={() => {
              setSelectedDay('All');
              setCategory('All');
            }}
            className="inline-flex items-center gap-1.5 min-h-[36px] text-[#E44E12] hover:underline whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E44E12]"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset filters</span>
          </button>
        )}
      </div>

      {/* Timetable Rows or Rich Empty State */}
      {filteredSessions.length === 0 ? (
        <div className="border-y border-[rgba(22,21,15,0.18)] py-14 px-4 text-center space-y-5 animate-editorial-in">
          <p className="font-serif text-2xl text-[#16150F]">
            No{' '}
            {activeCategory !== 'All'
              ? `${activeCategory.toLowerCase()} `
              : ''}
            sessions scheduled
            {selectedDay !== 'All' ? ` for ${selectedDay}` : ''}.
          </p>
          <p className="text-[#6E6A5E] max-w-[46ch] mx-auto text-sm">
            The strength floor remains open during all staffed hours. Clear one
            filter below or view the full seven-day timetable.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
            {selectedDay !== 'All' && (
              <button
                type="button"
                onClick={() => setSelectedDay('All')}
                className="inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 border border-[rgba(22,21,15,0.25)] font-mono text-[11px] tracking-[0.12em] uppercase hover:border-[#16150F] active:scale-[0.98] transition-[border-color,transform] duration-200 cursor-pointer"
              >
                <X className="w-3.5 h-3.5 text-[#E44E12]" />
                <span>Clear day ({selectedDay})</span>
              </button>
            )}
            {activeCategory !== 'All' && (
              <button
                type="button"
                onClick={() => setCategory('All')}
                className="inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 border border-[rgba(22,21,15,0.25)] font-mono text-[11px] tracking-[0.12em] uppercase hover:border-[#16150F] active:scale-[0.98] transition-[border-color,transform] duration-200 cursor-pointer"
              >
                <X className="w-3.5 h-3.5 text-[#E44E12]" />
                <span>Clear focus ({activeCategory})</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => {
                setSelectedDay('All');
                setCategory('All');
              }}
              className="inline-flex items-center justify-center min-h-[40px] px-5 py-2 bg-[#16150F] text-[#F3F1EA] font-mono text-[11px] tracking-[0.14em] uppercase hover:bg-[#E44E12] active:scale-[0.98] transition-[color,background-color,transform] duration-200 cursor-pointer"
            >
              Show full week
            </button>
          </div>
        </div>
      ) : (
        <ul
          key={`${selectedDay}-${activeCategory}`}
          className={`border-b border-[rgba(22,21,15,0.18)] ${
            selectedDay !== 'All' || activeCategory !== 'All'
              ? 'animate-editorial-in'
              : ''
          }`}
        >
          {filteredSessions.map((session) => {
            const isPlanned = plannedSessionIds.has(session.id);

            return (
              <li
                key={session.id}
                className={`group grid grid-cols-1 md:grid-cols-[90px_130px_1fr_180px_130px] items-start md:items-center gap-3 md:gap-5 py-5 border-t border-[rgba(22,21,15,0.18)] transition-colors duration-200 px-2 ${
                  isPlanned
                    ? 'bg-[#E44E12]/[0.06] hover:bg-[#E44E12]/[0.1]'
                    : 'hover:bg-[#16150F]/[0.03]'
                }`}
              >
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[11px] tracking-[0.14em] uppercase text-[#E44E12]">
                    {session.day}
                  </span>
                </div>

                <div className="font-mono text-[12px] tracking-[0.06em] text-[#16150F] tabular-nums">
                  <span>
                    {session.startTime}–{session.endTime}
                  </span>
                  <span className="text-[#6E6A5E] ml-2">
                    ({session.duration})
                  </span>
                </div>

                <div className="min-w-0">
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <h3 className="font-serif text-[1.35rem] leading-tight text-[#16150F]">
                      {session.title}
                    </h3>
                    {isPlanned && (
                      <span className="font-mono text-[10.5px] tracking-[0.14em] uppercase text-[#E44E12]">
                        In your plan
                      </span>
                    )}
                  </div>
                  <p className="font-mono text-[11px] tracking-[0.1em] uppercase text-[#6E6A5E] mt-1">
                    {session.category} <span aria-hidden="true">·</span>{' '}
                    {session.studioArea} <span aria-hidden="true">·</span>{' '}
                    {session.level}
                  </p>
                </div>

                <span className="text-sm text-[#6E6A5E] md:text-[#16150F]">
                  {session.coach}
                </span>

                <button
                  type="button"
                  onClick={() =>
                    handleBookSession(session.title, session.category)
                  }
                  className="group/btn justify-self-start md:justify-self-end inline-flex items-center gap-1.5 min-h-[40px] font-mono text-[11px] tracking-[0.14em] uppercase text-[#16150F] border-b border-[rgba(22,21,15,0.35)] hover:text-[#E44E12] hover:border-[#E44E12] active:scale-[0.98] transition-[color,border-color,transform] duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E44E12]"
                >
                  <span>Try free</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/btn:translate-x-1 motion-reduce:transition-none" />
                </button>
              </li>
            );
          })}
        </ul>
      )}

      <ConfirmDialog
        open={confirmClearOpen}
        title="Discard your generated weekly plan?"
        description="This removes your recommended session highlights and pre-filled tier summary. You can generate a new plan anytime."
        confirmLabel="Clear plan"
        cancelLabel="Keep plan"
        onConfirm={handleConfirmClearPlan}
        onCancel={() => setConfirmClearOpen(false)}
      />
    </section>
  );
}
