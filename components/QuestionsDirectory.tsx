'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Minus, Plus } from 'lucide-react';
import RevealOnScroll from '@/components/RevealOnScroll';
import {
  EXTENDED_FAQS,
  FAQ_CATEGORIES,
  type ExtendedFaqItem,
} from '@/data/expandedContent';
import { INTEREST_OPTIONS, VISIT_INFO } from '@/data/gymData';

type CategoryFilter = 'All' | ExtendedFaqItem['category'];

export default function QuestionsDirectory() {
  const [selectedCategory, setSelectedCategory] =
    useState<CategoryFilter>('All');
  const [openId, setOpenId] = useState<string | null>(
    EXTENDED_FAQS[0]?.id ?? null
  );

  const visibleFaqs = useMemo(() => {
    if (selectedCategory === 'All') return EXTENDED_FAQS;
    return EXTENDED_FAQS.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  const handleCategoryChange = (category: CategoryFilter) => {
    setSelectedCategory(category);
    const firstMatch =
      category === 'All'
        ? EXTENDED_FAQS[0]
        : EXTENDED_FAQS.find((item) => item.category === category);
    setOpenId(firstMatch?.id ?? null);
  };

  return (
    <section className="max-w-[1400px] mx-auto px-[clamp(20px,4vw,48px)] py-[clamp(48px,7vw,96px)]">
      <RevealOnScroll className="flex items-center gap-4 mb-[clamp(36px,5vw,64px)]">
        <span className="font-mono text-[11px] tracking-[0.14em] text-[#E44E12]">
          07
        </span>
        <span className="font-mono text-[11px] tracking-[0.14em] uppercase text-[#16150F]">
          Questions · Full Small Print
        </span>
        <span
          className="flex-1 h-px bg-[rgba(22,21,15,0.18)]"
          aria-hidden="true"
        />
      </RevealOnScroll>

      <div className="grid grid-cols-1 lg:grid-cols-[minmax(240px,340px)_1fr] gap-[clamp(32px,5vw,80px)] items-start">
        <RevealOnScroll className="lg:sticky lg:top-28 space-y-6">
          <div>
            <h1 className="font-serif font-normal text-[clamp(2.2rem,4.6vw,3.9rem)] leading-[1.04] tracking-[-0.015em] text-[#16150F] [text-wrap:balance]">
              Straight
              <br />
              <em className="italic">answers</em>.
            </h1>
            <p className="text-[#6E6A5E] mt-4 max-w-[32ch] leading-relaxed">
              Practical detail on rolling billing, free first visits, strength
              floor iron, adult karate and kickboxing clubs, and clinic access.
            </p>
          </div>

          <div className="pt-5 border-t border-[rgba(22,21,15,0.18)] space-y-2.5">
            <p className="font-mono text-[10.5px] tracking-[0.14em] uppercase text-[#6E6A5E]">
              Coming down for the first time?
            </p>
            <Link
              href="/first-visit"
              className="group inline-flex items-center gap-1.5 font-mono text-[11px] tracking-[0.14em] uppercase text-[#16150F] border-b border-[#16150F] pb-0.5 hover:text-[#E44E12] hover:border-[#E44E12] transition-colors whitespace-nowrap"
            >
              <span>Read the First Visit guide</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>
          </div>
        </RevealOnScroll>

        <div>
          {/* Category Filter Tabs */}
          <div
            role="group"
            aria-label="Filter questions by topic"
            className="flex flex-wrap items-center gap-2 pb-6 border-b border-[rgba(22,21,15,0.18)]"
          >
            <button
              type="button"
              onClick={() => handleCategoryChange('All')}
              aria-pressed={selectedCategory === 'All'}
              className={`min-h-[40px] px-3.5 py-2 border font-mono text-[11px] tracking-[0.12em] uppercase whitespace-nowrap shrink-0 transition-[color,background-color,border-color,transform] duration-180 active:scale-[0.98] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E44E12] ${
                selectedCategory === 'All'
                  ? 'bg-[#16150F] text-[#F3F1EA] border-[#16150F]'
                  : 'bg-transparent text-[#16150F] border-[rgba(22,21,15,0.2)] hover:border-[#16150F]'
              }`}
            >
              All Topics ({EXTENDED_FAQS.length})
            </button>
            {FAQ_CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => handleCategoryChange(category)}
                aria-pressed={selectedCategory === category}
                className={`min-h-[40px] px-3.5 py-2 border font-mono text-[11px] tracking-[0.12em] uppercase whitespace-nowrap shrink-0 transition-[color,background-color,border-color,transform] duration-180 active:scale-[0.98] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E44E12] ${
                  selectedCategory === category
                    ? 'bg-[#E44E12] text-[#F3F1EA] border-[#E44E12]'
                    : 'bg-transparent text-[#16150F] border-[rgba(22,21,15,0.2)] hover:border-[#16150F]'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="border-b border-[rgba(22,21,15,0.18)]">
            {visibleFaqs.map((faq) => {
              const isOpen = openId === faq.id;
              const panelId = `questions-panel-${faq.id}`;
              const buttonId = `questions-trigger-${faq.id}`;

              return (
                <div
                  key={faq.id}
                  className="border-t border-[rgba(22,21,15,0.18)] first:border-t-0"
                >
                  <button
                    id={buttonId}
                    type="button"
                    onClick={() =>
                      setOpenId((prev) => (prev === faq.id ? null : faq.id))
                    }
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    className="w-full py-6 flex items-start justify-between gap-6 text-left group cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E44E12]"
                  >
                    <div className="space-y-1.5 min-w-0">
                      <span className="block font-mono text-[10.5px] tracking-[0.14em] uppercase text-[#6E6A5E]">
                        {faq.category}
                      </span>
                      <span className="block font-serif text-[clamp(1.25rem,2.2vw,1.65rem)] leading-[1.25] text-[#16150F] group-hover:text-[#E44E12] transition-colors duration-200">
                        {faq.question}
                      </span>
                    </div>

                    <span
                      className={`mt-2 inline-flex items-center justify-center w-8 h-8 border transition-[color,border-color,transform] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-active:scale-95 shrink-0 ${
                        isOpen
                          ? 'border-[#E44E12] text-[#E44E12]'
                          : 'border-[rgba(22,21,15,0.2)] text-[#16150F] group-hover:border-[#E44E12] group-hover:text-[#E44E12]'
                      }`}
                      aria-hidden="true"
                    >
                      {isOpen ? (
                        <Minus className="w-4 h-4" strokeWidth={1.6} />
                      ) : (
                        <Plus className="w-4 h-4" strokeWidth={1.6} />
                      )}
                    </span>
                  </button>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    aria-hidden={!isOpen}
                    className={`grid transition-[grid-template-rows,opacity] duration-220 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none ${
                      isOpen
                        ? 'grid-rows-[1fr] opacity-100'
                        : 'grid-rows-[0fr] opacity-0 pointer-events-none'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="pb-6 pr-10 space-y-3">
                        <p className="text-[#6E6A5E] max-w-[64ch] leading-relaxed">
                          {faq.answer}
                        </p>
                        {faq.linkHref && faq.linkLabel && (
                          <Link
                            href={faq.linkHref}
                            className="inline-flex items-center gap-1.5 font-mono text-[10.5px] tracking-[0.12em] uppercase text-[#16150F] border-b border-[rgba(22,21,15,0.3)] pb-0.5 hover:text-[#E44E12] hover:border-[#E44E12] transition-colors"
                          >
                            <span>{faq.linkLabel}</span>
                            <ArrowRight className="w-3 h-3" strokeWidth={1.7} />
                          </Link>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-8 pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="font-serif text-lg text-[#16150F]">
              Prefer to see Copperfield Mews before deciding?
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <Link
                href={`/contact?interest=${encodeURIComponent(
                  INTEREST_OPTIONS[0]
                )}`}
                className="group inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 bg-[#16150F] text-[#F3F1EA] font-mono text-[11px] tracking-[0.14em] uppercase hover:bg-[#E44E12] transition-colors whitespace-nowrap"
              >
                <span>Claim free day pass</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>
              <a
                href={VISIT_INFO.phoneHref}
                className="font-mono text-[11px] tracking-[0.12em] uppercase text-[#6E6A5E] hover:text-[#16150F] tabular-nums whitespace-nowrap"
              >
                Call {VISIT_INFO.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
