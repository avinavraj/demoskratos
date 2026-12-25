import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Plus, ShoppingBag } from 'lucide-react';
import { SIGNATURE_DRINKS, type SignatureDrink } from '../data/cafeData';
import {
  EDITORIAL_EASE,
  EditorialReveal,
  MaskedTextReveal,
} from './ui/MotionPrimitives';

type FilterOption = 'All' | 'Cold' | 'Hot';

interface SignatureDrinksProps {
  onAddToPreview: (drink: SignatureDrink) => void;
}

const FILTERS: FilterOption[] = ['All', 'Cold', 'Hot'];

const MENU_EXTRAS = [
  { label: 'Barista Oat / Almond', price: '+$0.75', detail: 'Steamed or over ice' },
  { label: 'Extra Ristretto Shot', price: '+$1.50', detail: 'House blend or single origin' },
  { label: '250g Whole-Bean Bag', price: '$18.00', detail: 'Roasted this Tuesday' },
  { label: 'Express Pickup', price: '8 min', detail: 'Ready at Flanders St. bar' },
];

export function SignatureDrinks({ onAddToPreview }: SignatureDrinksProps) {
  const [activeFilter, setActiveFilter] = useState<FilterOption>('All');
  const prefersReduced = useReducedMotion();

  const isAll = activeFilter === 'All';
  const filtered = isAll
    ? SIGNATURE_DRINKS
    : SIGNATURE_DRINKS.filter((drink) => drink.serving === activeFilter);

  return (
    <section
      id="menu"
      aria-labelledby="menu-heading"
      className="poster-grid-lines relative bg-stage py-16 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="mb-8 flex flex-col items-start justify-between gap-5 sm:mb-10 lg:flex-row lg:items-end">
          <div>
            <EditorialReveal>
              <p className="mb-2.5 text-[11px] font-bold tracking-[0.2em] text-burnt uppercase">
                Autumn Menu &middot; Espresso &amp; Cold Bar
              </p>
            </EditorialReveal>

            <h2
              id="menu-heading"
              className="font-display-tight text-[clamp(2.8rem,7vw,5.2rem)] text-espresso"
            >
              <MaskedTextReveal>
                SIGNATURE <span className="text-burnt">DRINKS</span>
              </MaskedTextReveal>
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter menu by temperature"
            className="inline-flex items-center gap-1 rounded-full border border-espresso/14 bg-cream p-1 shadow-xs"
          >
            {FILTERS.map((filter) => {
              const isActive = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(filter)}
                  className={`relative cursor-pointer rounded-full px-5 py-2 text-[11px] font-semibold tracking-[0.12em] uppercase transition-colors ${
                    isActive ? 'text-white' : 'text-espresso hover:text-burnt'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="drink-filter-pill"
                      transition={{
                        type: 'spring',
                        stiffness: 400,
                        damping: 34,
                      }}
                      className="absolute inset-0 rounded-full bg-espresso"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{filter}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Tight Interlocking 12-Column Bento Menu Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 items-stretch gap-3.5 sm:gap-4 md:grid-cols-12"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((drink, idx) => {
              const isLead = isAll && idx === 0;
              const isSecond = isAll && idx === 1;
              const isSand = isAll && idx === 3;
              const isPair = !isAll && filtered.length === 2;

              const spanClass = isAll
                ? isLead
                  ? 'md:col-span-12 lg:col-span-7'
                  : isSecond
                    ? 'md:col-span-6 lg:col-span-5'
                    : 'md:col-span-6 lg:col-span-4'
                : isPair
                  ? 'md:col-span-6 lg:col-span-6'
                  : 'md:col-span-6 lg:col-span-4';

              const surfaceClass = isLead
                ? 'bg-espresso-dark text-cream'
                : isSand
                  ? 'border border-espresso/12 bg-cream-deep/85 text-charcoal'
                  : 'border border-espresso/12 bg-[#FCF8F2] text-charcoal';

              return (
                <motion.article
                  layout
                  key={drink.id}
                  initial={
                    prefersReduced
                      ? { opacity: 1 }
                      : { opacity: 0, y: 18, scale: 0.98 }
                  }
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={
                    prefersReduced
                      ? { opacity: 0 }
                      : { opacity: 0, scale: 0.97 }
                  }
                  transition={{
                    duration: prefersReduced ? 0 : 0.48,
                    delay: prefersReduced ? 0 : idx * 0.04,
                    ease: EDITORIAL_EASE,
                  }}
                  className={`group flex h-full overflow-hidden rounded-[24px] p-3.5 transition-shadow duration-300 hover:shadow-[0_16px_36px_rgba(75,29,13,0.12)] sm:p-4 ${
                    isLead
                      ? 'flex-col sm:flex-row sm:items-stretch sm:gap-5'
                      : 'flex-col'
                  } ${surfaceClass} ${spanClass}`}
                >
                  {/* Image Cell */}
                  <div
                    className={`relative shrink-0 overflow-hidden rounded-[18px] bg-cream-deep ${
                      isLead ? 'sm:w-[48%]' : ''
                    }`}
                  >
                    <img
                      src={drink.image}
                      alt={drink.alt}
                      loading="lazy"
                      className={`w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04] ${
                        isLead
                          ? 'aspect-[4/3] sm:h-full sm:aspect-auto'
                          : isSecond
                            ? 'aspect-[16/10] lg:aspect-[16/11]'
                            : 'aspect-[4/3.6]'
                      }`}
                    />
                    <span
                      className={`absolute top-2.5 left-2.5 rounded-full px-2.5 py-1 text-[9.5px] font-bold tracking-[0.14em] uppercase ${
                        isLead
                          ? 'bg-warm-orange text-espresso-dark'
                          : 'bg-cream/92 text-espresso backdrop-blur-xs'
                      }`}
                    >
                      {drink.serving} &middot; {drink.size}
                    </span>
                  </div>

                  {/* Content Cell */}
                  <div
                    className={`flex flex-1 flex-col ${
                      isLead ? 'pt-4 sm:py-2' : 'pt-4'
                    }`}
                  >
                    <p
                      className={`text-[10px] font-bold tracking-[0.16em] uppercase ${
                        isLead ? 'text-warm-orange' : 'text-burnt'
                      }`}
                    >
                      {drink.origin}
                    </p>

                    <div className="mt-1.5 flex items-baseline justify-between gap-3">
                      <h3
                        className={`font-display leading-[0.98] tracking-tight ${
                          isLead
                            ? 'text-[1.9rem] text-cream sm:text-[2.25rem]'
                            : 'text-[1.5rem] text-espresso sm:text-[1.65rem]'
                        }`}
                      >
                        {drink.name}
                      </h3>
                      <span
                        className={`shrink-0 text-[15px] font-bold tabular-nums ${
                          isLead ? 'text-warm-orange' : 'text-espresso'
                        }`}
                      >
                        {drink.price}
                      </span>
                    </div>

                    <p
                      className={`mt-2.5 text-[13.5px] leading-[1.6] ${
                        isLead ? 'text-cream/78' : 'text-charcoal-soft'
                      }`}
                    >
                      {drink.description}
                    </p>

                    <div
                      className={`mt-auto flex items-center justify-between gap-3 border-t pt-3.5 ${
                        isLead ? 'border-cream/14' : 'border-espresso/10'
                      }`}
                    >
                      <span
                        className={`text-[11px] font-medium ${
                          isLead ? 'text-cream/65' : 'text-charcoal-soft'
                        }`}
                      >
                        {drink.notes.join(' · ')}
                      </span>

                      <button
                        type="button"
                        onClick={() => onAddToPreview(drink)}
                        aria-label={`Add ${drink.name} to order bag`}
                        className={`inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full px-4 py-2 text-[10.5px] font-bold tracking-[0.1em] uppercase transition-colors ${
                          isLead
                            ? 'bg-orange-cta text-white hover:bg-cream hover:text-espresso-dark'
                            : 'bg-espresso text-cream hover:bg-orange-cta'
                        }`}
                      >
                        <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Add</span>
                      </button>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Bottom Interlocking Bento Extras Strip */}
        <div className="mt-3.5 grid grid-cols-2 items-stretch gap-3.5 sm:mt-4 sm:gap-4 lg:grid-cols-4">
          {MENU_EXTRAS.map((extra, idx) => (
            <EditorialReveal
              key={extra.label}
              delay={0.04 * idx}
              className="flex h-full flex-col justify-between rounded-[20px] border border-espresso/12 bg-cream/90 px-4 py-4 sm:px-5"
            >
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-[13px] font-bold text-espresso">
                  {extra.label}
                </span>
                <span className="shrink-0 text-[12px] font-bold text-burnt tabular-nums">
                  {extra.price}
                </span>
              </div>
              <p className="mt-1.5 flex items-center gap-1.5 text-[11.5px] text-charcoal-soft">
                {idx === 3 && (
                  <ShoppingBag className="h-3 w-3 text-burnt" aria-hidden="true" />
                )}
                <span>{extra.detail}</span>
              </p>
            </EditorialReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
