import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <main className="min-h-screen bg-[#F3F1EA] text-[#16150F] flex items-center justify-center px-6 py-16">
      <div className="max-w-[560px] w-full border-t border-b border-[rgba(22,21,15,0.22)] py-10 space-y-6">
        <p className="font-mono text-[11px] tracking-[0.16em] uppercase text-[#E44E12]">
          404 · Page not found
        </p>
        <h1 className="font-serif font-normal text-[clamp(2.2rem,5vw,3.5rem)] leading-[1.06] tracking-[-0.02em]">
          Wrong turn off{' '}
          <em className="italic font-light">Redchurch Street</em>.
        </h1>
        <p className="text-[#6E6A5E] leading-relaxed">
          That page does not exist or has moved. Head back to the main gym
          edition to inspect our timetable, memberships, or free day pass.
        </p>
        <div className="pt-2">
          <Link
            href="/"
            className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 bg-[#16150F] text-[#F3F1EA] font-mono text-[11px] tracking-[0.14em] uppercase hover:bg-[#E44E12] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Return to The Hidden Gym</span>
          </Link>
        </div>
      </div>
    </main>
  );
}
