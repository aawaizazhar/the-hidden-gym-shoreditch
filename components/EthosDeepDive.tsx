import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import RevealOnScroll from '@/components/RevealOnScroll';
import { ETHOS_COMMITMENTS, ETHOS_ROOMS } from '@/data/expandedContent';

export default function EthosDeepDive() {
  return (
    <div className="max-w-[1400px] mx-auto px-[clamp(20px,4vw,48px)] pb-[clamp(72px,10vw,120px)] space-y-[clamp(56px,7vw,96px)]">
      {/* Five Working Spaces Under One Roof */}
      <section className="pt-[clamp(48px,6vw,84px)] border-t border-[rgba(22,21,15,0.18)]">
        <RevealOnScroll className="grid grid-cols-1 lg:grid-cols-[1fr_minmax(0,40ch)] gap-6 items-end mb-10">
          <div>
            <p className="font-mono text-[11px] tracking-[0.14em] uppercase text-[#E44E12]">
              Copperfield Mews · Layout
            </p>
            <h2 className="mt-2 font-serif font-normal text-[clamp(1.85rem,3.8vw,3rem)] leading-[1.06] tracking-[-0.015em] text-[#16150F] [text-wrap:balance]">
              Five working spaces, one front door.
            </h2>
          </div>
          <p className="text-[#6E6A5E] leading-relaxed">
            Every discipline shares the same tucked-away mews off Redchurch
            Street, so strength training, coached classes, martial arts, and
            rehab sit paces apart.
          </p>
        </RevealOnScroll>

        <div className="grid grid-cols-1 md:grid-cols-2 border-t border-[rgba(22,21,15,0.18)]">
          {ETHOS_ROOMS.map((room, index) => {
            const isFullSpanFooterSpace =
              ETHOS_ROOMS.length % 2 === 1 && index === ETHOS_ROOMS.length - 1;
            const gridCellClass = isFullSpanFooterSpace
              ? 'md:col-span-2'
              : index % 2 === 1
                ? 'md:pl-8 md:border-l border-[rgba(22,21,15,0.18)]'
                : 'md:pr-8';

            return (
              <article
                key={room.index}
                className={`py-7 flex flex-col justify-between gap-5 border-b border-[rgba(22,21,15,0.18)] ${gridCellClass}`}
              >
              <RevealOnScroll delayMs={(index % 2) * 55}>
                <div className="flex items-baseline justify-between gap-4 font-mono text-[11px] tracking-[0.14em] uppercase">
                  <span className="text-[#E44E12]">{room.index}</span>
                  <span className="text-[#6E6A5E]">{room.role}</span>
                </div>
                <h3 className="mt-2.5 font-serif text-[1.55rem] leading-tight text-[#16150F]">
                  {room.name}
                </h3>
                <p className="mt-3 text-[0.96rem] leading-relaxed text-[#6E6A5E]">
                  {room.summary}
                </p>
              </RevealOnScroll>

              <Link
                href={room.linkHref}
                className="group inline-flex items-center gap-1.5 self-start font-mono text-[11px] tracking-[0.14em] uppercase text-[#16150F] border-b border-[rgba(22,21,15,0.35)] pb-0.5 hover:text-[#E44E12] hover:border-[#E44E12] transition-colors whitespace-nowrap"
              >
                <span>{room.linkLabel}</span>
                <ArrowRight
                  className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                  strokeWidth={1.7}
                />
              </Link>
            </article>
            );
          })}
        </div>
      </section>

      {/* Operating Commitments */}
      <section className="pt-[clamp(48px,6vw,84px)] border-t border-[rgba(22,21,15,0.18)] grid grid-cols-1 lg:grid-cols-[minmax(220px,340px)_1fr] gap-[clamp(32px,5vw,80px)] items-start">
        <RevealOnScroll>
          <p className="font-mono text-[11px] tracking-[0.14em] uppercase text-[#E44E12]">
            Operating Code
          </p>
          <h2 className="mt-2 font-serif font-normal text-[clamp(1.85rem,3.6vw,2.8rem)] leading-[1.06] tracking-[-0.015em] text-[#16150F] [text-wrap:balance]">
            How we keep the place honest.
          </h2>
          <p className="mt-4 text-[#6E6A5E] leading-relaxed">
            Built around long-term training habits rather than short-term signup
            campaigns.
          </p>
          <div className="mt-6">
            <Link
              href="/first-visit"
              className="group inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 bg-[#16150F] text-[#F3F1EA] font-mono text-[11px] tracking-[0.14em] uppercase hover:bg-[#E44E12] transition-colors whitespace-nowrap"
            >
              <span>Read first visit guide</span>
              <ArrowRight
                className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                strokeWidth={1.7}
              />
            </Link>
          </div>
        </RevealOnScroll>

        <ol className="border-b border-[rgba(22,21,15,0.18)]">
          {ETHOS_COMMITMENTS.map((item, idx) => (
            <RevealOnScroll key={item.number} delayMs={idx * 45}>
              <li className="py-6 border-t border-[rgba(22,21,15,0.18)] grid grid-cols-1 sm:grid-cols-[72px_1fr] gap-2 sm:gap-5 items-baseline">
                <span className="font-mono text-[11px] tracking-[0.14em] uppercase text-[#E44E12] tabular-nums">
                  {item.number}
                </span>
                <div>
                  <h3 className="font-serif text-[1.35rem] leading-snug text-[#16150F]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[0.96rem] leading-relaxed text-[#6E6A5E]">
                    {item.detail}
                  </p>
                </div>
              </li>
            </RevealOnScroll>
          ))}
        </ol>
      </section>
    </div>
  );
}
