import EditorialImage from '@/components/EditorialImage';
import { SITE_META, TICKER_ITEMS } from '@/data/gymData';

export default function HeroCover() {
  return (
    <>
      <section
        id="top"
        className="max-w-[1400px] mx-auto px-[clamp(20px,4vw,48px)] pt-[clamp(28px,3.5vw,48px)] pb-[clamp(36px,4.5vw,56px)]"
      >
        <div className="flex flex-wrap items-center justify-between gap-4 font-mono text-[11px] tracking-[0.14em] uppercase text-[#6E6A5E] border-b border-[rgba(22,21,15,0.18)] pb-3 mb-[clamp(20px,2.5vw,32px)]">
          <span>{SITE_META.volLabel}</span>
          <span className="tabular-nums">{SITE_META.coordinates}</span>
        </div>

        <h1 className="font-serif font-normal text-[clamp(2.2rem,7.2vw,6.25rem)] leading-[1.06] tracking-[-0.02em] text-[#16150F] max-w-full">
          <span className="block overflow-hidden pb-[0.18em] -mb-[0.18em] px-1 -mx-1">
            <span className="inline-block animate-hero-reveal">
              Hidden by name,
            </span>
          </span>
          <span className="block overflow-hidden pb-[0.18em] -mb-[0.18em] px-1 -mx-1">
            <span className="inline-block animate-hero-reveal-delayed">
              <em className="italic font-light">never</em> by nature
              <span className="text-[#E44E12]">.</span>
            </span>
          </span>
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-8 lg:gap-12 items-center mt-[clamp(24px,3vw,40px)]">
          <div className="space-y-6 max-w-[52ch] min-w-0 animate-hero-copy">
            <p className="text-[clamp(1.05rem,1.45vw,1.25rem)] leading-[1.55] text-[#16150F]">
              An independent gym three minutes from Shoreditch High Street. A
              serious strength floor, 18 weekly classes (70+ a month), martial
              arts and proper therapies under one roof, with{' '}
              <strong className="font-semibold">
                no contracts, no joining fees, no admin fees.
              </strong>
            </p>
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-4 sm:gap-6">
                <a
                  href="#visit"
                  className="group inline-flex items-center justify-center gap-1.5 min-h-[44px] px-5 sm:px-6 py-3 bg-[#16150F] text-[#F3F1EA] font-mono text-[11px] tracking-[0.14em] uppercase hover:bg-[#E44E12] active:scale-[0.985] transition-[color,background-color,transform] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E44E12]"
                >
                  <span>Claim free day pass</span>
                  <span
                    aria-hidden="true"
                    className="inline-block transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0.5 motion-reduce:transition-none"
                  >
                    →
                  </span>
                </a>
                <a
                  href="#timetable"
                  className="font-mono text-[11px] tracking-[0.14em] uppercase text-[#16150F] border-b border-[#16150F] pb-1 hover:text-[#E44E12] hover:border-[#E44E12] transition-[color,border-color] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E44E12]"
                >
                  See weekly timetable
                </a>
              </div>
              <p className="font-mono text-[11px] tracking-[0.1em] uppercase text-[#6E6A5E]">
                No card required <span aria-hidden="true">·</span> Valid 14 days{' '}
                <span aria-hidden="true">·</span> Show pass code at reception
              </p>
            </div>
          </div>

          <figure className="w-full max-w-[600px] lg:justify-self-end min-w-0">
            <EditorialImage
              src={SITE_META.heroImage}
              alt={SITE_META.heroImageAlt}
              preload
              className="aspect-[4/3] w-full"
              imgClassName="animate-breathe"
              sizes="(max-width: 1024px) 100vw, 600px"
            />
            <figcaption className="flex flex-wrap justify-between gap-2 font-mono text-[11px] tracking-[0.14em] uppercase text-[#6E6A5E] mt-2.5">
              <span>{SITE_META.heroFigCaptionLeft}</span>
              <span>{SITE_META.heroFigCaptionRight}</span>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Broadsheet Marquee Ticker */}
      <div
        className="border-y border-[rgba(22,21,15,0.18)] overflow-hidden py-3"
        aria-hidden="true"
      >
        <div className="animate-ticker">
          {[0, 1].map((dup) => (
            <span
              key={dup}
              className="font-mono text-[11px] tracking-[0.18em] uppercase pr-10 whitespace-nowrap text-[#16150F]"
            >
              {TICKER_ITEMS.map((item, idx) => (
                <span key={`${dup}-${idx}`}>
                  {item}
                  <span className="text-[#E44E12] mx-3">✳</span>
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>
    </>
  );
}
