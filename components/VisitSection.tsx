'use client';

import { useState, type FormEvent } from 'react';
import { AlertCircle, CheckCircle2, Loader2 } from 'lucide-react';
import {
  INTEREST_OPTIONS,
  TRAINING_GOALS,
  VISIT_INFO,
} from '@/data/gymData';

interface VisitSectionProps {
  selectedGoal: string;
  onGoalChange: (goal: string) => void;
  selectedInterest: string;
  onInterestChange: (interest: string) => void;
}

interface ConfirmedPass {
  passCode: string;
  validUntil: string;
  message: string;
  name: string;
  email: string;
  goal: string;
  interest: string;
}

export default function VisitSection({
  selectedGoal,
  onGoalChange,
  selectedInterest,
  onInterestChange,
}: VisitSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [formError, setFormError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [confirmedPass, setConfirmedPass] = useState<ConfirmedPass | null>(null);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormError(null);
    setFieldErrors({});

    const nextFieldErrors: Record<string, string> = {};
    if (name.trim().length < 2) {
      nextFieldErrors.name = 'Please enter your first name (at least 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextFieldErrors.email = 'Please enter a valid email address.';
    }
    if (!selectedGoal.trim()) {
      nextFieldErrors.goal = 'Please select what you are coming in for.';
    }

    if (Object.keys(nextFieldErrors).length > 0) {
      setFieldErrors(nextFieldErrors);
      setStatus('error');
      setFormError('Please check the highlighted fields below.');
      return;
    }

    setStatus('submitting');

    try {
      const response = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          goal: selectedGoal,
          interest: selectedInterest,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.ok) {
        setStatus('error');
        setFieldErrors(data.fieldErrors || {});
        setFormError(
          data.error || 'Could not reserve your day pass right now. Please try again.'
        );
        return;
      }

      setConfirmedPass({
        passCode: data.passCode,
        validUntil: data.validUntil,
        message: data.message,
        name: data.lead.name,
        email: data.lead.email,
        goal: data.lead.goal,
        interest: data.lead.interest,
      });
      setStatus('success');
    } catch {
      setStatus('error');
      setFormError(
        `Network error while reserving your pass. Please check your connection or call ${VISIT_INFO.phoneDisplay}.`
      );
    }
  };

  const handleReset = () => {
    setConfirmedPass(null);
    setName('');
    setEmail('');
    setFieldErrors({});
    setFormError(null);
    setStatus('idle');
  };

  return (
    <section
      id="visit"
      className="max-w-[1400px] mx-auto px-[clamp(20px,4vw,48px)] py-[clamp(72px,10vw,136px)] border-t border-[rgba(22,21,15,0.18)]"
    >
      <div className="flex items-center gap-4 mb-[clamp(36px,5vw,72px)]">
        <span className="font-mono text-[11px] tracking-[0.14em] text-[#E44E12]">
          {VISIT_INFO.kickerNo}
        </span>
        <span className="font-mono text-[11px] tracking-[0.14em] uppercase text-[#16150F]">
          {VISIT_INFO.kickerTitle}
        </span>
        <span className="flex-1 h-px bg-[rgba(22,21,15,0.18)]" aria-hidden="true" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-[clamp(40px,6vw,96px)]">
        <div>
          <h2 className="font-serif font-normal text-[clamp(2.1rem,4.6vw,3.9rem)] leading-[1.05] tracking-[-0.015em] text-[#16150F] [text-wrap:balance]">
            Come and
            <br />
            <em className="italic">find</em> us.
          </h2>

          <p className="font-mono text-[12px] tracking-[0.1em] leading-[2.1] uppercase my-7 text-[#6E6A5E]">
            <strong className="text-[#16150F] font-medium">
              {VISIT_INFO.addressLines[0]}
            </strong>
            <br />
            {VISIT_INFO.addressLines[1]}
            <br />
            {VISIT_INFO.addressLines[2]}
            <br />
            {VISIT_INFO.addressLines[3]}
          </p>

          <div className="border-b border-[rgba(22,21,15,0.18)]">
            {VISIT_INFO.hours.map((row) => (
              <div
                key={row.days}
                className="flex justify-between gap-4 py-3 px-0.5 border-t border-[rgba(22,21,15,0.18)] font-mono text-[12px] tracking-[0.1em] uppercase tabular-nums"
              >
                <span className="text-[#16150F]">{row.days}</span>
                <span className="text-[#16150F]">{row.hours}</span>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-col gap-2 min-w-0">
            <a
              href={VISIT_INFO.phoneHref}
              className="font-serif text-[clamp(1.2rem,2vw,1.6rem)] italic w-fit max-w-full border-b border-[rgba(22,21,15,0.22)] hover:text-[#E44E12] hover:border-[#E44E12] transition-colors tabular-nums"
            >
              {VISIT_INFO.phoneDisplay}
            </a>
            <a
              href={VISIT_INFO.emailHref}
              className="font-serif text-[clamp(1.1rem,2vw,1.6rem)] italic w-fit max-w-full break-words border-b border-[rgba(22,21,15,0.22)] hover:text-[#E44E12] hover:border-[#E44E12] transition-colors"
            >
              {VISIT_INFO.emailDisplay}
            </a>
          </div>
        </div>

        {/* Free Day Pass Form */}
        <div className="self-start border-t border-[#16150F] pt-7">
          {status === 'success' && confirmedPass ? (
            <div
              className="space-y-6"
              role="status"
              aria-live="polite"
            >
              <div className="flex items-center gap-2.5 font-mono text-[11px] tracking-[0.14em] uppercase text-[#E44E12]">
                <CheckCircle2 className="w-4 h-4" strokeWidth={1.8} />
                <span>Pass reserved</span>
              </div>

              <p className="font-serif italic text-[clamp(1.6rem,2.6vw,2.1rem)] leading-[1.3] text-[#16150F]">
                See you on the floor<span className="text-[#E44E12]">.</span>
                <br />
                Check your inbox. Your day pass is on its way.
              </p>

              <dl className="border-y border-[rgba(22,21,15,0.18)] py-4 space-y-2.5 font-mono text-[11.5px] tracking-[0.08em]">
                <div className="flex justify-between gap-4">
                  <dt className="uppercase text-[#6E6A5E]">Pass code</dt>
                  <dd className="text-[#16150F] font-medium tabular-nums">
                    {confirmedPass.passCode}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="uppercase text-[#6E6A5E]">Valid until</dt>
                  <dd className="text-[#16150F] tabular-nums">
                    {confirmedPass.validUntil}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="uppercase text-[#6E6A5E]">Focus</dt>
                  <dd className="text-[#16150F] text-right">
                    {confirmedPass.goal}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="uppercase text-[#6E6A5E]">Interest</dt>
                  <dd className="text-[#16150F] text-right">
                    {confirmedPass.interest}
                  </dd>
                </div>
              </dl>

              <p className="text-sm text-[#6E6A5E]">
                {confirmedPass.message}
              </p>

              <button
                type="button"
                onClick={handleReset}
                className="font-mono text-[11px] tracking-[0.14em] uppercase border-b border-[#16150F] pb-1 text-[#16150F] hover:text-[#E44E12] hover:border-[#E44E12] transition-colors cursor-pointer"
              >
                Register another guest →
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate>
              <h3 className="font-serif font-normal text-[clamp(1.6rem,2.6vw,2.2rem)] text-[#16150F] mb-6">
                Claim a free day pass.
              </h3>

              {formError && (
                <div
                  role="alert"
                  className="mb-5 p-3.5 border border-[#E44E12] bg-[#E44E12]/5 flex items-start gap-2.5 text-sm text-[#16150F]"
                >
                  <AlertCircle
                    className="w-4 h-4 text-[#E44E12] shrink-0 mt-0.5"
                    strokeWidth={1.8}
                  />
                  <span>{formError}</span>
                </div>
              )}

              <div className="space-y-6">
                <div>
                  <label
                    htmlFor="pass-name"
                    className="block font-mono text-[10.5px] tracking-[0.16em] uppercase text-[#6E6A5E]"
                  >
                    First name
                  </label>
                  <input
                    id="pass-name"
                    name="name"
                    type="text"
                    autoComplete="given-name"
                    required
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (fieldErrors.name) {
                        setFieldErrors((prev) => ({ ...prev, name: '' }));
                      }
                    }}
                    placeholder="Alex"
                    aria-invalid={Boolean(fieldErrors.name)}
                    className="w-full bg-transparent border-0 border-b border-[rgba(22,21,15,0.28)] rounded-none py-2.5 text-[17px] text-[#16150F] placeholder:text-[#6E6A5E]/50 focus:outline-none focus:border-[#16150F]"
                  />
                  {fieldErrors.name && (
                    <p className="mt-1.5 font-mono text-[11px] text-[#E44E12]">
                      {fieldErrors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="pass-email"
                    className="block font-mono text-[10.5px] tracking-[0.16em] uppercase text-[#6E6A5E]"
                  >
                    Email
                  </label>
                  <input
                    id="pass-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (fieldErrors.email) {
                        setFieldErrors((prev) => ({ ...prev, email: '' }));
                      }
                    }}
                    placeholder="alex@example.com"
                    aria-invalid={Boolean(fieldErrors.email)}
                    className="w-full bg-transparent border-0 border-b border-[rgba(22,21,15,0.28)] rounded-none py-2.5 text-[17px] text-[#16150F] placeholder:text-[#6E6A5E]/50 focus:outline-none focus:border-[#16150F]"
                  />
                  {fieldErrors.email && (
                    <p className="mt-1.5 font-mono text-[11px] text-[#E44E12]">
                      {fieldErrors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="pass-goal"
                    className="block font-mono text-[10.5px] tracking-[0.16em] uppercase text-[#6E6A5E]"
                  >
                    What brings you in?
                  </label>
                  <select
                    id="pass-goal"
                    name="goal"
                    value={selectedGoal}
                    onChange={(e) => {
                      onGoalChange(e.target.value);
                      if (fieldErrors.goal) {
                        setFieldErrors((prev) => ({ ...prev, goal: '' }));
                      }
                    }}
                    aria-invalid={Boolean(fieldErrors.goal)}
                    className="w-full bg-transparent border-0 border-b border-[rgba(22,21,15,0.28)] rounded-none py-2.5 text-[16px] text-[#16150F] focus:outline-none focus:border-[#16150F] cursor-pointer"
                  >
                    {TRAINING_GOALS.map((goal) => (
                      <option
                        key={goal}
                        value={goal}
                        className="bg-[#F3F1EA] text-[#16150F]"
                      >
                        {goal}
                      </option>
                    ))}
                  </select>
                  {fieldErrors.goal && (
                    <p className="mt-1.5 font-mono text-[11px] text-[#E44E12]">
                      {fieldErrors.goal}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="pass-interest"
                    className="block font-mono text-[10.5px] tracking-[0.16em] uppercase text-[#6E6A5E]"
                  >
                    Membership or pass interest
                  </label>
                  <select
                    id="pass-interest"
                    name="interest"
                    value={selectedInterest}
                    onChange={(e) => onInterestChange(e.target.value)}
                    className="w-full bg-transparent border-0 border-b border-[rgba(22,21,15,0.28)] rounded-none py-2.5 text-[16px] text-[#16150F] focus:outline-none focus:border-[#16150F] cursor-pointer"
                  >
                    {INTEREST_OPTIONS.map((option) => (
                      <option
                        key={option}
                        value={option}
                        className="bg-[#F3F1EA] text-[#16150F]"
                      >
                        {option}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <button
                type="submit"
                disabled={status === 'submitting'}
                className="mt-9 inline-flex items-baseline gap-3 font-serif italic text-[clamp(1.3rem,2.2vw,1.7rem)] text-[#16150F] border-b border-[#16150F] pb-1.5 hover:text-[#E44E12] hover:border-[#E44E12] transition-colors disabled:opacity-55 cursor-pointer"
              >
                {status === 'submitting' ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin self-center" />
                    <span>Reserving your pass…</span>
                  </>
                ) : (
                  <>
                    <span>Claim the pass</span>
                    <span aria-hidden="true">→</span>
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
