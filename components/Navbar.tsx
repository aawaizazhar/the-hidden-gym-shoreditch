'use client';

import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS, SITE_META, VISIT_INFO } from '@/data/gymData';

export default function Navbar() {
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    if (!drawerOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setDrawerOpen(false);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [drawerOpen]);

  return (
    <>
      {/* Non-sticky archival broadsheet metadata strip */}
      <div className="bg-[#F3F1EA] border-b border-[rgba(22,21,15,0.18)]">
        <div className="max-w-[1400px] mx-auto px-[clamp(20px,4vw,48px)] py-2 flex items-center justify-between gap-4 font-mono text-[11px] tracking-[0.14em] uppercase text-[#6E6A5E]">
          <span className="truncate">{SITE_META.locationShort}</span>
          <span className="hidden md:inline whitespace-nowrap">
            {SITE_META.independentTag}
          </span>
          <span className="hidden sm:inline whitespace-nowrap">
            {SITE_META.noFeesTag}
          </span>
        </div>
      </div>

      {/* Sticky 3-zone single-row top navigation bar */}
      <header className="sticky top-0 z-70 bg-[#F3F1EA]/95 backdrop-blur-sm border-b border-[rgba(22,21,15,0.18)]">
        <div className="max-w-[1400px] mx-auto px-[clamp(16px,4vw,48px)] py-3.5 flex items-center justify-between gap-3 sm:gap-6 lg:gap-8">
          {/* Zone 1: Single-line Wordmark */}
          <a
            href="#top"
            className="font-serif font-semibold text-[19px] sm:text-[21px] tracking-[-0.01em] whitespace-nowrap shrink-0 text-[#16150F] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E44E12]"
          >
            {SITE_META.brandName}
            <span className="text-[#E44E12]">*</span>
          </a>

          {/* Zone 2: Concise single-line navigation links */}
          <nav
            aria-label="Primary"
            className="hidden lg:flex items-center gap-7"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="group relative py-1 font-mono text-[11px] tracking-[0.14em] uppercase whitespace-nowrap shrink-0 text-[#16150F] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E44E12]"
              >
                <span className="text-[#E44E12] mr-1.5">{item.num}</span>
                <span>{item.label}</span>
                <span
                  aria-hidden="true"
                  className="absolute left-0 bottom-0 w-full h-px bg-[#16150F] scale-x-0 origin-right transition-transform duration-300 ease-out group-hover:scale-x-100 group-hover:origin-left"
                />
              </a>
            ))}
          </nav>

          {/* Zone 3: Single primary action + mobile menu trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#visit"
              className="hidden sm:inline-flex items-center justify-center min-h-[40px] px-4 py-2 border border-[#16150F] font-mono text-[11px] tracking-[0.14em] uppercase whitespace-nowrap shrink-0 text-[#16150F] hover:bg-[#16150F] hover:text-[#F3F1EA] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E44E12]"
            >
              Free day pass
            </a>
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={drawerOpen}
              aria-controls="mobile-nav-drawer"
              className="lg:hidden inline-flex items-center justify-center min-h-[44px] min-w-[44px] border border-[rgba(22,21,15,0.22)] text-[#16150F] hover:border-[#16150F] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E44E12]"
            >
              <Menu className="w-5 h-5" strokeWidth={1.6} />
            </button>
          </div>
        </div>
      </header>

      {/* Accessible Mobile Navigation Drawer */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-90 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          id="mobile-nav-drawer"
        >
          <div
            className="fixed inset-0 bg-[#16150F]/45 backdrop-blur-[2px]"
            onClick={() => setDrawerOpen(false)}
          />
          <div className="fixed inset-y-0 right-0 w-full max-w-[340px] bg-[#F3F1EA] border-l border-[rgba(22,21,15,0.2)] flex flex-col justify-between p-6 shadow-2xl">
            <div>
              <div className="flex items-center justify-between pb-5 border-b border-[rgba(22,21,15,0.18)]">
                <span className="font-serif font-semibold text-lg text-[#16150F]">
                  {SITE_META.brandName}
                  <span className="text-[#E44E12]">*</span>
                </span>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Close navigation menu"
                  className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] border border-[rgba(22,21,15,0.2)] text-[#16150F] hover:bg-[#16150F] hover:text-[#F3F1EA] transition-colors"
                >
                  <X className="w-5 h-5" strokeWidth={1.6} />
                </button>
              </div>

              <nav aria-label="Mobile" className="mt-6 flex flex-col">
                {NAV_ITEMS.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setDrawerOpen(false)}
                    className="flex items-baseline justify-between py-4 border-b border-[rgba(22,21,15,0.14)] text-[#16150F] hover:text-[#E44E12] transition-colors"
                  >
                    <span className="font-serif text-2xl">{item.label}</span>
                    <span className="font-mono text-[11px] tracking-[0.14em] text-[#E44E12]">
                      {item.num}
                    </span>
                  </a>
                ))}
                <a
                  href="#coaches"
                  onClick={() => setDrawerOpen(false)}
                  className="flex items-baseline justify-between py-4 border-b border-[rgba(22,21,15,0.14)] text-[#16150F] hover:text-[#E44E12] transition-colors"
                >
                  <span className="font-serif text-2xl">Coaches</span>
                  <span className="font-mono text-[11px] tracking-[0.14em] text-[#E44E12]">
                    06
                  </span>
                </a>
                <a
                  href="#faq"
                  onClick={() => setDrawerOpen(false)}
                  className="flex items-baseline justify-between py-4 border-b border-[rgba(22,21,15,0.14)] text-[#16150F] hover:text-[#E44E12] transition-colors"
                >
                  <span className="font-serif text-2xl">Questions</span>
                  <span className="font-mono text-[11px] tracking-[0.14em] text-[#E44E12]">
                    07
                  </span>
                </a>
              </nav>
            </div>

            <div className="pt-6 space-y-4">
              <p className="font-mono text-[11px] leading-relaxed tracking-[0.1em] uppercase text-[#6E6A5E]">
                {VISIT_INFO.addressLines[0]}, {VISIT_INFO.addressLines[1]}
                <br />
                {VISIT_INFO.addressLines[2]}
              </p>
              <a
                href="#visit"
                onClick={() => setDrawerOpen(false)}
                className="flex items-center justify-center w-full min-h-[44px] bg-[#16150F] text-[#F3F1EA] font-mono text-[11px] tracking-[0.14em] uppercase hover:bg-[#E44E12] transition-colors"
              >
                Claim free day pass →
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
