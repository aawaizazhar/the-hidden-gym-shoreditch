'use client';

import { useEffect, useRef, useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import { NAV_ITEMS, SITE_META, VISIT_INFO } from '@/data/gymData';

const TRACKED_SECTIONS = [
  'ethos',
  'training',
  'timetable',
  'memberships',
  'coaches',
  'faq',
  'visit',
];

export default function Navbar() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;

    const elements = TRACKED_SECTIONS.map((id) =>
      document.getElementById(id)
    ).filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(`#${entry.target.id}`);
          }
        }
      },
      { rootMargin: '-30% 0px -55% 0px', threshold: 0 }
    );

    for (const el of elements) {
      observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!drawerOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setDrawerOpen(false);
        menuButtonRef.current?.focus();
        return;
      }

      if (event.key === 'Tab' && drawerRef.current) {
        const focusable = drawerRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [drawerOpen]);

  const closeDrawer = () => {
    setDrawerOpen(false);
    requestAnimationFrame(() => {
      menuButtonRef.current?.focus();
    });
  };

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
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.href;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? 'location' : undefined}
                  className="group relative py-1 font-mono text-[11px] tracking-[0.14em] uppercase whitespace-nowrap shrink-0 text-[#16150F] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E44E12]"
                >
                  <span className="text-[#E44E12] mr-1.5">{item.num}</span>
                  <span>{item.label}</span>
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 bottom-0 w-full h-px transition-transform duration-300 ease-out origin-left ${
                      isActive
                        ? 'bg-[#E44E12] scale-x-100'
                        : 'bg-[#16150F] scale-x-0 origin-right group-hover:scale-x-100 group-hover:origin-left'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Single primary action + mobile menu trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#visit"
              className="hidden sm:inline-flex items-center justify-center min-h-[40px] px-4 py-2 border border-[#16150F] font-mono text-[11px] tracking-[0.14em] uppercase whitespace-nowrap shrink-0 text-[#16150F] hover:bg-[#16150F] hover:text-[#F3F1EA] active:scale-[0.98] transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E44E12]"
            >
              Free day pass
            </a>
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={drawerOpen}
              aria-controls="mobile-nav-drawer"
              className="lg:hidden inline-flex items-center justify-center min-h-[44px] min-w-[44px] border border-[rgba(22,21,15,0.22)] text-[#16150F] hover:border-[#16150F] active:bg-[#16150F] active:text-[#F3F1EA] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E44E12]"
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
            onClick={closeDrawer}
          />
          <div
            ref={drawerRef}
            className="fixed inset-y-0 right-0 w-full max-w-[340px] bg-[#F3F1EA] border-l border-[rgba(22,21,15,0.2)] flex flex-col justify-between p-6 overflow-y-auto shadow-2xl"
          >
            <div>
              <div className="flex items-center justify-between pb-5 border-b border-[rgba(22,21,15,0.18)]">
                <span className="font-serif font-semibold text-lg text-[#16150F]">
                  {SITE_META.brandName}
                  <span className="text-[#E44E12]">*</span>
                </span>
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={closeDrawer}
                  aria-label="Close navigation menu"
                  className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] border border-[rgba(22,21,15,0.2)] text-[#16150F] hover:bg-[#16150F] hover:text-[#F3F1EA] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E44E12]"
                >
                  <X className="w-5 h-5" strokeWidth={1.6} />
                </button>
              </div>

              <nav aria-label="Mobile" className="mt-4 flex flex-col">
                {NAV_ITEMS.map((item) => {
                  const isActive = activeSection === item.href;
                  return (
                    <a
                      key={item.href}
                      href={item.href}
                      onClick={() => setDrawerOpen(false)}
                      aria-current={isActive ? 'location' : undefined}
                      className={`flex items-baseline justify-between py-3.5 border-b border-[rgba(22,21,15,0.14)] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E44E12] ${
                        isActive
                          ? 'text-[#E44E12]'
                          : 'text-[#16150F] hover:text-[#E44E12]'
                      }`}
                    >
                      <span className="font-serif text-2xl">{item.label}</span>
                      <span className="font-mono text-[11px] tracking-[0.14em] text-[#E44E12]">
                        {item.num}
                      </span>
                    </a>
                  );
                })}
                <a
                  href="#coaches"
                  onClick={() => setDrawerOpen(false)}
                  aria-current={
                    activeSection === '#coaches' ? 'location' : undefined
                  }
                  className={`flex items-baseline justify-between py-3.5 border-b border-[rgba(22,21,15,0.14)] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E44E12] ${
                    activeSection === '#coaches'
                      ? 'text-[#E44E12]'
                      : 'text-[#16150F] hover:text-[#E44E12]'
                  }`}
                >
                  <span className="font-serif text-2xl">Coaches</span>
                  <span className="font-mono text-[11px] tracking-[0.14em] text-[#E44E12]">
                    06
                  </span>
                </a>
                <a
                  href="#faq"
                  onClick={() => setDrawerOpen(false)}
                  aria-current={activeSection === '#faq' ? 'location' : undefined}
                  className={`flex items-baseline justify-between py-3.5 border-b border-[rgba(22,21,15,0.14)] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E44E12] ${
                    activeSection === '#faq'
                      ? 'text-[#E44E12]'
                      : 'text-[#16150F] hover:text-[#E44E12]'
                  }`}
                >
                  <span className="font-serif text-2xl">Questions</span>
                  <span className="font-mono text-[11px] tracking-[0.14em] text-[#E44E12]">
                    07
                  </span>
                </a>
              </nav>
            </div>

            <div className="pt-6 space-y-4">
              <div className="space-y-2">
                <p className="font-mono text-[11px] leading-relaxed tracking-[0.1em] uppercase text-[#6E6A5E]">
                  {VISIT_INFO.addressLines[0]}, {VISIT_INFO.addressLines[1]}
                  <br />
                  {VISIT_INFO.addressLines[2]}
                </p>
                <a
                  href={VISIT_INFO.phoneHref}
                  className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.12em] uppercase text-[#16150F] hover:text-[#E44E12] transition-colors tabular-nums focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E44E12]"
                >
                  <Phone className="w-3.5 h-3.5 text-[#E44E12]" />
                  <span>{VISIT_INFO.phoneDisplay}</span>
                </a>
              </div>
              <a
                href="#visit"
                onClick={() => setDrawerOpen(false)}
                className="flex items-center justify-center w-full min-h-[44px] bg-[#16150F] text-[#F3F1EA] font-mono text-[11px] tracking-[0.14em] uppercase hover:bg-[#E44E12] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E44E12]"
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
