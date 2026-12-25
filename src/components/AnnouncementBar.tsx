import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { X } from 'lucide-react';
import { BRAND } from '../data/cafeData';
import { EDITORIAL_EASE } from './ui/MotionPrimitives';

interface AnnouncementBarProps {
  visible: boolean;
  onDismiss: () => void;
}

export function AnnouncementBar({ visible, onDismiss }: AnnouncementBarProps) {
  const prefersReduced = useReducedMotion();

  return (
    <AnimatePresence initial={false}>
      {visible && (
        <motion.div
          role="region"
          aria-label="Promotional announcement"
          initial={prefersReduced ? { opacity: 1 } : { height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={prefersReduced ? { opacity: 0 } : { height: 0, opacity: 0 }}
          transition={{ duration: prefersReduced ? 0 : 0.35, ease: EDITORIAL_EASE }}
          className="relative z-50 overflow-hidden bg-espresso-dark text-cream"
        >
          <div className="mx-auto flex items-center justify-between gap-3 px-4 py-2.5 sm:px-7">
            <div className="hidden w-6 sm:block" aria-hidden="true" />
            <p className="flex flex-1 flex-wrap items-center justify-center gap-x-2 gap-y-0.5 text-center text-[11px] font-medium tracking-[0.04em] text-cream/92 sm:text-[12px]">
              <span
                className="inline-block h-1.5 w-1.5 rounded-full bg-warm-orange"
                aria-hidden="true"
              />
              <span>{BRAND.announcement}</span>
              <span className="text-cream/40" aria-hidden="true">
                —
              </span>
              <a
                href="#menu"
                className="font-semibold text-warm-orange underline decoration-warm-orange/50 underline-offset-4 transition-colors hover:text-cream hover:decoration-cream"
              >
                {BRAND.announcementCta}
              </a>
            </p>
            <button
              type="button"
              onClick={onDismiss}
              aria-label="Dismiss announcement"
              className="flex h-6 w-6 shrink-0 cursor-pointer items-center justify-center rounded-full text-cream/70 transition-colors hover:bg-cream/12 hover:text-cream"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
