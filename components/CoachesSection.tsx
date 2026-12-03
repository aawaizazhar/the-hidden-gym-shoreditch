import { COACHES } from '@/data/gymData';

export default function CoachesSection() {
  return (
    <section
      id="coaches"
      className="max-w-[1400px] mx-auto px-[clamp(20px,4vw,48px)] py-[clamp(72px,10vw,136px)] border-t border-[rgba(22,21,15,0.18)]"
    >
      <div className="flex items-center gap-4 mb-[clamp(36px,5vw,72px)]">
        <span className="font-mono text-[11px] tracking-[0.14em] text-[#E44E12]">
          05
        </span>
        <span className="font-mono text-[11px] tracking-[0.14em] uppercase text-[#16150F]">
          Coaches &amp; Practitioners
        </span>
        <span className="flex-1 h-px bg-[rgba(22,21,15,0.18)]" aria-hidden="true" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_minmax(0,40ch)] gap-6 items-end mb-[clamp(40px,5vw,64px)]">
        <h2 className="font-serif font-normal text-[clamp(2.1rem,4.6vw,3.9rem)] leading-[1.05] tracking-[-0.015em] text-[#16150F] [text-wrap:balance]">
          People who know
          <br />
          your <em className="italic">name</em>.
        </h2>
        <p className="text-[#6E6A5E]">
          Strength coaches, resident martial arts instructors, and registered
          in-house therapists working under the same roof at Copperfield Mews.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-[rgba(22,21,15,0.18)]">
        {COACHES.map((coach) => (
          <article
            key={coach.id}
            className="py-8 md:pr-8 border-b border-[rgba(22,21,15,0.18)] flex flex-col justify-between gap-5"
          >
            <div>
              <div className="flex items-baseline justify-between gap-4 font-mono text-[11px] tracking-[0.14em] uppercase mb-3">
                <span className="text-[#E44E12]">{coach.indexLabel}</span>
                <span className="text-[#6E6A5E] text-right">{coach.role}</span>
              </div>

              <h3 className="font-serif text-[1.65rem] leading-tight text-[#16150F]">
                {coach.name}
              </h3>

              <p className="font-mono text-[11px] tracking-[0.08em] uppercase text-[#6E6A5E] mt-2">
                {coach.specialties}
              </p>

              <p className="text-[0.95rem] text-[#16150F]/80 leading-relaxed mt-4">
                {coach.bio}
              </p>
            </div>

            <p className="font-mono text-[10.5px] tracking-[0.12em] uppercase text-[#6E6A5E] pt-3 border-t border-[rgba(22,21,15,0.1)]">
              {coach.credentials}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
