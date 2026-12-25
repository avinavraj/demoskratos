import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Menu, X } from 'lucide-react';
import { BRAND, NAV_ITEMS } from '../data/cafeData';
import { EDITORIAL_EASE } from './ui/MotionPrimitives';

interface NavbarProps {
  onOpenOrderPreview: () => void;
  previewCount: number;
}

const LEFT_NAV = NAV_ITEMS.filter((item) => item.href !== '#gallery');

function BrandBeanMark({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 36 28"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <ellipse
        cx="13"
        cy="14.5"
        rx="8.5"
        ry="11"
        transform="rotate(-18 13 14.5)"
        fill="#C65B32"
      />
      <path
        d="M11 5.5C13.5 10.5 12 16 15 23.5"
        stroke="#F7F0E5"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <ellipse
        cx="23.5"
        cy="14"
        rx="8.2"
        ry="10.5"
        transform="rotate(20 23.5 14)"
        fill="#6A2B14"
      />
      <path
        d="M25.2 5.2C22.4 10.2 24.4 15.6 21.2 22.8"
        stroke="#F7F0E5"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Navbar({ onOpenOrderPreview, previewCount }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [floating, setFloating] = useState(false);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setFloating(window.scrollY > 120);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  const navContent = (isCompact = false) => (
    <div
      className={`mx-auto flex items-center justify-between gap-3 lg:grid lg:grid-cols-3 ${
        isCompact
          ? 'h-14 px-3 sm:h-15 sm:px-5 lg:px-6'
          : 'h-16 px-4 sm:h-18 sm:px-7 lg:px-10'
      }`}
    >
      {/* Left Navigation Links (Desktop) / Mobile Hamburger */}
      <div className="flex items-center justify-self-start">
        <nav
          aria-label={isCompact ? 'Floating navigation' : 'Primary navigation'}
          className="hidden items-center gap-5 lg:flex xl:gap-7"
        >
          {LEFT_NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[12.5px] font-medium tracking-[0.02em] text-espresso/85 whitespace-nowrap transition-colors hover:text-burnt"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => setMobileOpen(true)}
          aria-label="Open navigation menu"
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-espresso/20 text-espresso transition-colors hover:bg-espresso hover:text-cream sm:h-10 sm:w-10 lg:hidden"
        >
          <Menu className="h-4 w-4 sm:h-4.5 sm:w-4.5" aria-hidden="true" />
        </button>
      </div>

      {/* Centered Brand Logo Mark + Condensed Wordmark */}
      <a
        href="#top"
        className="group flex items-center justify-center justify-self-center gap-1.5 text-espresso transition-transform duration-300 hover:scale-[1.03] sm:gap-2"
        aria-label={`${BRAND.name} Home`}
      >
        <BrandBeanMark className="h-5 w-7 shrink-0 sm:h-6 sm:w-8" />
        <span className="font-display text-lg tracking-tight text-charcoal whitespace-nowrap sm:text-2xl">
          {BRAND.name}
        </span>
      </a>

      {/* Right Burnt-Orange Pill CTA */}
      <div className="flex items-center justify-end justify-self-end">
        <button
          type="button"
          onClick={onOpenOrderPreview}
          className="group inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-orange-cta px-3.5 py-2 text-[10px] font-semibold tracking-[0.08em] text-white uppercase shadow-[0_8px_20px_rgba(198,91,50,0.28)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-espresso sm:gap-2 sm:px-5 sm:py-2.5 sm:text-[11px]"
        >
          <span className="whitespace-nowrap">Order</span>
          <span className="hidden whitespace-nowrap sm:inline">Now</span>
          {previewCount > 0 ? (
            <span className="inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-white px-1 text-[9.5px] font-bold text-espresso sm:h-4.5 sm:min-w-4.5 sm:text-[10px]">
              {previewCount}
            </span>
          ) : (
            <ArrowRight
              className="hidden h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 sm:inline"
              aria-hidden="true"
            />
          )}
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* In-Poster Top Navbar (sits inside the rounded floating hero stage) */}
      <header className="relative z-30 w-full border-b border-espresso/10 bg-stage/80 backdrop-blur-sm">
        {navContent(false)}
      </header>

      {/* Floating Pill Navbar (appears cleanly with proper outer margins on scroll for mobile, tablet & desktop) */}
      <AnimatePresence>
        {floating && (
          <motion.div
            initial={prefersReduced ? { opacity: 1 } : { y: -24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={prefersReduced ? { opacity: 0 } : { y: -20, opacity: 0 }}
            transition={{ duration: prefersReduced ? 0 : 0.32, ease: EDITORIAL_EASE }}
            className="pointer-events-none fixed inset-x-0 top-0 z-40 px-3 pt-3 sm:px-5 sm:pt-4 lg:px-8"
          >
            <div className="pointer-events-auto mx-auto max-w-[1440px] rounded-full border border-espresso/14 bg-cream/92 shadow-[0_14px_38px_rgba(75,29,13,0.16)] backdrop-blur-md">
              {navContent(true)}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile & Tablet Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -12 }}
            transition={{ duration: prefersReduced ? 0 : 0.3, ease: EDITORIAL_EASE }}
            className="fixed inset-0 z-50 flex flex-col justify-between bg-espresso-dark px-6 pt-6 pb-10 text-cream sm:px-10 lg:hidden"
          >
            <div className="flex items-center justify-between border-b border-cream/15 pb-5">
              <div className="flex items-center gap-2">
                <BrandBeanMark className="h-6 w-8" />
                <span className="font-display text-2xl tracking-tight text-cream">
                  {BRAND.name}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-cream/25 text-cream transition-colors hover:bg-cream hover:text-espresso-dark"
              >
                <X className="h-4.5 w-4.5" aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Mobile navigation links" className="my-auto py-8">
              <ul className="space-y-1.5">
                {NAV_ITEMS.map((item, idx) => (
                  <motion.li
                    key={item.href}
                    initial={prefersReduced ? undefined : { x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{
                      duration: prefersReduced ? 0 : 0.42,
                      delay: prefersReduced ? 0 : 0.05 * idx,
                      ease: EDITORIAL_EASE,
                    }}
                  >
                    <a
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className="group flex items-baseline justify-between border-b border-cream/12 py-3.5"
                    >
                      <span className="font-display text-[clamp(2.4rem,10vw,3.8rem)] leading-none tracking-tight text-cream transition-colors group-hover:text-warm-orange">
                        {item.label}
                      </span>
                      <span className="text-xs font-medium tracking-[0.18em] text-warm-orange/80">
                        0{idx + 1}
                      </span>
                    </a>
                  </motion.li>
                ))}
              </ul>
            </nav>

            <div className="flex flex-col gap-4 border-t border-cream/15 pt-6">
              <p className="text-xs tracking-[0.12em] text-cream/70 uppercase">
                {BRAND.tagline}
              </p>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenOrderPreview();
                }}
                className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-orange-cta px-6 py-3.5 text-xs font-semibold tracking-[0.14em] text-white uppercase transition-colors hover:bg-warm-orange hover:text-charcoal"
              >
                <span>Open Tasting Tray</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
