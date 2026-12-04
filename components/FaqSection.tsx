'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowRight, Minus, Plus } from 'lucide-react';
import RevealOnScroll from '@/components/RevealOnScroll';
import { FAQS, VISIT_INFO } from '@/data/gymData';
import { scrollToSection } from '@/lib/scroll';

interface FaqSectionProps {
  headingLevel?: 'h1' | 'h2';
  onClaimFreePass?: () => void;
}

export default function FaqSection({
  headingLevel = 'h2',
  onClaimFreePass,
}: FaqSectionProps) {
  const router = useRouter();
  const [openId, setOpenId] = useState<string | null>(FAQS[0]?.id ?? null);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  const handleFaqPassClick = () => {
    if (onClaimFreePass) {
      onClaimFreePass();
      scrollToSection('visit', 'pass-name');
      return;
    }
    router.push('/contact');
  };

  const HeadingTag = headingLevel;

  return (
    <section
      id="faq"
      className="max-w-[1400px] mx-auto px-[clamp(20px,4vw,48px)] py-[clamp(72px,10vw,136px)] border-t border-[rgba(22,21,15,0.18)]"
    >
      <RevealOnScroll className="flex items-center gap-4 mb-[clamp(36px,5vw,72px)]">
        <span className="font-mono text-[11px] tracking-[0.14em] text-[#E44E12]">
          07
        </span>
        <span className="font-mono text-[11px] tracking-[0.14em] uppercase text-[#16150F]">
          Questions · The Small Print
        </span>
        <span
          className="flex-1 h-px bg-[rgba(22,21,15,0.18)]"
          aria-hidden="true"
        />
      </RevealOnScroll>

      <div className="grid grid-cols-1 lg:grid-cols-[minmax(220px,340px)_1fr] gap-[clamp(32px,5vw,80px)]">
        <RevealOnScroll>
          <HeadingTag className="font-serif font-normal text-[clamp(2.1rem,4.6vw,3.9rem)] leading-[1.05] tracking-[-0.015em] text-[#16150F] [text-wrap:balance]">
            Straight
            <br />
            <em className="italic">answers</em>.
          </HeadingTag>
          <p className="text-[#6E6A5E] mt-4 max-w-[30ch]">
            Everything people ask before walking down Redchurch Street for the
            first time.
          </p>
        </RevealOnScroll>

        <div>
          <div className="border-b border-[rgba(22,21,15,0.18)]">
            {FAQS.map((faq, index) => {
              const isOpen = openId === faq.id;
              const panelId = `faq-panel-${faq.id}`;
              const buttonId = `faq-trigger-${faq.id}`;

              return (
                <div
                  key={faq.id}
                  className="border-t border-[rgba(22,21,15,0.18)]"
                >
                  <RevealOnScroll delayMs={Math.min(index * 40, 160)}>
                    <button
                      id={buttonId}
                      type="button"
                      onClick={() => toggleItem(faq.id)}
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
                        className={`mt-2 inline-flex items-center justify-center w-8 h-8 border transition-[color,border-color,background-color,transform] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-active:scale-95 shrink-0 ${
                          isOpen
                            ? 'border-[#E44E12] text-[#E44E12]'
                            : 'border-[rgba(22,21,15,0.2)] text-[#16150F] group-hover:border-[#E44E12] group-hover:text-[#E44E12]'
                        }`}
                        aria-hidden="true"
                      >
                        {isOpen ? (
                          <Minus
                            className="w-4 h-4 transition-transform duration-200"
                            strokeWidth={1.6}
                          />
                        ) : (
                          <Plus
                            className="w-4 h-4 transition-transform duration-200 group-hover:rotate-90 motion-reduce:group-hover:rotate-0"
                            strokeWidth={1.6}
                          />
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
                        <p className="pb-6 pr-10 text-[#6E6A5E] max-w-[62ch] leading-relaxed">
                          {faq.answer}
                        </p>
                      </div>
                    </div>
                  </RevealOnScroll>
                </div>
              );
            })}
          </div>

          <RevealOnScroll
            delayMs={120}
            className="mt-8 pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            <div className="space-y-1">
              <p className="font-serif text-lg text-[#16150F]">
                Prefer to see the room before deciding?
              </p>
              <div className="flex flex-wrap items-center gap-4 font-mono text-[10.5px] tracking-[0.12em] uppercase text-[#6E6A5E]">
                <Link
                  href="/questions"
                  className="hover:text-[#E44E12] transition-colors"
                >
                  Browse all 13 questions →
                </Link>
                <Link
                  href="/first-visit"
                  className="hover:text-[#E44E12] transition-colors"
                >
                  First visit guide →
                </Link>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={handleFaqPassClick}
                className="group inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 bg-[#16150F] text-[#F3F1EA] font-mono text-[11px] tracking-[0.14em] uppercase hover:bg-[#E44E12] active:scale-[0.985] transition-[color,background-color,transform] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E44E12]"
              >
                <span>Claim free day pass</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0.5 motion-reduce:transition-none" />
              </button>
              <a
                href={VISIT_INFO.phoneHref}
                className="font-mono text-[11px] tracking-[0.12em] uppercase text-[#6E6A5E] hover:text-[#16150F] tabular-nums whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E44E12]"
              >
                Call {VISIT_INFO.phoneDisplay}
              </a>
            </div>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}
