import type { ReactNode } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

export const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface MaskedTextRevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: 'div' | 'span' | 'h1' | 'h2' | 'h3';
}

export function MaskedTextReveal({
  children,
  delay = 0,
  className = '',
  as = 'div',
}: MaskedTextRevealProps) {
  const prefersReduced = useReducedMotion();
  const MotionTag = motion[as];

  return (
    <motion.span
      className="block overflow-hidden"
      initial={prefersReduced ? 'visible' : 'hidden'}
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
    >
      <MotionTag
        className={`block ${className}`}
        variants={{
          hidden: prefersReduced
            ? { y: '0%', opacity: 1 }
            : { y: '105%', opacity: 0.01 },
          visible: {
            y: '0%',
            opacity: 1,
            transition: {
              duration: prefersReduced ? 0 : 0.85,
              delay: prefersReduced ? 0 : delay,
              ease: EDITORIAL_EASE,
            },
          },
        }}
      >
        {children}
      </MotionTag>
    </motion.span>
  );
}

interface RevealProps {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}

export function EditorialReveal({
  children,
  delay = 0,
  y = 28,
  className = '',
}: RevealProps) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y }}
      whileInView={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{
        duration: prefersReduced ? 0 : 0.78,
        delay: prefersReduced ? 0 : delay,
        ease: EDITORIAL_EASE,
      }}
    >
      {children}
    </motion.div>
  );
}

interface ImageRevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

export function EditorialImageReveal({
  children,
  delay = 0,
  className = '',
}: ImageRevealProps) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      className={`overflow-hidden ${className}`}
      initial={
        prefersReduced
          ? { opacity: 1 }
          : { clipPath: 'inset(10% 0% 0% 0%)', opacity: 0.35 }
      }
      whileInView={
        prefersReduced
          ? { opacity: 1 }
          : { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }
      }
      viewport={{ once: true, amount: 0.14 }}
      transition={{
        duration: prefersReduced ? 0 : 0.95,
        delay: prefersReduced ? 0 : delay,
        ease: EDITORIAL_EASE,
      }}
    >
      <motion.div
        className="h-full w-full"
        initial={prefersReduced ? { scale: 1 } : { scale: 1.07 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, amount: 0.14 }}
        transition={{
          duration: prefersReduced ? 0 : 1.15,
          delay: prefersReduced ? 0 : delay,
          ease: EDITORIAL_EASE,
        }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

interface ParallaxFrameProps {
  children: ReactNode;
  offset?: number;
  className?: string;
}

export function ParallaxFrame({
  children,
  offset = 36,
  className = '',
}: ParallaxFrameProps) {
  const prefersReduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-offset, offset]);

  return (
    <div ref={ref} className={`relative ${className}`}>
      <motion.div style={prefersReduced ? undefined : { y }} className="h-full w-full">
        {children}
      </motion.div>
    </div>
  );
}
