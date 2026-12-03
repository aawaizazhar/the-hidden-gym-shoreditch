export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) {
    return false;
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function scrollToSection(id: string, focusElementId?: string): void {
  if (typeof document === 'undefined') return;
  const target = document.getElementById(id);
  if (!target) return;

  const reduced = prefersReducedMotion();
  target.scrollIntoView({
    behavior: reduced ? 'auto' : 'smooth',
  });

  if (focusElementId) {
    const delay = reduced ? 20 : 480;
    window.setTimeout(() => {
      const focusEl = document.getElementById(focusElementId);
      focusEl?.focus({ preventScroll: true });
    }, delay);
  }
}
