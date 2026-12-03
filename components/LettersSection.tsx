import Link from 'next/link';
import RevealOnScroll from '@/components/RevealOnScroll';
import { MEMBER_LETTERS } from '@/data/gymData';

interface LettersSectionProps {
  headingLevel?: 'h1' | 'h2';
  standalone?: boolean;
}

export default function LettersSection({
  headingLevel = 'h2',
  standalone = false,
}: LettersSectionProps) {
  const HeadingTag = headingLevel;

  return (
    <section
      id="letters"
      className="max-w-[1400px] mx-auto px-[clamp(20px,4vw,48px)] py-[clamp(72px,10vw,136px)]"
    >
      <RevealOnScroll className="flex items-center gap-4 mb-[clamp(36px,5vw,72px)]">
        <span className="font-mono text-[11px] tracking-[0.14em] text-[#E44E12]">
          06
        </span>
        <span className="font-mono text-[11px] tracking-[0.14em] uppercase text-[#16150F]">
          Letters to the Gym
        </span>
        <span
          className="flex-1 h-px bg-[rgba(22,21,15,0.18)]"
          aria-hidden="true"
        />
      </RevealOnScroll>

      {standalone ? (
        <RevealOnScroll
          delayMs={40}
          className="grid grid-cols-1 lg:grid-cols-[1fr_minmax(0,38ch)] gap-6 items-end -mt-4 mb-[clamp(40px,5vw,64px)]"
        >
          <HeadingTag className="font-serif font-normal text-[clamp(2.1rem,4.6vw,3.9rem)] leading-[1.05] tracking-[-0.015em] text-[#16150F] [text-wrap:balance]">
            Words left on
            <br />
            the <em className="italic">front desk</em>.
          </HeadingTag>
          <p className="font-mono text-[11px] tracking-[0.14em] uppercase text-[#6E6A5E]">
            Unedited, from our members. Lightly censored where the feeling was
            strong.
          </p>
        </RevealOnScroll>
      ) : (
        <RevealOnScroll delayMs={40}>
          <p className="font-mono text-[11px] tracking-[0.14em] uppercase text-[#6E6A5E] -mt-6 mb-[clamp(36px,5vw,64px)]">
            Unedited, from our members. Lightly censored where the feeling was
            strong.
          </p>
        </RevealOnScroll>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-[clamp(32px,5vw,72px)] gap-y-[clamp(32px,4vw,64px)]">
        {MEMBER_LETTERS.map((letter, index) => (
          <figure
            key={letter.id}
            className={`relative border-t border-[#16150F] pt-6 ${
              letter.lead ? 'md:col-span-2' : ''
            }`}
          >
            <RevealOnScroll delayMs={index * 50}>
              <span
                aria-hidden="true"
                className={`font-serif leading-none text-[#E44E12] absolute left-0 ${
                  letter.lead
                    ? 'text-[3.25rem] sm:text-[4.5rem] top-5'
                    : 'text-[2.5rem] sm:text-[3rem] top-5'
                }`}
              >
                “
              </span>
              <blockquote
                className={`font-serif tracking-[-0.01em] text-[#16150F] ${
                  letter.lead
                    ? 'text-[clamp(1.5rem,4vw,3.2rem)] leading-[1.2] italic pl-9 sm:pl-14'
                    : 'text-[clamp(1.25rem,2.2vw,1.8rem)] leading-[1.3] pl-7 sm:pl-9'
                }`}
              >
                {letter.quote}
              </blockquote>
              <cite
                className={`block font-mono not-italic text-[11px] tracking-[0.14em] uppercase text-[#6E6A5E] mt-4 ${
                  letter.lead ? 'pl-9 sm:pl-14' : 'pl-7 sm:pl-9'
                }`}
              >
                {letter.attribution}
              </cite>
            </RevealOnScroll>
          </figure>
        ))}
      </div>

      {standalone && (
        <RevealOnScroll
          delayMs={120}
          className="mt-14 pt-8 border-t border-[rgba(22,21,15,0.18)] flex flex-col sm:flex-row sm:items-center justify-between gap-4"
        >
          <p className="font-serif text-xl text-[#16150F]">
            Come see what people keep talking about on Redchurch Street.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 bg-[#16150F] text-[#F3F1EA] font-mono text-[11px] tracking-[0.14em] uppercase hover:bg-[#E44E12] transition-colors whitespace-nowrap"
            >
              Claim free day pass →
            </Link>
            <Link
              href="/trainers"
              className="font-mono text-[11px] tracking-[0.14em] uppercase text-[#6E6A5E] hover:text-[#16150F] whitespace-nowrap"
            >
              Meet our trainers
            </Link>
          </div>
        </RevealOnScroll>
      )}
    </section>
  );
}
