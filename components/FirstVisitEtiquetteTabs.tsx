'use client';

import { useState, type KeyboardEvent } from 'react';
import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';
import { FIRST_VISIT_ETIQUETTE_AREAS } from '@/data/expandedContent';
import { INTEREST_OPTIONS } from '@/data/gymData';

export default function FirstVisitEtiquetteTabs() {
  const [activeId, setActiveId] = useState<string>(
    FIRST_VISIT_ETIQUETTE_AREAS[0].id
  );

  const activeArea =
    FIRST_VISIT_ETIQUETTE_AREAS.find((area) => area.id === activeId) ??
    FIRST_VISIT_ETIQUETTE_AREAS[0];

  const handleKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
    event.preventDefault();
    const delta = event.key === 'ArrowRight' ? 1 : -1;
    const nextIndex =
      (index + delta + FIRST_VISIT_ETIQUETTE_AREAS.length) %
      FIRST_VISIT_ETIQUETTE_AREAS.length;
    const nextArea = FIRST_VISIT_ETIQUETTE_AREAS[nextIndex];
    setActiveId(nextArea.id);
    const nextEl = document.getElementById(`etiquette-tab-${nextArea.id}`);
    nextEl?.focus();
  };

  const passHref = `/contact?goal=${encodeURIComponent(
    activeArea.passGoal
  )}&interest=${encodeURIComponent(INTEREST_OPTIONS[0])}`;

  return (
    <div className="border-t border-[rgba(22,21,15,0.18)] pt-8">
      <div
        role="tablist"
        aria-label="Room etiquette guide by training area"
        className="flex flex-wrap items-center gap-2 pb-6 border-b border-[rgba(22,21,15,0.18)]"
      >
        {FIRST_VISIT_ETIQUETTE_AREAS.map((area, index) => {
          const isSelected = area.id === activeArea.id;
          return (
            <button
              key={area.id}
              id={`etiquette-tab-${area.id}`}
              type="button"
              role="tab"
              aria-selected={isSelected}
              aria-controls={`etiquette-panel-${area.id}`}
              tabIndex={isSelected ? 0 : -1}
              onClick={() => setActiveId(area.id)}
              onKeyDown={(e) => handleKeyDown(e, index)}
              className={`min-h-[44px] px-4 py-2 border font-mono text-[11px] tracking-[0.14em] uppercase whitespace-nowrap shrink-0 transition-[color,background-color,border-color,transform] duration-180 ease-[cubic-bezier(0.16,1,0.3,1)] active:scale-[0.985] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E44E12] ${
                isSelected
                  ? 'bg-[#16150F] text-[#F3F1EA] border-[#16150F]'
                  : 'bg-transparent text-[#16150F] border-[rgba(22,21,15,0.22)] hover:border-[#16150F]'
              }`}
            >
              {area.label}
            </button>
          );
        })}
      </div>

      <div
        id={`etiquette-panel-${activeArea.id}`}
        role="tabpanel"
        aria-labelledby={`etiquette-tab-${activeArea.id}`}
        className="pt-8 grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-8 lg:gap-12 items-start animate-editorial-in"
      >
        <div>
          <p className="font-mono text-[11px] tracking-[0.14em] uppercase text-[#E44E12]">
            {activeArea.roomName}
          </p>
          <h3 className="mt-2 font-serif font-normal text-[clamp(1.6rem,3vw,2.3rem)] leading-[1.12] tracking-[-0.015em] text-[#16150F] [text-wrap:balance]">
            {activeArea.headline}
          </h3>
          <p className="mt-4 text-[#6E6A5E] leading-relaxed max-w-[46ch]">
            {activeArea.intro}
          </p>
          <div className="mt-6">
            <Link
              href={passHref}
              className="group inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 bg-[#16150F] text-[#F3F1EA] font-mono text-[11px] tracking-[0.14em] uppercase hover:bg-[#E44E12] active:scale-[0.985] transition-[color,background-color,transform] duration-200 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E44E12]"
            >
              <span>{activeArea.ctaLabel}</span>
            </Link>
          </div>
        </div>

        <ul className="border-b border-[rgba(22,21,15,0.18)]">
          {activeArea.rules.map((rule) => (
            <li
              key={rule}
              className="flex items-start gap-3 py-4 border-t border-[rgba(22,21,15,0.18)] text-[0.97rem] leading-relaxed text-[#16150F]"
            >
              <Check
                className="w-4 h-4 text-[#E44E12] shrink-0 mt-1"
                strokeWidth={2}
              />
              <span>{rule}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
