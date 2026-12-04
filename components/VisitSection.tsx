'use client';

import { useRef, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  Loader2,
  RotateCcw,
} from 'lucide-react';
import ConfirmDialog from '@/components/ConfirmDialog';
import RevealOnScroll from '@/components/RevealOnScroll';
import {
  INTEREST_OPTIONS,
  TRAINING_GOALS,
  VISIT_INFO,
} from '@/data/gymData';

interface VisitSectionProps {
  headingLevel?: 'h1' | 'h2';
  initialGoal?: string;
  initialInterest?: string;
  selectedGoal?: string;
  onGoalChange?: (goal: string) => void;
  selectedInterest?: string;
  onInterestChange?: (interest: string) => void;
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

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function VisitSection({
  headingLevel = 'h2',
  initialGoal,
  initialInterest,
  selectedGoal,
  onGoalChange,
  selectedInterest,
  onInterestChange,
}: VisitSectionProps) {
  const [internalGoal, setInternalGoal] = useState<string>(
    initialGoal && TRAINING_GOALS.includes(initialGoal)
      ? initialGoal
      : TRAINING_GOALS[0]
  );
  const [internalInterest, setInternalInterest] = useState<string>(
    initialInterest && INTEREST_OPTIONS.includes(initialInterest)
      ? initialInterest
      : INTEREST_OPTIONS[0]
  );

  const activeGoal = selectedGoal ?? internalGoal;
  const activeInterest = selectedInterest ?? internalInterest;

  const setGoalValue = (next: string) => {
    if (onGoalChange) {
      onGoalChange(next);
    } else {
      setInternalGoal(next);
    }
  };

  const setInterestValue = (next: string) => {
    if (onInterestChange) {
      onInterestChange(next);
    } else {
      setInternalInterest(next);
    }
  };

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [interestPickerOpen, setInterestPickerOpen] = useState(false);
  const [status, setStatus] = useState<
    'idle' | 'submitting' | 'success' | 'error'
  >('idle');
  const [formError, setFormError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [confirmedPass, setConfirmedPass] = useState<ConfirmedPass | null>(
    null
  );
  const [copiedPassCode, setCopiedPassCode] = useState(false);
  const [confirmResetOpen, setConfirmResetOpen] = useState(false);

  const isSubmittingRef = useRef(false);
  const nameInputRef = useRef<HTMLInputElement>(null);
  const emailInputRef = useRef<HTMLInputElement>(null);

  const isFreePassSelected = activeInterest === INTEREST_OPTIONS[0];
  const isEnquiryOnlyGoal =
    activeGoal === 'Physiotherapy or osteopathy' ||
    activeGoal === 'Personal training (1 : 1)';
  const confirmedIsEnquiry =
    confirmedPass?.goal === 'Physiotherapy or osteopathy' ||
    confirmedPass?.goal === 'Personal training (1 : 1)';
  const confirmedIsFreePass =
    !confirmedIsEnquiry && confirmedPass?.interest === INTEREST_OPTIONS[0];

  const validateField = (
    field: 'name' | 'email' | 'goal',
    value: string
  ): string => {
    const trimmed = value.trim();
    if (field === 'name') {
      if (trimmed.length < 2) {
        return 'Please enter your first name (at least 2 characters).';
      }
      if (trimmed.length > 80) {
        return 'First name must be 80 characters or fewer.';
      }
      return '';
    }
    if (field === 'email') {
      if (!trimmed || !EMAIL_PATTERN.test(trimmed)) {
        return 'Please enter a valid email address (for example, alex@example.com).';
      }
      return '';
    }
    if (!trimmed || !TRAINING_GOALS.includes(trimmed)) {
      return 'Please select what you are coming in for.';
    }
    return '';
  };

  const handleBlur = (field: 'name' | 'email', value: string) => {
    const message = validateField(field, value);
    setFieldErrors((prev) => ({ ...prev, [field]: message }));
  };

  const submitReservation = async () => {
    if (isSubmittingRef.current || status === 'success') return;

    setFormError(null);
    const nextFieldErrors: Record<string, string> = {};

    const nameErr = validateField('name', name);
    const emailErr = validateField('email', email);
    const goalErr = validateField('goal', activeGoal);

    if (nameErr) nextFieldErrors.name = nameErr;
    if (emailErr) nextFieldErrors.email = emailErr;
    if (goalErr) nextFieldErrors.goal = goalErr;

    setFieldErrors(nextFieldErrors);

    if (Object.keys(nextFieldErrors).length > 0) {
      setStatus('error');
      setFormError('Please check the highlighted fields below.');
      if (nameErr) {
        nameInputRef.current?.focus();
      } else if (emailErr) {
        emailInputRef.current?.focus();
      }
      return;
    }

    isSubmittingRef.current = true;
    setStatus('submitting');

    try {
      const response = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          goal: activeGoal,
          interest: activeInterest,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.ok) {
        setStatus('error');
        setFieldErrors(data.fieldErrors || {});
        setFormError(
          data.error ||
            'Could not reserve your visit right now. Please try again.'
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
      setCopiedPassCode(false);
      setInterestPickerOpen(false);
      setStatus('success');
    } catch {
      setStatus('error');
      setFormError(
        `Network error while reserving your pass. Please check your connection or call ${VISIT_INFO.phoneDisplay}.`
      );
    } finally {
      isSubmittingRef.current = false;
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    await submitReservation();
  };

  const handleCopyPassCode = async () => {
    if (!confirmedPass?.passCode) return;
    try {
      await navigator.clipboard.writeText(confirmedPass.passCode);
      setCopiedPassCode(true);
      setTimeout(() => setCopiedPassCode(false), 2500);
    } catch {
      setCopiedPassCode(false);
    }
  };

  const handleConfirmReset = () => {
    setConfirmedPass(null);
    setName('');
    setEmail('');
    setFieldErrors({});
    setFormError(null);
    setCopiedPassCode(false);
    setInterestPickerOpen(false);
    setStatus('idle');
    setConfirmResetOpen(false);
    requestAnimationFrame(() => {
      nameInputRef.current?.focus();
    });
  };

  const HeadingTag = headingLevel;

  return (
    <section
      id="visit"
      className="max-w-[1400px] mx-auto px-[clamp(20px,4vw,48px)] py-[clamp(72px,10vw,136px)] border-t border-[rgba(22,21,15,0.18)]"
    >
      <RevealOnScroll className="flex items-center gap-4 mb-[clamp(36px,5vw,72px)]">
        <span className="font-mono text-[11px] tracking-[0.14em] text-[#E44E12]">
          {VISIT_INFO.kickerNo}
        </span>
        <span className="font-mono text-[11px] tracking-[0.14em] uppercase text-[#16150F]">
          {VISIT_INFO.kickerTitle}
        </span>
        <span
          className="flex-1 h-px bg-[rgba(22,21,15,0.18)]"
          aria-hidden="true"
        />
      </RevealOnScroll>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-[clamp(40px,6vw,96px)]">
        <RevealOnScroll>
          <HeadingTag className="font-serif font-normal text-[clamp(2.1rem,4.6vw,3.9rem)] leading-[1.05] tracking-[-0.015em] text-[#16150F] [text-wrap:balance]">
            Come and
            <br />
            <em className="italic">find</em> us.
          </HeadingTag>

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
              className="font-serif text-[clamp(1.2rem,2vw,1.6rem)] italic w-fit max-w-full border-b border-[rgba(22,21,15,0.22)] hover:text-[#E44E12] hover:border-[#E44E12] transition-colors tabular-nums focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E44E12]"
            >
              {VISIT_INFO.phoneDisplay}
            </a>
            <a
              href={VISIT_INFO.emailHref}
              className="font-serif text-[clamp(1.1rem,2vw,1.6rem)] italic w-fit max-w-full break-words border-b border-[rgba(22,21,15,0.22)] hover:text-[#E44E12] hover:border-[#E44E12] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E44E12]"
            >
              {VISIT_INFO.emailDisplay}
            </a>
          </div>
        </RevealOnScroll>

        {/* Free Day Pass Form */}
        <RevealOnScroll
          delayMs={75}
          className="self-start border-t border-[#16150F] pt-7"
        >
          <div aria-busy={status === 'submitting'}>
            {status === 'success' && confirmedPass ? (
              <div
                className="space-y-6 animate-editorial-in"
                role="status"
                aria-live="polite"
              >
                <div className="flex items-center gap-2.5 font-mono text-[11px] tracking-[0.14em] uppercase text-[#E44E12]">
                  <CheckCircle2 className="w-4 h-4" strokeWidth={1.8} />
                  <span>
                    {confirmedIsEnquiry
                      ? 'Visit enquiry ready'
                      : confirmedIsFreePass
                        ? 'Free pass reserved'
                        : 'Visit reserved'}
                  </span>
                </div>

                <p className="font-serif italic text-[clamp(1.6rem,2.6vw,2.1rem)] leading-[1.3] text-[#16150F]">
                  See you at Copperfield Mews<span className="text-[#E44E12]">.</span>
                  <br />
                  Your reception code is ready below.
                </p>

                <dl className="border-y border-[rgba(22,21,15,0.18)] py-4 space-y-2.5 font-mono text-[11.5px] tracking-[0.08em]">
                  <div className="flex items-center justify-between gap-4">
                    <dt className="uppercase text-[#6E6A5E]">
                      {confirmedIsEnquiry ? 'Visit reference' : 'Pass code'}
                    </dt>
                    <dd className="flex items-center gap-2.5 text-[#16150F] font-medium tabular-nums">
                      <span>{confirmedPass.passCode}</span>
                      <button
                        type="button"
                        onClick={handleCopyPassCode}
                        aria-label="Copy pass code"
                        className="inline-flex items-center gap-1 min-h-[34px] px-2.5 py-1 border border-[rgba(22,21,15,0.2)] text-[10px] uppercase tracking-[0.12em] text-[#16150F] hover:border-[#16150F] hover:bg-[#16150F] hover:text-[#F3F1EA] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E44E12]"
                      >
                        {copiedPassCode ? (
                          <>
                            <Check className="w-3 h-3 text-[#E44E12]" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3 h-3" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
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
                    <dt className="uppercase text-[#6E6A5E]">
                      {confirmedIsEnquiry ? 'Enquiry path' : 'Selected pass'}
                    </dt>
                    <dd className="text-[#16150F] text-right">
                      {confirmedIsEnquiry
                        ? 'Individual session enquiry (no card charged)'
                        : confirmedPass.interest}
                    </dd>
                  </div>
                </dl>

                <div className="border border-[rgba(22,21,15,0.16)] bg-[#EBE7DC]/55 p-4 space-y-2">
                  <p className="font-mono text-[10.5px] tracking-[0.14em] uppercase text-[#6E6A5E]">
                    At Copperfield Mews reception
                  </p>
                  <p className="text-sm text-[#16150F] leading-relaxed">
                    {confirmedPass.message} Walk in anytime during staffed hours
                    (Mon–Fri 06:30–21:00, Sat 09:00–17:00, Sun 09:30–15:30).
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setConfirmResetOpen(true)}
                  className="font-mono text-[11px] tracking-[0.14em] uppercase border-b border-[#16150F] pb-1 text-[#16150F] hover:text-[#E44E12] hover:border-[#E44E12] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E44E12]"
                >
                  Register another guest →
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <h3 className="font-serif font-normal text-[clamp(1.6rem,2.6vw,2.2rem)] text-[#16150F]">
                  {isEnquiryOnlyGoal
                    ? 'Enquire or book a visit.'
                    : isFreePassSelected
                      ? 'Claim a free day pass.'
                      : 'Reserve your visit & pass.'}
                </h3>
                <p className="mt-2 text-sm text-[#6E6A5E] leading-relaxed">
                  {isEnquiryOnlyGoal
                    ? 'Takes twenty seconds. We issue an instant 14-day reception enquiry code with no online payment; clinic and 1:1 coaching fees are agreed on site.'
                    : 'Takes twenty seconds. We issue an instant reception code valid for 14 days with zero obligation.'}
                </p>

                {/* Pre-selected Pass / Plan Context Bar */}
                <div className="mt-5 mb-6 border border-[rgba(22,21,15,0.18)] bg-[#EBE7DC]/60 px-4 py-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="min-w-0 font-mono text-[11px] tracking-[0.08em] uppercase">
                      <span className="text-[#6E6A5E] mr-2">Selected:</span>
                      <span className="text-[#16150F] font-medium">
                        {isEnquiryOnlyGoal
                          ? `${activeGoal} · Individual enquiry`
                          : activeInterest}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setInterestPickerOpen((prev) => !prev)}
                      aria-expanded={interestPickerOpen}
                      aria-controls="pass-interest-drawer"
                      className="min-h-[32px] font-mono text-[10.5px] tracking-[0.12em] uppercase text-[#E44E12] hover:underline whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E44E12]"
                    >
                      {interestPickerOpen ? 'Done' : 'Change option'}
                    </button>
                  </div>

                  {interestPickerOpen && (
                    <div
                      id="pass-interest-drawer"
                      className="mt-3 pt-3 border-t border-[rgba(22,21,15,0.14)]"
                    >
                      <label
                        htmlFor="pass-interest"
                        className="block font-mono text-[10px] tracking-[0.14em] uppercase text-[#6E6A5E] mb-1.5"
                      >
                        Membership or pass interest
                      </label>
                      <select
                        id="pass-interest"
                        name="interest"
                        disabled={status === 'submitting'}
                        value={activeInterest}
                        onChange={(e) => {
                          setInterestValue(e.target.value);
                          setInterestPickerOpen(false);
                        }}
                        className="w-full min-h-[42px] bg-[#F3F1EA] border border-[rgba(22,21,15,0.22)] px-3 py-2 text-[15px] text-[#16150F] focus:outline-none focus:border-[#16150F] disabled:opacity-60 cursor-pointer"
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
                  )}
                </div>

                {formError && (
                  <div
                    role="alert"
                    className="mb-5 p-3.5 border border-[#E44E12] bg-[#E44E12]/5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-sm text-[#16150F] animate-editorial-in"
                  >
                    <div className="flex items-start gap-2.5">
                      <AlertCircle
                        className="w-4 h-4 text-[#E44E12] shrink-0 mt-0.5"
                        strokeWidth={1.8}
                      />
                      <span>{formError}</span>
                    </div>
                    {Object.keys(fieldErrors).length === 0 && (
                      <button
                        type="button"
                        onClick={submitReservation}
                        className="inline-flex items-center gap-1.5 min-h-[34px] px-3 py-1 border border-[#16150F] font-mono text-[10.5px] tracking-[0.12em] uppercase hover:bg-[#16150F] hover:text-[#F3F1EA] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <RotateCcw className="w-3 h-3" />
                        <span>Retry</span>
                      </button>
                    )}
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
                      ref={nameInputRef}
                      id="pass-name"
                      name="name"
                      type="text"
                      autoComplete="given-name"
                      required
                      disabled={status === 'submitting'}
                      value={name}
                      onChange={(e) => {
                        const next = e.target.value;
                        setName(next);
                        if (fieldErrors.name) {
                          setFieldErrors((prev) => ({
                            ...prev,
                            name: validateField('name', next),
                          }));
                        }
                      }}
                      onBlur={() => handleBlur('name', name)}
                      placeholder="Alex"
                      aria-invalid={Boolean(fieldErrors.name)}
                      aria-describedby={
                        fieldErrors.name ? 'pass-name-error' : undefined
                      }
                      className="w-full min-h-[46px] bg-transparent border-0 border-b border-[rgba(22,21,15,0.28)] rounded-none py-2.5 text-[17px] text-[#16150F] placeholder:text-[#6E6A5E]/50 focus:outline-none focus:border-[#16150F] disabled:opacity-60"
                    />
                    {fieldErrors.name && (
                      <p
                        id="pass-name-error"
                        className="mt-1.5 font-mono text-[11px] text-[#E44E12]"
                      >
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
                      ref={emailInputRef}
                      id="pass-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      disabled={status === 'submitting'}
                      value={email}
                      onChange={(e) => {
                        const next = e.target.value;
                        setEmail(next);
                        if (fieldErrors.email) {
                          setFieldErrors((prev) => ({
                            ...prev,
                            email: validateField('email', next),
                          }));
                        }
                      }}
                      onBlur={() => handleBlur('email', email)}
                      placeholder="alex@example.com"
                      aria-invalid={Boolean(fieldErrors.email)}
                      aria-describedby={
                        fieldErrors.email
                          ? 'pass-email-error'
                          : 'pass-email-hint'
                      }
                      className="w-full min-h-[46px] bg-transparent border-0 border-b border-[rgba(22,21,15,0.28)] rounded-none py-2.5 text-[17px] text-[#16150F] placeholder:text-[#6E6A5E]/50 focus:outline-none focus:border-[#16150F] disabled:opacity-60"
                    />
                    {fieldErrors.email ? (
                      <p
                        id="pass-email-error"
                        className="mt-1.5 font-mono text-[11px] text-[#E44E12]"
                      >
                        {fieldErrors.email}
                      </p>
                    ) : (
                      <p
                        id="pass-email-hint"
                        className="mt-1.5 font-mono text-[10.5px] tracking-[0.08em] text-[#6E6A5E]"
                      >
                        Used only for your reception code. No newsletters or
                        sales calls.
                      </p>
                    )}
                  </div>

                  {/* Quick-Select Training Focus Chips */}
                  <div>
                    <span
                      id="pass-goal-label"
                      className="block font-mono text-[10.5px] tracking-[0.16em] uppercase text-[#6E6A5E] mb-2.5"
                    >
                      What brings you in?
                    </span>
                    <div
                      role="radiogroup"
                      aria-labelledby="pass-goal-label"
                      className="grid grid-cols-1 sm:grid-cols-2 gap-2"
                    >
                      {TRAINING_GOALS.map((goal) => {
                        const isSelected = activeGoal === goal;
                        return (
                          <button
                            key={goal}
                            type="button"
                            role="radio"
                            aria-checked={isSelected}
                            disabled={status === 'submitting'}
                            onClick={() => {
                              setGoalValue(goal);
                              if (fieldErrors.goal) {
                                setFieldErrors((prev) => ({
                                  ...prev,
                                  goal: '',
                                }));
                              }
                            }}
                            className={`min-h-[44px] px-3 py-2.5 border text-left text-[13px] leading-snug flex items-center justify-between gap-2 active:scale-[0.99] transition-[color,background-color,border-color,transform] duration-180 ease-[cubic-bezier(0.16,1,0.3,1)] cursor-pointer disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E44E12] ${
                              isSelected
                                ? 'bg-[#16150F] text-[#F3F1EA] border-[#16150F]'
                                : 'bg-transparent text-[#16150F] border-[rgba(22,21,15,0.22)] hover:border-[#16150F]'
                            }`}
                          >
                            <span>{goal}</span>
                            {isSelected && (
                              <Check
                                className="w-3.5 h-3.5 text-[#E44E12] shrink-0"
                                strokeWidth={2.2}
                              />
                            )}
                          </button>
                        );
                      })}
                    </div>
                    {fieldErrors.goal && (
                      <p
                        id="pass-goal-error"
                        className="mt-1.5 font-mono text-[11px] text-[#E44E12]"
                      >
                        {fieldErrors.goal}
                      </p>
                    )}
                  </div>
                </div>

                <div className="mt-8 space-y-2.5">
                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="group w-full sm:w-auto inline-flex items-center justify-center gap-2.5 min-h-[48px] px-7 py-3.5 bg-[#16150F] text-[#F3F1EA] font-mono text-[11.5px] tracking-[0.14em] uppercase hover:bg-[#E44E12] active:scale-[0.985] transition-[color,background-color,transform] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] disabled:opacity-55 disabled:cursor-not-allowed cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E44E12]"
                  >
                    {status === 'submitting' ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>
                          {isEnquiryOnlyGoal
                            ? 'Sending visit enquiry…'
                            : 'Reserving your pass…'}
                        </span>
                      </>
                    ) : (
                      <>
                        <span>
                          {isEnquiryOnlyGoal
                            ? 'Enquire or book visit'
                            : isFreePassSelected
                              ? 'Send my free day pass'
                              : 'Reserve my visit & pass'}
                        </span>
                        <ArrowRight className="w-4 h-4 transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1 motion-reduce:transition-none" />
                      </>
                    )}
                  </button>
                  <p className="font-mono text-[10.5px] tracking-[0.1em] uppercase text-[#6E6A5E]">
                    No card required <span aria-hidden="true">·</span> Valid 14
                    days <span aria-hidden="true">·</span> Zero obligation
                  </p>
                </div>
              </form>
            )}
          </div>
        </RevealOnScroll>
      </div>

      <ConfirmDialog
        open={confirmResetOpen}
        title={
          confirmedIsFreePass
            ? 'Clear this reserved day pass?'
            : 'Clear this visit reservation?'
        }
        description={
          confirmedPass
            ? `Your reception code ${confirmedPass.passCode} will be cleared from this screen so you can register a new guest. Copy it first if you still need it.`
            : 'This will reset the reservation form for another guest.'
        }
        confirmLabel="Register new guest"
        cancelLabel={confirmedIsFreePass ? 'Keep pass' : 'Keep reservation'}
        onConfirm={handleConfirmReset}
        onCancel={() => setConfirmResetOpen(false)}
      />
    </section>
  );
}
