'use client';

import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { FAQS } from '@/data/gymData';

export default function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQS[0]?.id ?? null);
  const prefersReducedMotion = useReducedMotion();

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      className="max-w-[1400px] mx-auto px-[clamp(20px,4vw,48px)] py-[clamp(72px,10vw,136px)] border-t border-[rgba(22,21,15,0.18)]"
    >
      <div className="flex items-center gap-4 mb-[clamp(36px,5vw,72px)]">
        <span className="font-mono text-[11px] tracking-[0.14em] text-[#E44E12]">
          07
        </span>
        <span className="font-mono text-[11px] tracking-[0.14em] uppercase text-[#16150F]">
          Questions · The Small Print
        </span>
        <span className="flex-1 h-px bg-[rgba(22,21,15,0.18)]" aria-hidden="true" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[minmax(220px,340px)_1fr] gap-[clamp(32px,5vw,80px)]">
        <div>
          <h2 className="font-serif font-normal text-[clamp(2.1rem,4.6vw,3.9rem)] leading-[1.05] tracking-[-0.015em] text-[#16150F] [text-wrap:balance]">
            Straight
            <br />
            <em className="italic">answers</em>.
          </h2>
          <p className="text-[#6E6A5E] mt-4 max-w-[30ch]">
            Everything people ask before walking down Magdalen Street for the
            first time.
          </p>
        </div>

        <div className="border-b border-[rgba(22,21,15,0.18)]">
          {FAQS.map((faq) => {
            const isOpen = openId === faq.id;
            const panelId = `faq-panel-${faq.id}`;
            const buttonId = `faq-trigger-${faq.id}`;

            return (
              <div
                key={faq.id}
                className="border-t border-[rgba(22,21,15,0.18)]"
              >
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
                    <span className="block font-serif text-[clamp(1.25rem,2.2vw,1.65rem)] leading-[1.25] text-[#16150F] group-hover:text-[#E44E12] transition-colors">
                      {faq.question}
                    </span>
                  </div>

                  <span
                    className="mt-2 inline-flex items-center justify-center w-8 h-8 border border-[rgba(22,21,15,0.2)] text-[#16150F] group-hover:border-[#E44E12] group-hover:text-[#E44E12] transition-colors shrink-0"
                    aria-hidden="true"
                  >
                    {isOpen ? (
                      <Minus className="w-4 h-4" strokeWidth={1.6} />
                    ) : (
                      <Plus className="w-4 h-4" strokeWidth={1.6} />
                    )}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      initial={
                        prefersReducedMotion
                          ? false
                          : { opacity: 0, height: 0 }
                      }
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={
                        prefersReducedMotion
                          ? undefined
                          : { opacity: 0, height: 0 }
                      }
                      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="pb-6 pr-10 text-[#6E6A5E] max-w-[62ch] leading-relaxed">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
