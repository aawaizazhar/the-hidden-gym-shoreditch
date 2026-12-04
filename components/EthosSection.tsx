import Link from 'next/link';
import RevealOnScroll from '@/components/RevealOnScroll';
import { ETHOS_CONTENT, ETHOS_STATS } from '@/data/gymData';

interface EthosSectionProps {
  headingLevel?: 'h1' | 'h2';
  standalone?: boolean;
}

export default function EthosSection({
  headingLevel = 'h2',
  standalone = false,
}: EthosSectionProps) {
  const HeadingTag = headingLevel;

  return (
    <section
      id="ethos"
      className="max-w-[1400px] mx-auto px-[clamp(20px,4vw,48px)] py-[clamp(72px,10vw,136px)]"
    >
      <RevealOnScroll className="flex items-center gap-4 mb-[clamp(36px,5vw,72px)]">
        <span className="font-mono text-[11px] tracking-[0.14em] text-[#E44E12]">
          {ETHOS_CONTENT.kickerNo}
        </span>
        <span className="font-mono text-[11px] tracking-[0.14em] uppercase text-[#16150F]">
          {ETHOS_CONTENT.kickerTitle}
        </span>
        <span
          className="flex-1 h-px bg-[rgba(22,21,15,0.18)]"
          aria-hidden="true"
        />
      </RevealOnScroll>

      <div className="grid grid-cols-1 lg:grid-cols-[minmax(200px,320px)_1fr] gap-[clamp(32px,5vw,80px)]">
        <RevealOnScroll className="lg:sticky lg:top-28 lg:self-start">
          <HeadingTag className="font-serif font-normal text-[clamp(2.1rem,4.6vw,3.9rem)] leading-[1.05] tracking-[-0.015em] text-[#16150F] [text-wrap:balance]">
            The Cheers bar
            <br />
            of gyms<em className="italic">.</em>
          </HeadingTag>
          <p className="font-mono text-[11px] tracking-[0.14em] uppercase text-[#6E6A5E] mt-3.5 max-w-[26ch] leading-relaxed">
            {ETHOS_CONTENT.subnote}
          </p>
        </RevealOnScroll>

        <div className="min-w-0">
          <RevealOnScroll delayMs={60}>
            <p className="font-serif text-[clamp(1.5rem,3vw,2.5rem)] leading-[1.28] tracking-[-0.01em] text-[#16150F] [text-wrap:balance]">
              {ETHOS_CONTENT.ledePrefix}
              <em className="italic text-[#E44E12]">
                {ETHOS_CONTENT.ledeAccent}
              </em>
              {ETHOS_CONTENT.ledeSuffix}
            </p>
          </RevealOnScroll>

          <RevealOnScroll
            delayMs={110}
            className="text-[#6E6A5E] max-w-[62ch] mt-[clamp(24px,3vw,40px)] space-y-5"
          >
            {ETHOS_CONTENT.paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </RevealOnScroll>

          <div className="grid grid-cols-2 md:grid-cols-4 border-t border-[rgba(22,21,15,0.18)] mt-[clamp(36px,5vw,64px)]">
            {ETHOS_STATS.map((stat, index) => (
              <div
                key={stat.label}
                className={`pt-5 pb-2 border-[rgba(22,21,15,0.18)] ${
                  index % 2 === 0
                    ? 'pl-0 pr-4 border-r'
                    : 'pl-5 pr-0 border-r-0 md:border-r md:pr-4'
                } ${index > 0 ? 'md:pl-6' : ''} ${
                  index === ETHOS_STATS.length - 1
                    ? 'md:border-r-0 md:pr-0'
                    : ''
                } ${index < 2 ? 'border-b md:border-b-0 pb-5 md:pb-2' : ''}`}
              >
                <RevealOnScroll delayMs={index * 55}>
                  <b className="block font-serif font-normal text-[clamp(1.8rem,3.4vw,3rem)] leading-none text-[#16150F] tabular-nums">
                    {stat.value}
                    {stat.accentSuffix && (
                      <span className="text-[#E44E12]">
                        {stat.accentSuffix}
                      </span>
                    )}
                  </b>
                  <span className="block mt-2 font-mono text-[10.5px] tracking-[0.14em] uppercase text-[#6E6A5E]">
                    {stat.label}
                  </span>
                </RevealOnScroll>
              </div>
            ))}
          </div>
          <RevealOnScroll
            delayMs={150}
            className="mt-8 pt-6 border-t border-[rgba(22,21,15,0.12)] flex flex-wrap items-center gap-x-8 gap-y-3"
          >
            {standalone ? (
              <>
                <Link
                  href="/contact"
                  className="group inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.14em] uppercase text-[#16150F] border-b border-[#16150F] pb-1 hover:text-[#E44E12] hover:border-[#E44E12] transition-colors duration-200 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E44E12]"
                >
                  <span>Claim free first visit</span>
                  <span
                    aria-hidden="true"
                    className="inline-block transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0.5 motion-reduce:transition-none"
                  >
                    →
                  </span>
                </Link>
                <Link
                  href="/first-visit"
                  className="font-mono text-[11px] tracking-[0.14em] uppercase text-[#6E6A5E] hover:text-[#16150F] transition-colors duration-200 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E44E12]"
                >
                  First visit guide
                </Link>
                <Link
                  href="/membership"
                  className="font-mono text-[11px] tracking-[0.14em] uppercase text-[#6E6A5E] hover:text-[#16150F] transition-colors duration-200 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E44E12]"
                >
                  Compare monthly tiers
                </Link>
                <Link
                  href="/training"
                  className="font-mono text-[11px] tracking-[0.14em] uppercase text-[#6E6A5E] hover:text-[#16150F] transition-colors duration-200 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E44E12]"
                >
                  Explore five disciplines
                </Link>
              </>
            ) : (
              <>
                <a
                  href="#visit"
                  className="group inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.14em] uppercase text-[#16150F] border-b border-[#16150F] pb-1 hover:text-[#E44E12] hover:border-[#E44E12] transition-colors duration-200 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E44E12]"
                >
                  <span>Claim free first visit</span>
                  <span
                    aria-hidden="true"
                    className="inline-block transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0.5 motion-reduce:transition-none"
                  >
                    →
                  </span>
                </a>
                <a
                  href="#memberships"
                  className="font-mono text-[11px] tracking-[0.14em] uppercase text-[#6E6A5E] hover:text-[#16150F] transition-colors duration-200 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E44E12]"
                >
                  Compare monthly tiers
                </a>
              </>
            )}
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}
