'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Check } from 'lucide-react';
import RevealOnScroll from '@/components/RevealOnScroll';
import { MEMBERSHIP_PLANS, PASS_OPTIONS } from '@/data/gymData';
import { scrollToSection } from '@/lib/scroll';

interface MembershipsSectionProps {
  headingLevel?: 'h1' | 'h2';
  onSelectMembership?: (interestValue: string) => void;
}

export default function MembershipsSection({
  headingLevel = 'h2',
  onSelectMembership,
}: MembershipsSectionProps) {
  const router = useRouter();
  const [selectedPlanId, setSelectedPlanId] = useState<string | null>(null);
  const [selectedPassId, setSelectedPassId] = useState<string | null>(null);

  const handleChoosePlan = (planId: string, interestValue: string) => {
    setSelectedPlanId(planId);
    setSelectedPassId(null);
    if (onSelectMembership) {
      onSelectMembership(interestValue);
      scrollToSection('visit', 'pass-name');
      return;
    }
    router.push(`/contact?interest=${encodeURIComponent(interestValue)}`);
  };

  const handleChoosePass = (passId: string, interestValue: string) => {
    setSelectedPassId(passId);
    setSelectedPlanId(null);
    if (onSelectMembership) {
      onSelectMembership(interestValue);
      scrollToSection('visit', 'pass-name');
      return;
    }
    router.push(`/contact?interest=${encodeURIComponent(interestValue)}`);
  };

  const HeadingTag = headingLevel;

  return (
    <section
      id="memberships"
      className="max-w-[1400px] mx-auto px-[clamp(20px,4vw,48px)] py-[clamp(72px,10vw,136px)]"
    >
      <RevealOnScroll className="flex items-center gap-4 mb-[clamp(36px,5vw,72px)]">
        <span className="font-mono text-[11px] tracking-[0.14em] text-[#E44E12]">
          04
        </span>
        <span className="font-mono text-[11px] tracking-[0.14em] uppercase text-[#16150F]">
          Memberships · The Ledger
        </span>
        <span
          className="flex-1 h-px bg-[rgba(22,21,15,0.18)]"
          aria-hidden="true"
        />
      </RevealOnScroll>

      <RevealOnScroll className="grid grid-cols-1 lg:grid-cols-[1fr_minmax(0,38ch)] gap-[clamp(24px,4vw,64px)] items-end mb-[clamp(40px,5vw,72px)]">
        <HeadingTag className="font-serif font-normal text-[clamp(2.1rem,4.6vw,3.9rem)] leading-[1.05] tracking-[-0.015em] text-[#16150F] [text-wrap:balance]">
          Pay monthly.
          <br />
          Stay <em className="italic">freely</em>.
        </HeadingTag>
        <p className="text-[#6E6A5E]">
          <strong className="text-[#16150F] font-semibold">
            No joining fees. No minimum contract. No admin fees.
          </strong>{' '}
          Rolling month to month, cancel anytime. The only lock-in is the good
          kind.
        </p>
      </RevealOnScroll>

      <div className="grid grid-cols-1 lg:grid-cols-3 border-y border-[rgba(22,21,15,0.18)]">
        {MEMBERSHIP_PLANS.map((plan, index) => {
          const isSelected = selectedPlanId === plan.id;
          return (
            <article
              key={plan.id}
              className={`relative flex flex-col gap-5 py-[clamp(28px,3.4vw,44px)] px-[clamp(20px,2.6vw,36px)] transition-colors duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                index > 0
                  ? 'border-t lg:border-t-0 lg:border-l border-[rgba(22,21,15,0.18)]'
                  : ''
              } ${
                plan.featured
                  ? 'bg-[#16150F] text-[#F3F1EA]'
                  : 'bg-transparent text-[#16150F] hover:bg-[#16150F]/[0.02]'
              }`}
            >
              <RevealOnScroll
                delayMs={index * 60}
                className="flex flex-col gap-5 h-full"
              >
                <div className="flex items-baseline justify-between gap-3">
                  <span className="font-mono text-[11px] tracking-[0.16em] uppercase">
                    {plan.name}
                  </span>
                  {plan.flagLabel && (
                    <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#E44E12] whitespace-nowrap shrink-0">
                      {plan.flagLabel}
                    </span>
                  )}
                </div>

                <div className="font-serif font-normal text-[clamp(2.6rem,4.6vw,4.4rem)] leading-none tracking-[-0.02em] tabular-nums">
                  <sup className="text-[0.4em] relative -top-[0.9em] mr-0.5">
                    £
                  </sup>
                  {plan.price}
                  <span
                    className={`font-mono text-[11px] tracking-[0.14em] uppercase ml-2 ${
                      plan.featured ? 'text-[#F3F1EA]/65' : 'text-[#6E6A5E]'
                    }`}
                  >
                    {plan.unit}
                  </span>
                </div>

                <ul
                  className={`font-mono text-[12px] tracking-[0.06em] leading-[2.2] ${
                    plan.featured ? 'text-[#F3F1EA]/70' : 'text-[#6E6A5E]'
                  }`}
                >
                  {plan.features.map((feat) => (
                    <li key={feat.label} className="flex items-baseline gap-2.5">
                      <span
                        aria-hidden="true"
                        className={
                          feat.included
                            ? 'text-[#E44E12]'
                            : plan.featured
                              ? 'text-[#F3F1EA]/40'
                              : 'text-[#6E6A5E]'
                        }
                      >
                        {feat.included ? '+' : '–'}
                      </span>
                      <span>{feat.label}</span>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={() => handleChoosePlan(plan.id, plan.interestValue)}
                  className={`group mt-auto self-start inline-flex items-center gap-1.5 font-mono text-[11px] tracking-[0.14em] uppercase border-b pb-1 active:scale-[0.98] transition-[color,border-color,transform] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E44E12] ${
                    plan.featured
                      ? 'border-[#F3F1EA] text-[#F3F1EA] hover:text-[#E44E12] hover:border-[#E44E12]'
                      : 'border-[#16150F] text-[#16150F] hover:text-[#E44E12] hover:border-[#E44E12]'
                  }`}
                >
                  {isSelected ? (
                    <span className="inline-flex items-center gap-1.5 animate-editorial-in">
                      <Check className="w-3.5 h-3.5 text-[#E44E12]" />
                      <span>Selected for pass</span>
                    </span>
                  ) : (
                    <>
                      <span>Join</span>
                      <span
                        aria-hidden="true"
                        className="inline-block transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0.5 motion-reduce:transition-none"
                      >
                        →
                      </span>
                    </>
                  )}
                </button>
              </RevealOnScroll>
            </article>
          );
        })}
      </div>

      {/* Interactive Dotted-leader Pass Lines */}
      <RevealOnScroll
        delayMs={90}
        className="mt-[clamp(36px,4vw,56px)] flex flex-col gap-1"
      >
        <p className="font-mono text-[10.5px] tracking-[0.16em] uppercase text-[#6E6A5E] mb-2">
          Or start with a single pass · select any line to reserve
        </p>
        {PASS_OPTIONS.map((pass) => {
          const isPassSelected = selectedPassId === pass.id;
          return (
            <button
              key={pass.id}
              type="button"
              onClick={() => handleChoosePass(pass.id, pass.interestValue)}
              className="group w-full flex items-baseline justify-between gap-3 font-mono text-[12px] tracking-[0.08em] min-h-[44px] py-2.5 px-2 -mx-2 text-left hover:bg-[#16150F]/[0.03] active:scale-[0.995] transition-[color,background-color,transform] duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E44E12]"
            >
              <span className="text-[#16150F] group-hover:text-[#E44E12] transition-colors duration-200 min-w-0">
                {pass.label}
              </span>
              <span
                className="hidden sm:block flex-1 border-b border-dotted border-[rgba(22,21,15,0.28)] group-hover:border-[#E44E12]/60 mx-3 -translate-y-0.5 transition-colors duration-200"
                aria-hidden="true"
              />
              <span className="inline-flex items-center gap-2 shrink-0">
                <span
                  className={`tabular-nums ${
                    pass.isFree ? 'text-[#E44E12]' : 'text-[#16150F]'
                  }`}
                >
                  {pass.priceLabel}
                </span>
                <span
                  aria-hidden="true"
                  className="text-[11px] uppercase tracking-[0.12em] text-[#6E6A5E] group-hover:text-[#E44E12] transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none"
                >
                  {isPassSelected ? '✓' : '→'}
                </span>
              </span>
            </button>
          );
        })}
      </RevealOnScroll>
    </section>
  );
}
