import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import RevealOnScroll from '@/components/RevealOnScroll';
import {
  MEMBERSHIP_MATRIX,
  MEMBERSHIP_SCENARIOS,
} from '@/data/expandedContent';

export default function MembershipGuide() {
  return (
    <div className="max-w-[1400px] mx-auto px-[clamp(20px,4vw,48px)] pb-[clamp(72px,10vw,120px)] space-y-[clamp(56px,7vw,96px)]">
      {/* Side-by-Side Comparison Ledger */}
      <section className="pt-[clamp(44px,6vw,72px)] border-t border-[rgba(22,21,15,0.18)]">
        <RevealOnScroll className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <p className="font-mono text-[11px] tracking-[0.14em] uppercase text-[#E44E12]">
              Access Comparison
            </p>
            <h2 className="mt-2 font-serif font-normal text-[clamp(1.8rem,3.6vw,2.8rem)] leading-[1.06] tracking-[-0.015em] text-[#16150F] [text-wrap:balance]">
              Every tier &amp; pass side by side.
            </h2>
          </div>
          <Link
            href="/first-visit"
            className="font-mono text-[11px] tracking-[0.14em] uppercase text-[#16150F] border-b border-[#16150F] pb-1 w-fit hover:text-[#E44E12] hover:border-[#E44E12] transition-colors whitespace-nowrap"
          >
            See what day one looks like →
          </Link>
        </RevealOnScroll>

        <div className="overflow-x-auto border-y border-[rgba(22,21,15,0.18)]">
          <table className="w-full min-w-[780px] text-left border-collapse">
            <thead>
              <tr className="border-b border-[rgba(22,21,15,0.22)] font-mono text-[10.5px] tracking-[0.12em] uppercase text-[#6E6A5E]">
                <th className="py-4 pr-4 font-medium">Access / Term</th>
                <th className="py-4 px-3 font-medium text-[#16150F]">
                  Gym + Classes
                </th>
                <th className="py-4 px-3 font-medium text-[#16150F]">
                  Single Art
                </th>
                <th className="py-4 px-3 font-medium text-[#E44E12]">
                  All Martial Arts
                </th>
                <th className="py-4 px-3 font-medium text-[#16150F]">
                  Flexi (10)
                </th>
                <th className="py-4 px-3 font-medium text-[#16150F]">
                  Day Pass
                </th>
                <th className="py-4 pl-3 font-medium text-[#E44E12]">
                  First Visit
                </th>
              </tr>
            </thead>
            <tbody className="font-mono text-[12px] tracking-[0.04em] tabular-nums">
              {MEMBERSHIP_MATRIX.map((row) => (
                <tr
                  key={row.feature}
                  className="border-t border-[rgba(22,21,15,0.14)]"
                >
                  <th
                    scope="row"
                    className="py-3.5 pr-4 font-sans font-normal text-[0.95rem] text-[#16150F]"
                  >
                    {row.feature}
                  </th>
                  <td className="py-3.5 px-3 text-[#6E6A5E]">
                    {row.gymClasses}
                  </td>
                  <td className="py-3.5 px-3 text-[#6E6A5E]">
                    {row.singleMartial}
                  </td>
                  <td className="py-3.5 px-3 text-[#16150F] font-medium">
                    {row.allMartial}
                  </td>
                  <td className="py-3.5 px-3 text-[#6E6A5E]">{row.flexiPass}</td>
                  <td className="py-3.5 px-3 text-[#6E6A5E]">{row.dayPass}</td>
                  <td className="py-3.5 pl-3 text-[#16150F]">
                    {row.freeVisit}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Scenario Selector */}
      <section className="pt-[clamp(44px,6vw,72px)] border-t border-[rgba(22,21,15,0.18)]">
        <RevealOnScroll className="mb-8">
          <p className="font-mono text-[11px] tracking-[0.14em] uppercase text-[#E44E12]">
            Choosing What Fits
          </p>
          <h2 className="mt-2 font-serif font-normal text-[clamp(1.8rem,3.6vw,2.8rem)] leading-[1.06] tracking-[-0.015em] text-[#16150F] [text-wrap:balance]">
            Which option fits your typical week?
          </h2>
        </RevealOnScroll>

        <div className="grid grid-cols-1 md:grid-cols-2 border-t border-[rgba(22,21,15,0.18)]">
          {MEMBERSHIP_SCENARIOS.map((scenario, idx) => (
            <RevealOnScroll
              key={scenario.title}
              delayMs={(idx % 2) * 55}
              className={`py-6 border-b border-[rgba(22,21,15,0.18)] flex flex-col justify-between gap-4 ${
                idx % 2 === 1
                  ? 'md:pl-8 md:border-l border-[rgba(22,21,15,0.18)]'
                  : 'md:pr-8'
              }`}
            >
              <div>
                <p className="font-mono text-[10.5px] tracking-[0.14em] uppercase text-[#E44E12]">
                  {scenario.recommendation}
                </p>
                <h3 className="mt-2 font-serif text-[1.4rem] leading-snug text-[#16150F]">
                  {scenario.title}
                </h3>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-[#6E6A5E]">
                  {scenario.rationale}
                </p>
              </div>
              <Link
                href={`/contact?interest=${encodeURIComponent(
                  scenario.interestValue
                )}`}
                className="group inline-flex items-center gap-1.5 self-start font-mono text-[11px] tracking-[0.14em] uppercase text-[#16150F] border-b border-[rgba(22,21,15,0.35)] pb-0.5 hover:text-[#E44E12] hover:border-[#E44E12] transition-colors whitespace-nowrap"
              >
                <span>Reserve this option at reception</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>
            </RevealOnScroll>
          ))}
        </div>
      </section>
    </div>
  );
}
