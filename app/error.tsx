'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { RotateCcw } from 'lucide-react';

interface ErrorBoundaryProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function ErrorBoundary({ error, reset }: ErrorBoundaryProps) {
  useEffect(() => {
    console.error('[AppErrorBoundary]', error);
  }, [error]);

  return (
    <main className="min-h-screen bg-[#F3F1EA] text-[#16150F] flex items-center justify-center px-6 py-16">
      <div className="max-w-[560px] w-full border-t border-b border-[rgba(22,21,15,0.22)] py-10 space-y-6">
        <p className="font-mono text-[11px] tracking-[0.16em] uppercase text-[#E44E12]">
          Something went wrong
        </p>
        <h1 className="font-serif font-normal text-[clamp(2rem,4vw,3rem)] leading-[1.08] tracking-[-0.015em]">
          Even the heaviest rack needs a{' '}
          <em className="italic font-light">reset</em>.
        </h1>
        <p className="text-[#6E6A5E] leading-relaxed">
          We hit an unexpected snag while rendering this page. Try reloading the
          view or return to the front desk.
        </p>
        <div className="flex flex-wrap items-center gap-4 pt-2">
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 bg-[#16150F] text-[#F3F1EA] font-mono text-[11px] tracking-[0.14em] uppercase hover:bg-[#E44E12] transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Try again</span>
          </button>
          <Link
            href="/"
            className="font-mono text-[11px] tracking-[0.14em] uppercase border-b border-[#16150F] pb-1 hover:text-[#E44E12] hover:border-[#E44E12] transition-colors"
          >
            Back to front page
          </Link>
        </div>
      </div>
    </main>
  );
}
