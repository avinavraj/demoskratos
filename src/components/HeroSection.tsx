import { useRef, useState } from 'react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ArrowRight, Clock, Flame, MapPin, Sparkles } from 'lucide-react';
import { BRAND, SIGNATURE_DRINKS, VISIT_INFO } from '../data/cafeData';
import galleryBeans from '../assets/gallery-beans.jpg';
import heroGlassBody from '../assets/hero-glass-body.png';
import heroSplashCrown from '../assets/hero-splash-crown.png';
import { HeroCoffeePhysics } from './HeroCoffeePhysics';
import { EDITORIAL_EASE } from './ui/MotionPrimitives';

interface HeroSectionProps {
  ready: boolean;
}

export function HeroSection({ ready }: HeroSectionProps) {
  const prefersReduced = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const [burstKey, setBurstKey] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  // Gentle cursor inertia tilt on the hero glass
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const tiltRotate = useSpring(useTransform(mouseX, [-1, 1], [-8.5, -2.5]), {
    stiffness: 160,
    damping: 20,
  });
  const shiftX = useSpring(useTransform(mouseX, [-1, 1], [-10, 10]), {
    stiffness: 160,
    damping: 20,
  });
  const shiftY = useSpring(useTransform(mouseY, [-1, 1], [-6, 6]), {
    stiffness: 160,
    damping: 20,
  });

  const cupY = useTransform(scrollYProgress, [0, 1], [0, -34]);
  const sideLeftY = useTransform(scrollYProgress, [0, 1], [0, -18]);
  const sideRightY = useTransform(scrollYProgress, [0, 1], [0, -24]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (prefersReduced || !sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    mouseX.set(nx);
    mouseY.set(ny);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const triggerSplash = () => {
    if (prefersReduced) return;
    setBurstKey((prev) => prev + 1);
  };

  const seasonalDrink = SIGNATURE_DRINKS[2];
  const animateState = ready || prefersReduced ? 'visible' : 'hidden';

  return (
    <section
      id="top"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      aria-label="Hero showcase"
      className="hero-sunlight relative flex flex-1 flex-col justify-center overflow-hidden px-4 pt-6 pb-8 sm:px-8 sm:pt-9 sm:pb-10 lg:px-12 lg:pt-7 lg:pb-9"
    >
      {/* Subtle oversized background ghost brand text */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-[42%] -translate-y-1/2 overflow-hidden text-center select-none"
      >
        <span className="font-display text-[clamp(7rem,26vw,22rem)] leading-none tracking-[-0.03em] text-espresso/[0.035] whitespace-nowrap">
          {BRAND.name}
        </span>
      </div>

      {/* Soft warm radial studio glow behind glass */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, scale: 0.85 }}
        animate={ready || prefersReduced ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.85 }}
        transition={{ duration: prefersReduced ? 0 : 0.9, delay: 0.15, ease: EDITORIAL_EASE }}
        className="pointer-events-none absolute top-[58%] left-1/2 h-[300px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-warm-orange/20 blur-3xl sm:h-[380px] sm:w-[580px]"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-[1580px] flex-col items-center">
        {/* Location Eyebrow Pill */}
        <motion.div
          initial={prefersReduced ? { opacity: 1 } : 'hidden'}
          animate={animateState}
          variants={{
            hidden: { opacity: 0, y: 12 },
            visible: {
              opacity: 1,
              y: 0,
              transition: { duration: 0.55, delay: 0.1, ease: EDITORIAL_EASE },
            },
          }}
          className="mb-3 inline-flex items-center gap-2 rounded-full border border-espresso/14 bg-cream/85 px-4 py-1.5 text-[10.5px] font-bold tracking-[0.18em] text-espresso uppercase shadow-xs backdrop-blur-xs"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-orange-cta" aria-hidden="true" />
          <span>
            {BRAND.neighborhood} &middot; {BRAND.city}
          </span>
        </motion.div>

        {/* Line-by-Line Masked Poster Headline */}
        <h1 className="font-display-tight mx-auto max-w-[1300px] text-center text-[clamp(2.75rem,8.4vw,6.8rem)] leading-[0.88] text-espresso">
          <span className="block overflow-hidden pb-[0.04em]">
            <motion.span
              className="block"
              initial={prefersReduced ? { opacity: 1 } : 'hidden'}
              animate={animateState}
              variants={{
                hidden: { y: '108%' },
                visible: {
                  y: '0%',
                  transition: { duration: 0.78, delay: 0.14, ease: EDITORIAL_EASE },
                },
              }}
            >
              POURED FRESH,
            </motion.span>
          </span>
          <span className="block overflow-hidden pb-[0.04em]">
            <motion.span
              className="block"
              initial={prefersReduced ? { opacity: 1 } : 'hidden'}
              animate={animateState}
              variants={{
                hidden: { y: '108%' },
                visible: {
                  y: '0%',
                  transition: { duration: 0.82, delay: 0.22, ease: EDITORIAL_EASE },
                },
              }}
            >
              CRAFTED TO <span className="text-burnt">STAY</span>
            </motion.span>
          </span>
        </h1>

        {/* Main Hero Bento + Real Photographed Two-Layer Splash Stage */}
        <div className="relative mt-2 grid w-full grid-cols-1 items-stretch gap-5 sm:grid-cols-2 lg:-mt-6 lg:grid-cols-12 lg:items-end lg:gap-5">
          {/* LEFT BENTO MINI-STACK */}
          <motion.div
            style={prefersReduced ? undefined : { y: sideLeftY }}
            initial={prefersReduced ? { opacity: 1 } : 'hidden'}
            animate={animateState}
            variants={{
              hidden: { opacity: 0, x: -24, y: 12 },
              visible: {
                opacity: 1,
                x: 0,
                y: 0,
                transition: { duration: 0.78, delay: 0.42, ease: EDITORIAL_EASE },
              },
            }}
            className="order-2 flex h-full flex-col justify-between gap-3 lg:order-none lg:col-span-3 lg:h-auto lg:self-end lg:pb-6"
          >
            <a
              href="#menu"
              className="group flex min-h-[116px] flex-1 items-center gap-3.5 rounded-[22px] border border-espresso/12 bg-[#FCF8F2]/92 p-3.5 shadow-[0_14px_32px_rgba(75,29,13,0.1)] backdrop-blur-xs transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_38px_rgba(75,29,13,0.16)] lg:flex-none"
            >
              <img
                src={seasonalDrink.image}
                alt={seasonalDrink.alt}
                className="h-20 w-18 shrink-0 rounded-[14px] object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="min-w-0 flex-1">
                <p className="inline-flex items-center gap-1 text-[10px] font-bold tracking-[0.14em] text-burnt uppercase">
                  <Sparkles className="h-3 w-3" aria-hidden="true" />
                  Seasonal Pour
                </p>
                <p className="mt-1 truncate text-[14px] font-bold text-espresso">
                  {seasonalDrink.name}
                </p>
                <p className="mt-0.5 text-[11.5px] text-charcoal-soft tabular-nums">
                  {seasonalDrink.size} &middot; {seasonalDrink.price}
                </p>
              </div>
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-espresso text-cream transition-colors group-hover:bg-orange-cta">
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </a>

            <div className="flex min-h-[76px] items-center justify-between gap-3 rounded-[20px] bg-espresso-dark px-4 py-3.5 text-cream shadow-[0_14px_30px_rgba(75,29,13,0.18)]">
              <div className="min-w-0">
                <p className="flex items-center gap-1.5 text-[10px] font-bold tracking-[0.16em] text-warm-orange uppercase">
                  <span className="h-1.5 w-1.5 rounded-full bg-warm-orange" aria-hidden="true" />
                  Open Daily
                </p>
                <p className="mt-0.5 flex items-center gap-1.5 truncate text-[12.5px] text-cream/85 tabular-nums">
                  <Clock className="h-3 w-3 shrink-0 text-cream/55" aria-hidden="true" />
                  <span>{VISIT_INFO.hours[0].time}</span>
                </p>
              </div>
              <a
                href="#visit"
                aria-label="Directions to Flanders Street cafe"
                className="flex items-center gap-1 rounded-full bg-cream/12 px-3 py-1.5 text-[10px] font-semibold tracking-[0.1em] text-cream uppercase transition-colors hover:bg-orange-cta"
              >
                <MapPin className="h-3 w-3" aria-hidden="true" />
                <span>Map</span>
              </a>
            </div>
          </motion.div>

          {/* CENTER SHOWSTOPPER — Real Split Glass + Splash Crown + Physics Droplets */}
          <div className="relative order-1 col-span-1 mx-auto w-full max-w-[260px] py-2 sm:col-span-2 sm:max-w-[320px] lg:order-none lg:col-span-6 lg:max-w-[395px] xl:max-w-[430px]">
            {/* Real 60fps Canvas 2D glossy espresso droplets bursting on load & click */}
            <HeroCoffeePhysics ready={ready} burstKey={burstKey} />

            <motion.button
              type="button"
              onClick={triggerSplash}
              aria-label="Tap glass to replay coffee splash animation"
              style={
                prefersReduced
                  ? undefined
                  : { y: cupY, rotate: tiltRotate, x: shiftX }
              }
              className="relative z-10 block w-full origin-center cursor-pointer focus:outline-none"
            >
              <motion.div
                key={`glass-${burstKey}`}
                style={prefersReduced ? undefined : { y: shiftY }}
                initial={
                  prefersReduced
                    ? { opacity: 1 }
                    : burstKey === 0
                      ? { opacity: 0, y: -60, scaleY: 1.07, scaleX: 0.94 }
                      : { scaleY: 0.94, scaleX: 1.04, y: 10 }
                }
                animate={
                  ready || prefersReduced
                    ? { opacity: 1, y: 0, scaleY: 1, scaleX: 1 }
                    : { opacity: 0, y: -60 }
                }
                transition={{
                  type: 'spring',
                  stiffness: 180,
                  damping: 14,
                  mass: 0.85,
                  delay: burstKey === 0 ? 0.16 : 0,
                }}
                className="relative mx-auto aspect-[635/890] max-h-[44svh] w-auto select-none sm:max-h-[48svh] lg:max-h-[58svh]"
              >
                {/* LAYER 1: Real photographed glass body, ice & swirling oat espresso */}
                <img
                  src={heroGlassBody}
                  alt="Iced oat milk latte with swirling espresso in a ribbed glass"
                  fetchPriority="high"
                  draggable={false}
                  className="pointer-events-none absolute inset-0 h-full w-full object-contain drop-shadow-[0_28px_38px_rgba(75,29,13,0.26)]"
                />

                {/* LAYER 2: Real photographed golden splash crown erupting with impact follow-through */}
                <motion.img
                  key={`crown-${burstKey}`}
                  src={heroSplashCrown}
                  alt=""
                  aria-hidden="true"
                  draggable={false}
                  initial={
                    prefersReduced
                      ? { opacity: 1, scale: 1, y: 0 }
                      : { opacity: 0, scale: 0.45, y: 52 }
                  }
                  animate={
                    ready || prefersReduced
                      ? {
                          opacity: 1,
                          scale: 1,
                          y: prefersReduced ? 0 : [0, -5, 0],
                        }
                      : { opacity: 0, scale: 0.45, y: 52 }
                  }
                  transition={{
                    opacity: { duration: 0.25, delay: burstKey === 0 ? 0.24 : 0.02 },
                    scale: {
                      type: 'spring',
                      stiffness: 170,
                      damping: 12,
                      delay: burstKey === 0 ? 0.24 : 0.02,
                    },
                    y: prefersReduced
                      ? undefined
                      : {
                          duration: 3.8,
                          repeat: Infinity,
                          ease: 'easeInOut',
                          delay: 0.9,
                        },
                  }}
                  className="pointer-events-none absolute inset-0 h-full w-full origin-[50%_31%] object-contain"
                />
              </motion.div>
            </motion.button>

            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-1 left-1/2 h-4 w-[48%] -translate-x-1/2 rounded-[100%] bg-espresso-dark/26 blur-lg"
            />
          </div>

          {/* RIGHT BENTO MINI-STACK */}
          <motion.div
            style={prefersReduced ? undefined : { y: sideRightY }}
            initial={prefersReduced ? { opacity: 1 } : 'hidden'}
            animate={animateState}
            variants={{
              hidden: { opacity: 0, x: 24, y: 12 },
              visible: {
                opacity: 1,
                x: 0,
                y: 0,
                transition: { duration: 0.78, delay: 0.48, ease: EDITORIAL_EASE },
              },
            }}
            className="order-3 flex h-full flex-col justify-between gap-3 lg:order-none lg:col-span-3 lg:h-auto lg:self-end lg:pb-6"
          >
            <div className="flex min-h-[116px] flex-1 flex-col justify-center rounded-[22px] border border-espresso/12 bg-[#FCF8F2]/92 p-3.5 shadow-[0_14px_32px_rgba(75,29,13,0.1)] backdrop-blur-xs lg:flex-none">
              <div className="flex items-center gap-3">
                <img
                  src={galleryBeans}
                  alt="Roasted single-origin coffee beans"
                  className="h-12 w-12 shrink-0 rounded-full border-2 border-cream object-cover shadow-xs"
                />
                <div className="min-w-0">
                  <p className="inline-flex items-center gap-1 text-[10px] font-bold tracking-[0.14em] text-burnt uppercase">
                    <Flame className="h-3 w-3" aria-hidden="true" />
                    House Roast
                  </p>
                  <p className="mt-0.5 truncate text-[14px] font-bold text-espresso">
                    Gedeb &amp; Huila
                  </p>
                </div>
              </div>
              <p className="mt-2.5 text-[12px] leading-relaxed text-charcoal-soft">
                Washed single-origin lots roasted every Tuesday morning and rested 7 days.
              </p>
            </div>

            <div className="grid min-h-[76px] grid-cols-2 gap-3">
              <div className="flex flex-col items-center justify-center rounded-[20px] border border-espresso/12 bg-cream/92 px-4 py-3 text-center shadow-[0_10px_22px_rgba(75,29,13,0.06)]">
                <p className="font-display text-2xl leading-none text-espresso tabular-nums">
                  12 kg
                </p>
                <p className="mt-1 text-[10px] font-bold tracking-[0.12em] text-burnt uppercase">
                  Batch Size
                </p>
              </div>
              <div className="flex flex-col items-center justify-center rounded-[20px] bg-burnt px-4 py-3 text-center text-cream shadow-[0_10px_24px_rgba(198,91,50,0.28)]">
                <p className="font-display text-2xl leading-none tabular-nums">
                  18 hr
                </p>
                <p className="mt-1 text-[10px] font-bold tracking-[0.12em] text-cream/88 uppercase">
                  Cold Steep
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
