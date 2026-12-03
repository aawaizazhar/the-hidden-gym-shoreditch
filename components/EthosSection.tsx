import { ETHOS_CONTENT, ETHOS_STATS } from '@/data/gymData';

export default function EthosSection() {
  return (
    <section
      id="ethos"
      className="max-w-[1400px] mx-auto px-[clamp(20px,4vw,48px)] py-[clamp(72px,10vw,136px)]"
    >
      <div className="flex items-center gap-4 mb-[clamp(36px,5vw,72px)]">
        <span className="font-mono text-[11px] tracking-[0.14em] text-[#E44E12]">
          {ETHOS_CONTENT.kickerNo}
        </span>
        <span className="font-mono text-[11px] tracking-[0.14em] uppercase text-[#16150F]">
          {ETHOS_CONTENT.kickerTitle}
        </span>
        <span className="flex-1 h-px bg-[rgba(22,21,15,0.18)]" aria-hidden="true" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[minmax(200px,320px)_1fr] gap-[clamp(32px,5vw,80px)]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h2 className="font-serif font-normal text-[clamp(2.1rem,4.6vw,3.9rem)] leading-[1.05] tracking-[-0.015em] text-[#16150F] [text-wrap:balance]">
            The Cheers bar
            <br />
            of gyms<em className="italic">.</em>
          </h2>
          <p className="font-mono text-[11px] tracking-[0.14em] uppercase text-[#6E6A5E] mt-3.5 max-w-[26ch] leading-relaxed">
            {ETHOS_CONTENT.subnote}
          </p>
        </div>

        <div className="min-w-0">
          <p className="font-serif text-[clamp(1.5rem,3vw,2.5rem)] leading-[1.28] tracking-[-0.01em] text-[#16150F] [text-wrap:balance]">
            {ETHOS_CONTENT.ledePrefix}
            <em className="italic text-[#E44E12]">{ETHOS_CONTENT.ledeAccent}</em>
            {ETHOS_CONTENT.ledeSuffix}
          </p>

          <div className="text-[#6E6A5E] max-w-[62ch] mt-[clamp(24px,3vw,40px)] space-y-5">
            {ETHOS_CONTENT.paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 border-t border-[rgba(22,21,15,0.18)] mt-[clamp(36px,5vw,64px)]">
            {ETHOS_STATS.map((stat, index) => (
              <div
                key={stat.label}
                className={`pt-5 pb-2 pr-4 border-[rgba(22,21,15,0.18)] ${
                  index % 2 === 0 ? 'border-r' : 'border-r-0 md:border-r'
                } ${
                  index === ETHOS_STATS.length - 1 ? 'md:border-r-0' : ''
                } ${index < 2 ? 'border-b md:border-b-0 pb-5 md:pb-2' : ''}`}
              >
                <b className="block font-serif font-normal text-[clamp(1.8rem,3.4vw,3rem)] leading-none text-[#16150F] tabular-nums">
                  {stat.value}
                  {stat.accentSuffix && (
                    <span className="text-[#E44E12]">{stat.accentSuffix}</span>
                  )}
                </b>
                <span className="block mt-2 font-mono text-[10.5px] tracking-[0.14em] uppercase text-[#6E6A5E]">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
