'use client';

import { useEffect, useId, useRef } from 'react';
import { AlertTriangle, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';

interface ConfirmDialogProps {
  open: boolean;
  title: string;
  description: string;
  confirmLabel: string;
  cancelLabel?: string;
  onConfirm: () => void;
  onCancel: () => void;
}

export default function ConfirmDialog({
  open,
  title,
  description,
  confirmLabel,
  cancelLabel = 'Keep it',
  onConfirm,
  onCancel,
}: ConfirmDialogProps) {
  const titleId = useId();
  const descId = useId();
  const dialogRef = useRef<HTMLDivElement>(null);
  const cancelBtnRef = useRef<HTMLButtonElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!open) return;

    const previousFocused = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    requestAnimationFrame(() => {
      cancelBtnRef.current?.focus({ preventScroll: true });
    });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onCancel();
        return;
      }

      if (event.key === 'Tab' && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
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
      previousFocused?.focus?.({ preventScroll: true });
    };
  }, [open, onCancel]);

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-[95] flex items-center justify-center p-4"
          role="alertdialog"
          aria-modal="true"
          aria-labelledby={titleId}
          aria-describedby={descId}
        >
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{
              duration: prefersReducedMotion ? 0.01 : 0.18,
              ease: 'easeOut',
            }}
            className="fixed inset-0 bg-[#16150F]/55 backdrop-blur-[2px]"
            onClick={onCancel}
          />

          <motion.div
            ref={dialogRef}
            initial={
              prefersReducedMotion
                ? false
                : { opacity: 0, scale: 0.96, y: 6 }
            }
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.97, y: 4 }
            }
            transition={{
              duration: prefersReducedMotion ? 0.01 : 0.2,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="relative z-10 w-full max-w-[440px] bg-[#F3F1EA] text-[#16150F] border border-[#16150F] p-6 sm:p-7 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-[rgba(22,21,15,0.18)]">
              <div className="flex items-center gap-2 font-mono text-[11px] tracking-[0.14em] uppercase text-[#E44E12]">
                <AlertTriangle className="w-4 h-4 shrink-0" strokeWidth={1.7} />
                <span>Confirm action</span>
              </div>
              <button
                type="button"
                onClick={onCancel}
                aria-label="Close confirmation dialog"
                className="inline-flex items-center justify-center min-h-[36px] min-w-[36px] border border-[rgba(22,21,15,0.2)] text-[#16150F] hover:bg-[#16150F] hover:text-[#F3F1EA] active:scale-[0.96] transition-[color,background-color,transform] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E44E12]"
              >
                <X className="w-4 h-4" strokeWidth={1.6} />
              </button>
            </div>

            <h3
              id={titleId}
              className="font-serif text-[1.65rem] leading-tight text-[#16150F] mt-5"
            >
              {title}
            </h3>
            <p
              id={descId}
              className="mt-2.5 text-[0.95rem] text-[#6E6A5E] leading-relaxed"
            >
              {description}
            </p>

            <div className="mt-6 pt-4 border-t border-[rgba(22,21,15,0.15)] flex flex-col-reverse sm:flex-row sm:justify-end gap-3">
              <button
                ref={cancelBtnRef}
                type="button"
                onClick={onCancel}
                className="inline-flex items-center justify-center min-h-[42px] px-4 py-2 border border-[#16150F] text-[#16150F] font-mono text-[11px] tracking-[0.14em] uppercase hover:bg-[#16150F] hover:text-[#F3F1EA] active:scale-[0.98] transition-[color,background-color,transform] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E44E12]"
              >
                {cancelLabel}
              </button>
              <button
                type="button"
                onClick={onConfirm}
                className="inline-flex items-center justify-center min-h-[42px] px-5 py-2 bg-[#E44E12] text-[#F3F1EA] font-mono text-[11px] tracking-[0.14em] uppercase hover:bg-[#16150F] active:scale-[0.98] transition-[color,background-color,transform] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E44E12]"
              >
                {confirmLabel}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
