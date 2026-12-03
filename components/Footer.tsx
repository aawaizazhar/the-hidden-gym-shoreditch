import { SITE_META, VISIT_INFO } from '@/data/gymData';

export default function Footer() {
  return (
    <footer className="border-t border-[rgba(22,21,15,0.18)] pt-[clamp(56px,7vw,96px)] pb-8">
      <div className="max-w-[1400px] mx-auto px-[clamp(20px,4vw,48px)]">
        <p className="font-serif font-normal text-[clamp(2.25rem,10vw,9.5rem)] leading-[0.98] tracking-[-0.02em] text-[#16150F]">
          {SITE_META.brandName}
          <span className="text-[#E44E12]">*</span>
        </p>
        <p className="font-mono text-[11px] tracking-[0.14em] uppercase text-[#6E6A5E] mt-3.5 mb-[clamp(40px,5vw,72px)]">
          *not so hidden anymore.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pb-[clamp(40px,5vw,64px)]">
          <div>
            <h4 className="font-mono text-[10.5px] tracking-[0.16em] uppercase text-[#6E6A5E] mb-4">
              Explore
            </h4>
            <div className="flex flex-col space-y-1">
              <a
                href="#ethos"
                className="text-[0.95rem] leading-[2] text-[#6E6A5E] w-fit border-b border-transparent hover:text-[#E44E12] hover:border-[#E44E12] transition-colors"
              >
                Ethos
              </a>
              <a
                href="#training"
                className="text-[0.95rem] leading-[2] text-[#6E6A5E] w-fit border-b border-transparent hover:text-[#E44E12] hover:border-[#E44E12] transition-colors"
              >
                Training
              </a>
              <a
                href="#timetable"
                className="text-[0.95rem] leading-[2] text-[#6E6A5E] w-fit border-b border-transparent hover:text-[#E44E12] hover:border-[#E44E12] transition-colors"
              >
                Timetable
              </a>
              <a
                href="#memberships"
                className="text-[0.95rem] leading-[2] text-[#6E6A5E] w-fit border-b border-transparent hover:text-[#E44E12] hover:border-[#E44E12] transition-colors"
              >
                Memberships
              </a>
              <a
                href="#coaches"
                className="text-[0.95rem] leading-[2] text-[#6E6A5E] w-fit border-b border-transparent hover:text-[#E44E12] hover:border-[#E44E12] transition-colors"
              >
                Coaches
              </a>
              <a
                href="#letters"
                className="text-[0.95rem] leading-[2] text-[#6E6A5E] w-fit border-b border-transparent hover:text-[#E44E12] hover:border-[#E44E12] transition-colors"
              >
                Letters
              </a>
              <a
                href="#visit"
                className="text-[0.95rem] leading-[2] text-[#6E6A5E] w-fit border-b border-transparent hover:text-[#E44E12] hover:border-[#E44E12] transition-colors"
              >
                Visit
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-mono text-[10.5px] tracking-[0.16em] uppercase text-[#6E6A5E] mb-4">
              Training
            </h4>
            <div className="flex flex-col space-y-1">
              <a
                href="#training"
                className="text-[0.95rem] leading-[2] text-[#6E6A5E] w-fit border-b border-transparent hover:text-[#E44E12] hover:border-[#E44E12] transition-colors"
              >
                Strength floor
              </a>
              <a
                href="#timetable"
                className="text-[0.95rem] leading-[2] text-[#6E6A5E] w-fit border-b border-transparent hover:text-[#E44E12] hover:border-[#E44E12] transition-colors"
              >
                Classes
              </a>
              <a
                href="#training"
                className="text-[0.95rem] leading-[2] text-[#6E6A5E] w-fit border-b border-transparent hover:text-[#E44E12] hover:border-[#E44E12] transition-colors"
              >
                Martial arts
              </a>
              <a
                href="#training"
                className="text-[0.95rem] leading-[2] text-[#6E6A5E] w-fit border-b border-transparent hover:text-[#E44E12] hover:border-[#E44E12] transition-colors"
              >
                Personal training
              </a>
              <a
                href="#training"
                className="text-[0.95rem] leading-[2] text-[#6E6A5E] w-fit border-b border-transparent hover:text-[#E44E12] hover:border-[#E44E12] transition-colors"
              >
                Therapies
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-mono text-[10.5px] tracking-[0.16em] uppercase text-[#6E6A5E] mb-4">
              Contact
            </h4>
            <p className="text-[0.95rem] leading-[2] text-[#6E6A5E]">
              {VISIT_INFO.addressLines[0]}, {VISIT_INFO.addressLines[1]}
              <br />
              {VISIT_INFO.addressLines[2]}
            </p>
            <div className="flex flex-col space-y-1 mt-1">
              <a
                href={VISIT_INFO.phoneHref}
                className="text-[0.95rem] leading-[2] text-[#6E6A5E] w-fit border-b border-transparent hover:text-[#E44E12] hover:border-[#E44E12] transition-colors tabular-nums"
              >
                {VISIT_INFO.phoneDisplay}
              </a>
              <a
                href={VISIT_INFO.emailHref}
                className="text-[0.95rem] leading-[2] text-[#6E6A5E] w-fit border-b border-transparent hover:text-[#E44E12] hover:border-[#E44E12] transition-colors"
              >
                {VISIT_INFO.emailDisplay}
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-mono text-[10.5px] tracking-[0.16em] uppercase text-[#6E6A5E] mb-4">
              Elsewhere
            </h4>
            <div className="flex flex-col space-y-1">
              <a
                href="#visit"
                className="text-[0.95rem] leading-[2] text-[#6E6A5E] w-fit border-b border-transparent hover:text-[#E44E12] hover:border-[#E44E12] transition-colors"
              >
                Copperfield Mews Reception
              </a>
              <a
                href="#faq"
                className="text-[0.95rem] leading-[2] text-[#6E6A5E] w-fit border-b border-transparent hover:text-[#E44E12] hover:border-[#E44E12] transition-colors"
              >
                The Small Print (FAQ)
              </a>
              <a
                href="#memberships"
                className="text-[0.95rem] leading-[2] text-[#6E6A5E] w-fit border-b border-transparent hover:text-[#E44E12] hover:border-[#E44E12] transition-colors"
              >
                Monthly Ledger
              </a>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[rgba(22,21,15,0.18)] pt-5 font-mono text-[11px] tracking-[0.14em] uppercase text-[#6E6A5E]">
          <span>© 2026 The Hidden Gym · Made in E2</span>
          <span>No contracts. No hidden fees.</span>
          <a
            href="#top"
            className="text-[#16150F] hover:text-[#E44E12] transition-colors"
          >
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
