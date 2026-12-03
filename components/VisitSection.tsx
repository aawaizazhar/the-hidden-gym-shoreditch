'use client';

import { useRef, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Loader2,
  RotateCcw,
} from 'lucide-react';
import ConfirmDialog from '@/components/ConfirmDialog';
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

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function VisitSection({
  selectedGoal,
  onGoalChange,
  selectedInterest,
  onInterestChange,
}: VisitSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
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
  const goalSelectRef = useRef<HTMLSelectElement>(null);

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

  const handleBlur = (field: 'name' | 'email' | 'goal', value: string) => {
    const message = validateField(field, value);
    setFieldErrors((prev) => ({ ...prev, [field]: message }));
  };

  const submitReservation = async () => {
    if (isSubmittingRef.current || status === 'success') return;

    setFormError(null);
    const nextFieldErrors: Record<string, string> = {};

    const nameErr = validateField('name', name);
    const emailErr = validateField('email', email);
    const goalErr = validateField('goal', selectedGoal);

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
      } else if (goalErr) {
        goalSelectRef.current?.focus();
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
          goal: selectedGoal,
          interest: selectedInterest,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.ok) {
        setStatus('error');
        setFieldErrors(data.fieldErrors || {});
        setFormError(
          data.error ||
            'Could not reserve your day pass right now. Please try again.'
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
    setStatus('idle');
    setConfirmResetOpen(false);
    requestAnimationFrame(() => {
      nameInputRef.current?.focus();
    });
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
        <span
          className="flex-1 h-px bg-[rgba(22,21,15,0.18)]"
          aria-hidden="true"
        />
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
        </div>

        {/* Free Day Pass Form */}
        <div
          className="self-start border-t border-[#16150F] pt-7"
          aria-busy={status === 'submitting'}
        >
          {status === 'success' && confirmedPass ? (
            <div className="space-y-6" role="status" aria-live="polite">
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
                <div className="flex items-center justify-between gap-4">
                  <dt className="uppercase text-[#6E6A5E]">Pass code</dt>
                  <dd className="flex items-center gap-2.5 text-[#16150F] font-medium tabular-nums">
                    <span>{confirmedPass.passCode}</span>
                    <button
                      type="button"
                      onClick={handleCopyPassCode}
                      aria-label="Copy pass code"
                      className="inline-flex items-center gap-1 px-2.5 py-1 border border-[rgba(22,21,15,0.2)] text-[10px] uppercase tracking-[0.12em] text-[#16150F] hover:border-[#16150F] hover:bg-[#16150F] hover:text-[#F3F1EA] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E44E12]"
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
                onClick={() => setConfirmResetOpen(true)}
                className="font-mono text-[11px] tracking-[0.14em] uppercase border-b border-[#16150F] pb-1 text-[#16150F] hover:text-[#E44E12] hover:border-[#E44E12] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E44E12]"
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
                  className="mb-5 p-3.5 border border-[#E44E12] bg-[#E44E12]/5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-sm text-[#16150F]"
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
                    className="w-full bg-transparent border-0 border-b border-[rgba(22,21,15,0.28)] rounded-none py-2.5 text-[17px] text-[#16150F] placeholder:text-[#6E6A5E]/50 focus:outline-none focus:border-[#16150F] disabled:opacity-60"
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
                      fieldErrors.email ? 'pass-email-error' : undefined
                    }
                    className="w-full bg-transparent border-0 border-b border-[rgba(22,21,15,0.28)] rounded-none py-2.5 text-[17px] text-[#16150F] placeholder:text-[#6E6A5E]/50 focus:outline-none focus:border-[#16150F] disabled:opacity-60"
                  />
                  {fieldErrors.email && (
                    <p
                      id="pass-email-error"
                      className="mt-1.5 font-mono text-[11px] text-[#E44E12]"
                    >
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
                    ref={goalSelectRef}
                    id="pass-goal"
                    name="goal"
                    disabled={status === 'submitting'}
                    value={selectedGoal}
                    onChange={(e) => {
                      const next = e.target.value;
                      onGoalChange(next);
                      if (fieldErrors.goal) {
                        setFieldErrors((prev) => ({
                          ...prev,
                          goal: validateField('goal', next),
                        }));
                      }
                    }}
                    onBlur={() => handleBlur('goal', selectedGoal)}
                    aria-invalid={Boolean(fieldErrors.goal)}
                    aria-describedby={
                      fieldErrors.goal ? 'pass-goal-error' : undefined
                    }
                    className="w-full bg-transparent border-0 border-b border-[rgba(22,21,15,0.28)] rounded-none py-2.5 text-[16px] text-[#16150F] focus:outline-none focus:border-[#16150F] disabled:opacity-60 cursor-pointer"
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
                    <p
                      id="pass-goal-error"
                      className="mt-1.5 font-mono text-[11px] text-[#E44E12]"
                    >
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
                    disabled={status === 'submitting'}
                    value={selectedInterest}
                    onChange={(e) => onInterestChange(e.target.value)}
                    className="w-full bg-transparent border-0 border-b border-[rgba(22,21,15,0.28)] rounded-none py-2.5 text-[16px] text-[#16150F] focus:outline-none focus:border-[#16150F] disabled:opacity-60 cursor-pointer"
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
                className="mt-9 inline-flex items-baseline gap-3 font-serif italic text-[clamp(1.3rem,2.2vw,1.7rem)] text-[#16150F] border-b border-[#16150F] pb-1.5 hover:text-[#E44E12] hover:border-[#E44E12] active:scale-[0.98] transition-all disabled:opacity-55 disabled:cursor-not-allowed cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E44E12]"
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

      <ConfirmDialog
        open={confirmResetOpen}
        title="Clear this reserved day pass?"
        description={
          confirmedPass
            ? `Your pass code ${confirmedPass.passCode} will be cleared from this screen so you can register a new guest. Copy it first if you still need it.`
            : 'This will reset the reservation form for another guest.'
        }
        confirmLabel="Register new guest"
        cancelLabel="Keep pass"
        onConfirm={handleConfirmReset}
        onCancel={() => setConfirmResetOpen(false)}
      />
    </section>
  );
}
