'use client';

import { useState } from 'react';
import { Check } from 'lucide-react';
import { MEMBERSHIP_PLANS, PASS_OPTIONS } from '@/data/gymData';
import { scrollToSection } from '@/lib/scroll';

interface MembershipsSectionProps {
  onSelectMembership: (interestValue: string) => void;
}

export default function MembershipsSection({
  onSelectMembership,
}: MembershipsSectionProps) {
  const [selectedPlanId, setSelectedPlanId] = useState<string | null>(null);

  const handleChoosePlan = (planId: string, interestValue: string) => {
    onSelectMembership(interestValue);
    setSelectedPlanId(planId);
    scrollToSection('visit');
  };

  return (
    <section
      id="memberships"
      className="max-w-[1400px] mx-auto px-[clamp(20px,4vw,48px)] py-[clamp(72px,10vw,136px)]"
    >
      <div className="flex items-center gap-4 mb-[clamp(36px,5vw,72px)]">
        <span className="font-mono text-[11px] tracking-[0.14em] text-[#E44E12]">
          04
        </span>
        <span className="font-mono text-[11px] tracking-[0.14em] uppercase text-[#16150F]">
          Memberships · The Ledger
        </span>
        <span className="flex-1 h-px bg-[rgba(22,21,15,0.18)]" aria-hidden="true" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_minmax(0,38ch)] gap-[clamp(24px,4vw,64px)] items-end mb-[clamp(40px,5vw,72px)]">
        <h2 className="font-serif font-normal text-[clamp(2.1rem,4.6vw,3.9rem)] leading-[1.05] tracking-[-0.015em] text-[#16150F] [text-wrap:balance]">
          Pay monthly.
          <br />
          Stay <em className="italic">freely</em>.
        </h2>
        <p className="text-[#6E6A5E]">
          <strong className="text-[#16150F] font-semibold">
            No joining fees. No minimum contract. No admin fees.
          </strong>{' '}
          Rolling month to month, cancel anytime. The only lock-in is the good
          kind.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 border-y border-[rgba(22,21,15,0.18)]">
        {MEMBERSHIP_PLANS.map((plan, index) => {
          const isSelected = selectedPlanId === plan.id;
          return (
            <article
              key={plan.id}
              className={`relative flex flex-col gap-5 py-[clamp(28px,3.4vw,44px)] px-[clamp(20px,2.6vw,36px)] ${
                index > 0
                  ? 'border-t lg:border-t-0 lg:border-l border-[rgba(22,21,15,0.18)]'
                  : ''
              } ${
                plan.featured
                  ? 'bg-[#16150F] text-[#F3F1EA]'
                  : 'bg-transparent text-[#16150F]'
              }`}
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
                <sup className="text-[0.4em] relative -top-[0.9em] mr-0.5">£</sup>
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
                className={`mt-auto self-start inline-flex items-center gap-1.5 font-mono text-[11px] tracking-[0.14em] uppercase border-b pb-1 active:scale-[0.98] transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E44E12] ${
                  plan.featured
                    ? 'border-[#F3F1EA] text-[#F3F1EA] hover:text-[#E44E12] hover:border-[#E44E12]'
                    : 'border-[#16150F] text-[#16150F] hover:text-[#E44E12] hover:border-[#E44E12]'
                }`}
              >
                {isSelected ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#E44E12]" />
                    <span>Selected for pass</span>
                  </>
                ) : (
                  <span>Join →</span>
                )}
              </button>
            </article>
          );
        })}
      </div>

      {/* Dotted-leader Pass Lines */}
      <div className="mt-[clamp(36px,4vw,56px)] flex flex-col gap-3.5">
        {PASS_OPTIONS.map((pass) => (
          <div
            key={pass.id}
            className="flex items-baseline justify-between gap-3 font-mono text-[12px] tracking-[0.08em]"
          >
            <span className="text-[#16150F] min-w-0">{pass.label}</span>
            <span
              className="hidden sm:block flex-1 border-b border-dotted border-[rgba(22,21,15,0.28)] mx-3 -translate-y-0.5"
              aria-hidden="true"
            />
            <span
              className={`tabular-nums shrink-0 ${
                pass.isFree ? 'text-[#E44E12]' : 'text-[#16150F]'
              }`}
            >
              {pass.priceLabel}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
