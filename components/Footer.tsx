import Link from 'next/link';
import RevealOnScroll from '@/components/RevealOnScroll';
import { SITE_META, VISIT_INFO } from '@/data/gymData';

export default function Footer() {
  return (
    <footer className="border-t border-[rgba(22,21,15,0.18)] pt-[clamp(56px,7vw,96px)] pb-8">
      <div className="max-w-[1400px] mx-auto px-[clamp(20px,4vw,48px)]">
        <RevealOnScroll>
          <Link
            href="/"
            className="inline-block font-serif font-normal text-[clamp(2.25rem,10vw,9.5rem)] leading-[0.98] tracking-[-0.02em] text-[#16150F] hover:opacity-85 transition-opacity"
          >
            {SITE_META.brandName}
            <span className="text-[#E44E12]">*</span>
          </Link>
          <p className="font-mono text-[11px] tracking-[0.14em] uppercase text-[#6E6A5E] mt-3.5 mb-[clamp(40px,5vw,72px)]">
            *not so hidden anymore.
          </p>
        </RevealOnScroll>

        <RevealOnScroll
          delayMs={60}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pb-[clamp(40px,5vw,64px)]"
        >
          <div>
            <h4 className="font-mono text-[10.5px] tracking-[0.16em] uppercase text-[#6E6A5E] mb-4">
              Explore
            </h4>
            <div className="flex flex-col space-y-1">
              <Link
                href="/ethos"
                className="text-[0.95rem] leading-[2] text-[#6E6A5E] w-fit border-b border-transparent hover:text-[#E44E12] hover:border-[#E44E12] transition-[color,border-color] duration-200"
              >
                Ethos
              </Link>
              <Link
                href="/training"
                className="text-[0.95rem] leading-[2] text-[#6E6A5E] w-fit border-b border-transparent hover:text-[#E44E12] hover:border-[#E44E12] transition-[color,border-color] duration-200"
              >
                Training
              </Link>
              <Link
                href="/timetable"
                className="text-[0.95rem] leading-[2] text-[#6E6A5E] w-fit border-b border-transparent hover:text-[#E44E12] hover:border-[#E44E12] transition-[color,border-color] duration-200"
              >
                Timetable
              </Link>
              <Link
                href="/membership"
                className="text-[0.95rem] leading-[2] text-[#6E6A5E] w-fit border-b border-transparent hover:text-[#E44E12] hover:border-[#E44E12] transition-[color,border-color] duration-200"
              >
                Memberships
              </Link>
              <Link
                href="/trainers"
                className="text-[0.95rem] leading-[2] text-[#6E6A5E] w-fit border-b border-transparent hover:text-[#E44E12] hover:border-[#E44E12] transition-[color,border-color] duration-200"
              >
                Trainers
              </Link>
              <Link
                href="/letters"
                className="text-[0.95rem] leading-[2] text-[#6E6A5E] w-fit border-b border-transparent hover:text-[#E44E12] hover:border-[#E44E12] transition-[color,border-color] duration-200"
              >
                Letters
              </Link>
              <Link
                href="/contact"
                className="text-[0.95rem] leading-[2] text-[#6E6A5E] w-fit border-b border-transparent hover:text-[#E44E12] hover:border-[#E44E12] transition-[color,border-color] duration-200"
              >
                Visit &amp; Contact
              </Link>
            </div>
          </div>

          <div>
            <h4 className="font-mono text-[10.5px] tracking-[0.16em] uppercase text-[#6E6A5E] mb-4">
              Training
            </h4>
            <div className="flex flex-col space-y-1">
              <Link
                href="/training/strength-floor"
                className="text-[0.95rem] leading-[2] text-[#6E6A5E] w-fit border-b border-transparent hover:text-[#E44E12] hover:border-[#E44E12] transition-[color,border-color] duration-200"
              >
                Strength floor
              </Link>
              <Link
                href="/training/classes"
                className="text-[0.95rem] leading-[2] text-[#6E6A5E] w-fit border-b border-transparent hover:text-[#E44E12] hover:border-[#E44E12] transition-[color,border-color] duration-200"
              >
                Classes
              </Link>
              <Link
                href="/training/martial-arts"
                className="text-[0.95rem] leading-[2] text-[#6E6A5E] w-fit border-b border-transparent hover:text-[#E44E12] hover:border-[#E44E12] transition-[color,border-color] duration-200"
              >
                Martial arts
              </Link>
              <Link
                href="/training/personal-training"
                className="text-[0.95rem] leading-[2] text-[#6E6A5E] w-fit border-b border-transparent hover:text-[#E44E12] hover:border-[#E44E12] transition-[color,border-color] duration-200"
              >
                Personal training
              </Link>
              <Link
                href="/training/therapies"
                className="text-[0.95rem] leading-[2] text-[#6E6A5E] w-fit border-b border-transparent hover:text-[#E44E12] hover:border-[#E44E12] transition-[color,border-color] duration-200"
              >
                Therapies
              </Link>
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
                className="text-[0.95rem] leading-[2] text-[#6E6A5E] w-fit border-b border-transparent hover:text-[#E44E12] hover:border-[#E44E12] transition-[color,border-color] duration-200 tabular-nums"
              >
                {VISIT_INFO.phoneDisplay}
              </a>
              <a
                href={VISIT_INFO.emailHref}
                className="text-[0.95rem] leading-[2] text-[#6E6A5E] w-fit border-b border-transparent hover:text-[#E44E12] hover:border-[#E44E12] transition-[color,border-color] duration-200"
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
              <Link
                href="/contact"
                className="text-[0.95rem] leading-[2] text-[#6E6A5E] w-fit border-b border-transparent hover:text-[#E44E12] hover:border-[#E44E12] transition-[color,border-color] duration-200"
              >
                Copperfield Mews Reception
              </Link>
              <Link
                href="/questions"
                className="text-[0.95rem] leading-[2] text-[#6E6A5E] w-fit border-b border-transparent hover:text-[#E44E12] hover:border-[#E44E12] transition-[color,border-color] duration-200"
              >
                The Small Print (FAQ)
              </Link>
              <Link
                href="/membership"
                className="text-[0.95rem] leading-[2] text-[#6E6A5E] w-fit border-b border-transparent hover:text-[#E44E12] hover:border-[#E44E12] transition-[color,border-color] duration-200"
              >
                Monthly Ledger
              </Link>
            </div>
          </div>
        </RevealOnScroll>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[rgba(22,21,15,0.18)] pt-5 font-mono text-[11px] tracking-[0.14em] uppercase text-[#6E6A5E]">
          <span>© 2026 The Hidden Gym · Made in E2</span>
          <span>No contracts. No hidden fees.</span>
          <a
            href="#top"
            className="group inline-flex items-center gap-1.5 text-[#16150F] hover:text-[#E44E12] transition-colors duration-200"
          >
            <span>Back to top</span>
            <span
              aria-hidden="true"
              className="inline-block transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-0.5 motion-reduce:transition-none"
            >
              ↑
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}
