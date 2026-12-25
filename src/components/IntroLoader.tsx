import { useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { BRAND } from '../data/cafeData';
import { EDITORIAL_EASE } from './ui/MotionPrimitives';

interface IntroLoaderProps {
  onComplete: () => void;
}

export function IntroLoader({ onComplete }: IntroLoaderProps) {
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced) {
      onComplete();
      return;
    }
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const timer = window.setTimeout(() => {
      document.body.style.overflow = prevOverflow;
      onComplete();
    }, 950);

    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = prevOverflow;
    };
  }, [onComplete, prefersReduced]);

  if (prefersReduced) return null;

  return (
    <motion.div
      aria-hidden="true"
      initial={{ y: '0%' }}
      exit={{
        y: '-100%',
        transition: { duration: 0.72, ease: [0.76, 0, 0.24, 1] },
      }}
      className="fixed inset-0 z-[80] flex flex-col items-center justify-center bg-espresso-dark text-cream"
    >
      <div className="flex flex-col items-center gap-5">
        {/* Crisp double-bean mark */}
        <motion.svg
          viewBox="0 0 36 28"
          fill="none"
          initial={{ scale: 0.7, opacity: 0, rotate: -14 }}
          animate={{ scale: 1, opacity: 1, rotate: 0 }}
          transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
          className="h-10 w-13"
        >
          <ellipse
            cx="13"
            cy="14.5"
            rx="8.5"
            ry="11"
            transform="rotate(-18 13 14.5)"
            fill="#E99454"
          />
          <path
            d="M11 5.5C13.5 10.5 12 16 15 23.5"
            stroke="#4B1D0D"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <ellipse
            cx="23.5"
            cy="14"
            rx="8.2"
            ry="10.5"
            transform="rotate(20 23.5 14)"
            fill="#F7F0E5"
          />
          <path
            d="M25.2 5.2C22.4 10.2 24.4 15.6 21.2 22.8"
            stroke="#4B1D0D"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </motion.svg>

        {/* Wordmark masked rise */}
        <div className="overflow-hidden">
          <motion.span
            initial={{ y: '105%' }}
            animate={{ y: '0%' }}
            transition={{ duration: 0.5, delay: 0.1, ease: EDITORIAL_EASE }}
            className="font-display block text-5xl tracking-[0.06em] text-cream sm:text-6xl"
          >
            {BRAND.name}
          </motion.span>
        </div>

        {/* Hairline loading fill */}
        <div className="mt-1 h-[2px] w-40 overflow-hidden rounded-full bg-cream/15">
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.78, delay: 0.08, ease: [0.65, 0, 0.35, 1] }}
            className="h-full w-full origin-left bg-warm-orange"
          />
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="text-[10.5px] font-medium tracking-[0.24em] text-cream/55 uppercase"
        >
          {BRAND.neighborhood} &middot; {BRAND.city}
        </motion.p>
      </div>
    </motion.div>
  );
}
