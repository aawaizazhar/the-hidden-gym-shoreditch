'use client';

import { useMemo, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Check,
  Compass,
  Loader2,
  RotateCcw,
  X,
} from 'lucide-react';
import {
  DAYS_ORDER,
  PLANNER_EXAMPLES,
  TIMETABLE_CATEGORIES,
  TIMETABLE_SESSIONS,
  type ClassSession,
  type DayOfWeek,
  type DisciplineCategory,
} from '@/data/gymData';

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
  selectedCategory: DisciplineCategory | 'All';
  onSelectCategory: (category: DisciplineCategory | 'All') => void;
  onBookClass: (classTitle: string, category: DisciplineCategory) => void;
  onApplyPlan: (selection: { goal: string; interest: string }) => void;
}

export default function WeeklyTimetable({
  selectedCategory,
  onSelectCategory,
  onBookClass,
  onApplyPlan,
}: WeeklyTimetableProps) {
  const [selectedDay, setSelectedDay] = useState<DayOfWeek | 'All'>('All');
  const [promptInput, setPromptInput] = useState('');
  const [plannerStatus, setPlannerStatus] = useState<
    'idle' | 'loading' | 'success' | 'error'
  >('idle');
  const [plannerError, setPlannerError] = useState<string | null>(null);
  const [planResult, setPlanResult] = useState<TimetablePlanResult | null>(
    null
  );

  const filteredSessions = useMemo(() => {
    return TIMETABLE_SESSIONS.filter((session) => {
      const matchesDay = selectedDay === 'All' || session.day === selectedDay;
      const matchesCategory =
        selectedCategory === 'All' || session.category === selectedCategory;
      return matchesDay && matchesCategory;
    });
  }, [selectedDay, selectedCategory]);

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

  const requestPlan = async (queryText: string) => {
    const trimmed = queryText.trim();
    if (trimmed.length < 6) {
      setPlannerStatus('error');
      setPlannerError(
        'Tell us a little more about your goals or free days (at least 6 characters).'
      );
      return;
    }

    setPlannerStatus('loading');
    setPlannerError(null);

    try {
      const response = await fetch('/api/timetable-plan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: trimmed }),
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
      onSelectCategory('All');
    } catch {
      setPlannerStatus('error');
      setPlannerError(
        'Network error while reaching the timetable planner. Please try again.'
      );
    }
  };

  const handlePlannerSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    await requestPlan(promptInput);
  };

  const handleExampleClick = async (example: string) => {
    setPromptInput(example);
    await requestPlan(example);
  };

  const handleClearPlan = () => {
    setPlanResult(null);
    setPlannerStatus('idle');
    setPlannerError(null);
  };

  const handleApplyToPass = () => {
    if (!planResult) return;
    onApplyPlan({
      goal: planResult.recommendedGoal,
      interest: planResult.recommendedInterest,
    });
    const target = document.getElementById('visit');
    target?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleBookSession = (
    title: string,
    category: DisciplineCategory
  ) => {
    onBookClass(title, category);
    const target = document.getElementById('visit');
    target?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="timetable"
      className="max-w-[1400px] mx-auto px-[clamp(20px,4vw,48px)] py-[clamp(72px,10vw,136px)] border-t border-[rgba(22,21,15,0.18)]"
    >
      <div className="flex items-center gap-4 mb-[clamp(36px,5vw,72px)]">
        <span className="font-mono text-[11px] tracking-[0.14em] text-[#E44E12]">
          03
        </span>
        <span className="font-mono text-[11px] tracking-[0.14em] uppercase text-[#16150F]">
          Weekly Timetable · Live Schedule
        </span>
        <span className="flex-1 h-px bg-[rgba(22,21,15,0.18)]" aria-hidden="true" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_minmax(0,38ch)] gap-6 items-end mb-10">
        <h2 className="font-serif font-normal text-[clamp(2.1rem,4.6vw,3.9rem)] leading-[1.05] tracking-[-0.015em] text-[#16150F] [text-wrap:balance]">
          Small rooms,
          <br />
          <em className="italic">real</em> coaching.
        </h2>
        <p className="text-[#6E6A5E]">
          Forty-plus coached sessions every month across strength, conditioning,
          mobility, and martial arts. Capped at 12 spaces so nobody gets lost at
          the back.
        </p>
      </div>

      {/* Integrated Natural-Language Timetable Planner */}
      <div className="mb-9 border border-[rgba(22,21,15,0.22)] bg-[#EBE7DC]/65 p-5 sm:p-7">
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
            placeholder="e.g. Desk worker with stiff shoulders, free Tue and Thu evenings"
            maxLength={500}
            className="flex-1 min-w-0 min-h-[46px] bg-[#F3F1EA] border border-[rgba(22,21,15,0.24)] px-4 py-2.5 text-[15px] text-[#16150F] placeholder:text-[#6E6A5E]/70 focus:outline-none focus:border-[#16150F]"
          />
          <button
            type="submit"
            disabled={plannerStatus === 'loading'}
            className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-2.5 bg-[#16150F] text-[#F3F1EA] font-mono text-[11px] tracking-[0.14em] uppercase hover:bg-[#E44E12] transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60"
          >
            {plannerStatus === 'loading' ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Building week…</span>
              </>
            ) : (
              <>
                <span>Plan my week</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </>
            )}
          </button>
        </form>

        {/* Quick Starter Examples */}
        <div className="mt-3.5 flex flex-wrap items-center gap-2">
          <span className="font-mono text-[10.5px] tracking-[0.14em] uppercase text-[#6E6A5E] mr-1">
            Try:
          </span>
          {PLANNER_EXAMPLES.map((example) => (
            <button
              key={example}
              type="button"
              disabled={plannerStatus === 'loading'}
              onClick={() => handleExampleClick(example)}
              className="min-h-[36px] px-3 py-1.5 border border-[rgba(22,21,15,0.18)] bg-[#F3F1EA]/80 text-left text-xs text-[#16150F] hover:border-[#16150F] hover:bg-[#F3F1EA] transition-colors cursor-pointer disabled:opacity-60"
            >
              {example}
            </button>
          ))}
        </div>

        {/* Planner Error Banner */}
        {plannerStatus === 'error' && plannerError && (
          <div
            role="alert"
            className="mt-5 p-3.5 border border-[#E44E12] bg-[#F3F1EA] flex items-start gap-2.5 text-sm text-[#16150F]"
          >
            <AlertCircle
              className="w-4 h-4 text-[#E44E12] shrink-0 mt-0.5"
              strokeWidth={1.8}
            />
            <span>{plannerError}</span>
          </div>
        )}

        {/* Structured Weekly Plan Output */}
        {planResult && (
          <div className="mt-6 pt-6 border-t border-[rgba(22,21,15,0.2)]">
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
                onClick={handleClearPlan}
                aria-label="Clear weekly plan"
                className="inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1.5 border border-[rgba(22,21,15,0.2)] font-mono text-[10.5px] tracking-[0.12em] uppercase text-[#6E6A5E] hover:text-[#16150F] hover:border-[#16150F] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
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
                  className="bg-[#F3F1EA] border border-[rgba(22,21,15,0.18)] p-4 flex flex-col justify-between gap-2.5"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] tracking-[0.12em] uppercase">
                      <span className="text-[#E44E12]">
                        {session.day} · {session.startTime}–{session.endTime}
                      </span>
                      <span className="text-[#6E6A5E]">{session.studioArea}</span>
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
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 bg-[#E44E12] text-[#F3F1EA] font-mono text-[11px] tracking-[0.14em] uppercase hover:bg-[#16150F] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Check className="w-3.5 h-3.5" />
                <span>Apply to free pass →</span>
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
              className={`min-h-[40px] px-3.5 py-2 font-mono text-[11px] tracking-[0.14em] uppercase border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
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
                className={`min-h-[40px] px-3.5 py-2 font-mono text-[11px] tracking-[0.14em] uppercase border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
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
              onClick={() => onSelectCategory('All')}
              aria-pressed={selectedCategory === 'All'}
              className={`min-h-[40px] px-3.5 py-2 font-mono text-[11px] tracking-[0.14em] uppercase border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                selectedCategory === 'All'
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
                onClick={() => onSelectCategory(category)}
                aria-pressed={selectedCategory === category}
                className={`min-h-[40px] px-3.5 py-2 font-mono text-[11px] tracking-[0.14em] uppercase border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  selectedCategory === category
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
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 py-4 font-mono text-[11px] tracking-[0.14em] uppercase text-[#6E6A5E]">
        <span className="tabular-nums">
          {filteredSessions.length} weekly{' '}
          {filteredSessions.length === 1 ? 'session' : 'sessions'}
          {hiddenPlannedCount > 0
            ? ` · ${hiddenPlannedCount} planned hidden by filter`
            : ''}
        </span>
        {(selectedDay !== 'All' || selectedCategory !== 'All') && (
          <button
            type="button"
            onClick={() => {
              setSelectedDay('All');
              onSelectCategory('All');
            }}
            className="inline-flex items-center gap-1.5 min-h-[36px] text-[#E44E12] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset filters</span>
          </button>
        )}
      </div>

      {/* Timetable Rows or Empty State */}
      {filteredSessions.length === 0 ? (
        <div className="border-y border-[rgba(22,21,15,0.18)] py-14 text-center space-y-4">
          <p className="font-serif text-2xl text-[#16150F]">
            No {selectedCategory !== 'All' ? selectedCategory.toLowerCase() : ''} sessions
            scheduled for {selectedDay}.
          </p>
          <p className="text-[#6E6A5E] max-w-[44ch] mx-auto text-sm">
            The strength floor remains open during all staffed hours, or clear
            your day filter to inspect the rest of the week.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedDay('All');
              onSelectCategory('All');
            }}
            className="inline-flex items-center justify-center min-h-[40px] px-5 py-2 border border-[#16150F] font-mono text-[11px] tracking-[0.14em] uppercase hover:bg-[#16150F] hover:text-[#F3F1EA] transition-colors cursor-pointer"
          >
            Show full week
          </button>
        </div>
      ) : (
        <ul className="border-b border-[rgba(22,21,15,0.18)]">
          {filteredSessions.map((session) => {
            const isPlanned = plannedSessionIds.has(session.id);

            return (
              <li
                key={session.id}
                className={`grid grid-cols-1 md:grid-cols-[90px_130px_1fr_180px_130px] items-start md:items-center gap-3 md:gap-5 py-5 border-t border-[rgba(22,21,15,0.18)] transition-colors px-2 ${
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
                  <span className="text-[#6E6A5E] ml-2">({session.duration})</span>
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
                  onClick={() => handleBookSession(session.title, session.category)}
                  className="justify-self-start md:justify-self-end inline-flex items-center gap-1.5 min-h-[40px] font-mono text-[11px] tracking-[0.14em] uppercase text-[#16150F] border-b border-[rgba(22,21,15,0.35)] hover:text-[#E44E12] hover:border-[#E44E12] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Try free</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
