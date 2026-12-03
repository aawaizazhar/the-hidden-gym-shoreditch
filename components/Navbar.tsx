'use client';

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from 'react';
import { createPortal } from 'react-dom';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, Phone, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { NAV_ITEMS, SITE_META, VISIT_INFO } from '@/data/gymData';

const TRACKED_SECTIONS: { id: string; route: string }[] = [
  { id: 'ethos', route: '/ethos' },
  { id: 'training', route: '/training' },
  { id: 'timetable', route: '/timetable' },
  { id: 'memberships', route: '/membership' },
  { id: 'trainers', route: '/trainers' },
  { id: 'letters', route: '/letters' },
  { id: 'faq', route: '/questions' },
  { id: 'visit', route: '/contact' },
];

const emptySubscribe = () => () => {};

export default function Navbar() {
  const pathname = usePathname();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [scrollSectionRoute, setScrollSectionRoute] = useState<string>('');
  const prefersReducedMotion = useReducedMotion();
  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;

    const mediaQuery = window.matchMedia('(min-width: 1024px)');
    const handleViewportChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        setDrawerOpen(false);
      }
    };

    mediaQuery.addEventListener('change', handleViewportChange);
    return () => mediaQuery.removeEventListener('change', handleViewportChange);
  }, []);

  useEffect(() => {
    if (pathname !== '/' || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const elements = TRACKED_SECTIONS.map((item) => ({
      route: item.route,
      el: document.getElementById(item.id),
    })).filter(
      (entry): entry is { route: string; el: HTMLElement } => entry.el !== null
    );

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const match = elements.find((item) => item.el === entry.target);
            if (match) {
              setScrollSectionRoute(match.route);
            }
          }
        }
      },
      { rootMargin: '-30% 0px -55% 0px', threshold: 0 }
    );

    for (const item of elements) {
      observer.observe(item.el);
    }

    return () => observer.disconnect();
  }, [pathname]);

  const closeDrawer = useCallback(() => {
    setDrawerOpen(false);
    requestAnimationFrame(() => {
      menuButtonRef.current?.focus({ preventScroll: true });
    });
  }, []);

  useEffect(() => {
    if (!drawerOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    requestAnimationFrame(() => {
      closeButtonRef.current?.focus({ preventScroll: true });
    });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeDrawer();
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
  }, [drawerOpen, closeDrawer]);

  const isRouteActive = (href: string) => {
    if (pathname === '/') {
      return scrollSectionRoute === href;
    }
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const mobileDrawer = isClient
    ? createPortal(
        <AnimatePresence>
          {drawerOpen && (
            <div
              className="fixed inset-0 z-[100] lg:hidden"
              role="dialog"
              aria-modal="true"
              aria-label="Site navigation"
              id="mobile-nav-drawer"
            >
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{
                  duration: prefersReducedMotion ? 0.01 : 0.18,
                  ease: 'easeOut',
                }}
                className="fixed inset-0 bg-[#16150F]/45 backdrop-blur-[2px]"
                onClick={closeDrawer}
              />
              <motion.div
                ref={drawerRef}
                initial={prefersReducedMotion ? false : { x: '100%' }}
                animate={{ x: 0 }}
                exit={prefersReducedMotion ? { opacity: 0 } : { x: '100%' }}
                transition={{
                  duration: prefersReducedMotion ? 0.01 : 0.26,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="fixed inset-y-0 right-0 z-10 w-full max-w-[340px] bg-[#F3F1EA] border-l border-[rgba(22,21,15,0.2)] flex flex-col justify-between p-6 overflow-y-auto shadow-2xl"
              >
                <div>
                  <div className="flex items-center justify-between pb-5 border-b border-[rgba(22,21,15,0.18)]">
                    <Link
                      href="/"
                      onClick={() => setDrawerOpen(false)}
                      className="font-serif font-semibold text-lg text-[#16150F] hover:text-[#E44E12] transition-colors"
                    >
                      {SITE_META.brandName}
                      <span className="text-[#E44E12]">*</span>
                    </Link>
                    <button
                      ref={closeButtonRef}
                      type="button"
                      onClick={closeDrawer}
                      aria-label="Close navigation menu"
                      className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] border border-[rgba(22,21,15,0.2)] text-[#16150F] hover:bg-[#16150F] hover:text-[#F3F1EA] active:scale-[0.96] transition-[color,background-color,border-color,transform] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E44E12]"
                    >
                      <X
                        className="w-5 h-5 pointer-events-none"
                        strokeWidth={1.6}
                        aria-hidden="true"
                      />
                    </button>
                  </div>

                  <nav aria-label="Mobile" className="mt-4 flex flex-col">
                    {NAV_ITEMS.map((item) => {
                      const isActive = isRouteActive(item.href);
                      return (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={() => setDrawerOpen(false)}
                          aria-current={isActive ? 'page' : undefined}
                          className={`group flex items-baseline justify-between py-3.5 border-b border-[rgba(22,21,15,0.14)] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E44E12] ${
                            isActive
                              ? 'text-[#E44E12]'
                              : 'text-[#16150F] hover:text-[#E44E12]'
                          }`}
                        >
                          <span className="font-serif text-2xl inline-block transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1 motion-reduce:transition-none">
                            {item.label}
                          </span>
                          <span className="font-mono text-[11px] tracking-[0.14em] text-[#E44E12]">
                            {item.num}
                          </span>
                        </Link>
                      );
                    })}
                    <Link
                      href="/letters"
                      onClick={() => setDrawerOpen(false)}
                      aria-current={
                        isRouteActive('/letters') ? 'page' : undefined
                      }
                      className={`group flex items-baseline justify-between py-3.5 border-b border-[rgba(22,21,15,0.14)] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E44E12] ${
                        isRouteActive('/letters')
                          ? 'text-[#E44E12]'
                          : 'text-[#16150F] hover:text-[#E44E12]'
                      }`}
                    >
                      <span className="font-serif text-2xl inline-block transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1 motion-reduce:transition-none">
                        Letters
                      </span>
                      <span className="font-mono text-[11px] tracking-[0.14em] text-[#E44E12]">
                        06
                      </span>
                    </Link>
                    <Link
                      href="/questions"
                      onClick={() => setDrawerOpen(false)}
                      aria-current={
                        isRouteActive('/questions') ? 'page' : undefined
                      }
                      className={`group flex items-baseline justify-between py-3.5 border-b border-[rgba(22,21,15,0.14)] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E44E12] ${
                        isRouteActive('/questions')
                          ? 'text-[#E44E12]'
                          : 'text-[#16150F] hover:text-[#E44E12]'
                      }`}
                    >
                      <span className="font-serif text-2xl inline-block transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1 motion-reduce:transition-none">
                        Questions
                      </span>
                      <span className="font-mono text-[11px] tracking-[0.14em] text-[#E44E12]">
                        07
                      </span>
                    </Link>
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
                      className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.12em] uppercase text-[#16150F] hover:text-[#E44E12] transition-colors duration-200 tabular-nums focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E44E12]"
                    >
                      <Phone
                        className="w-3.5 h-3.5 text-[#E44E12]"
                        aria-hidden="true"
                      />
                      <span>{VISIT_INFO.phoneDisplay}</span>
                    </a>
                  </div>
                  <Link
                    href="/contact"
                    onClick={() => setDrawerOpen(false)}
                    className="flex items-center justify-center w-full min-h-[44px] bg-[#16150F] text-[#F3F1EA] font-mono text-[11px] tracking-[0.14em] uppercase hover:bg-[#E44E12] active:scale-[0.985] transition-[color,background-color,transform] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E44E12]"
                  >
                    Claim free day pass →
                  </Link>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>,
        document.body
      )
    : null;

  return (
    <>
      {/* Non-sticky archival broadsheet metadata strip */}
      <div
        id="top"
        className="bg-[#F3F1EA] border-b border-[rgba(22,21,15,0.18)]"
      >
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
      <header className="sticky top-0 z-40 bg-[#F3F1EA]/95 backdrop-blur-sm border-b border-[rgba(22,21,15,0.18)]">
        <div className="max-w-[1400px] mx-auto px-[clamp(16px,4vw,48px)] py-3 sm:py-3.5 flex items-center justify-between gap-2 sm:gap-6 lg:gap-8">
          {/* Zone 1: Single-line Wordmark */}
          <Link
            href="/"
            className="font-serif font-semibold text-[17px] sm:text-[21px] tracking-[-0.01em] whitespace-nowrap shrink-0 text-[#16150F] hover:opacity-80 transition-opacity duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E44E12]"
          >
            {SITE_META.brandName}
            <span className="text-[#E44E12]">*</span>
          </Link>

          {/* Zone 2: Concise single-line navigation links */}
          <nav
            aria-label="Primary"
            className="hidden lg:flex items-center gap-7"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = isRouteActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? 'page' : undefined}
                  className="group relative py-1 font-mono text-[11px] tracking-[0.14em] uppercase whitespace-nowrap shrink-0 text-[#16150F] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E44E12]"
                >
                  <span className="text-[#E44E12] mr-1.5">{item.num}</span>
                  <span>{item.label}</span>
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 bottom-0 w-full h-px transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] origin-left motion-reduce:transition-none ${
                      isActive
                        ? 'bg-[#E44E12] scale-x-100'
                        : 'bg-[#16150F] scale-x-0 origin-right group-hover:scale-x-100 group-hover:origin-left'
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          {/* Zone 3: Single primary action + mobile menu trigger */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <Link
              href="/contact"
              aria-current={isRouteActive('/contact') ? 'page' : undefined}
              className="inline-flex items-center justify-center min-h-[40px] px-2.5 sm:px-4 py-1.5 sm:py-2 bg-[#16150F] text-[#F3F1EA] sm:bg-transparent sm:text-[#16150F] border border-[#16150F] font-mono text-[10px] sm:text-[11px] tracking-[0.12em] sm:tracking-[0.14em] uppercase whitespace-nowrap shrink-0 hover:bg-[#E44E12] hover:border-[#E44E12] hover:text-[#F3F1EA] active:scale-[0.98] transition-[color,background-color,border-color,transform] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E44E12]"
            >
              <span className="sm:hidden">Free pass</span>
              <span className="hidden sm:inline">Free day pass</span>
            </Link>
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setDrawerOpen((prev) => !prev)}
              aria-label={
                drawerOpen ? 'Close navigation menu' : 'Open navigation menu'
              }
              aria-expanded={drawerOpen}
              aria-controls="mobile-nav-drawer"
              className="lg:hidden relative z-10 inline-flex items-center justify-center min-h-[44px] min-w-[44px] border border-[rgba(22,21,15,0.22)] text-[#16150F] hover:border-[#16150F] active:scale-[0.96] active:bg-[#16150F] active:text-[#F3F1EA] transition-[color,background-color,border-color,transform] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E44E12]"
            >
              {drawerOpen ? (
                <X
                  className="w-5 h-5 pointer-events-none"
                  strokeWidth={1.6}
                  aria-hidden="true"
                />
              ) : (
                <Menu
                  className="w-5 h-5 pointer-events-none"
                  strokeWidth={1.6}
                  aria-hidden="true"
                />
              )}
            </button>
          </div>
        </div>
      </header>

      {mobileDrawer}
    </>
  );
}
