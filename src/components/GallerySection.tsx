import { useState, useEffect } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, X } from 'lucide-react';
import { GALLERY_ITEMS, type GalleryItem } from '../data/cafeData';
import {
  EDITORIAL_EASE,
  EditorialImageReveal,
  EditorialReveal,
  MaskedTextReveal,
} from './ui/MotionPrimitives';

export function GallerySection() {
  const [selected, setSelected] = useState<GalleryItem | null>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (!selected) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selected]);

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="poster-grid-lines relative bg-cream py-16 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:mb-10 lg:flex-row lg:items-end">
          <div>
            <EditorialReveal>
              <p className="mb-2.5 text-[11px] font-bold tracking-[0.2em] text-burnt uppercase">
                Around the Cafe
              </p>
            </EditorialReveal>
            <h2
              id="gallery-heading"
              className="font-display-tight text-[clamp(2.8rem,7vw,5.2rem)] text-espresso"
            >
              <MaskedTextReveal>
                FROM THE <span className="text-burnt">BAR</span>
              </MaskedTextReveal>
            </h2>
          </div>

          <p className="max-w-xs text-[14px] leading-[1.6] text-charcoal-soft lg:text-right">
            Morning light, hand pours, and Tuesday roasts. Click any tile to
            expand.
          </p>
        </div>

        {/* Tight Interlocking Bento Photo Mosaic */}
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-4 md:grid-cols-12">
          {GALLERY_ITEMS.map((item, idx) => (
            <figure key={item.id} className={`group ${item.span}`}>
              <button
                type="button"
                onClick={() => setSelected(item)}
                aria-label={`View larger image: ${item.title}`}
                className="relative block h-full w-full cursor-pointer overflow-hidden rounded-[22px] bg-stage text-left"
              >
                <EditorialImageReveal delay={idx * 0.04} className="h-full">
                  <img
                    src={item.image}
                    alt={item.alt}
                    loading="lazy"
                    className={`${item.aspect} h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.045]`}
                  />
                </EditorialImageReveal>
                <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-espresso-dark/70 via-espresso-dark/15 to-transparent p-4 pt-10 opacity-95 transition-opacity duration-300">
                  <div>
                    <p className="text-[10px] font-bold tracking-[0.14em] text-warm-orange uppercase">
                      {item.category}
                    </p>
                    <p className="text-[14.5px] font-semibold text-cream">
                      {item.title}
                    </p>
                  </div>
                  <span
                    aria-hidden="true"
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-cream/92 text-espresso opacity-0 transition-all duration-300 group-hover:opacity-100"
                  >
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              </button>
            </figure>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selected && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={selected.title}
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReduced ? 0 : 0.25 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-espresso-dark/92 p-5 backdrop-blur-sm sm:p-10"
          >
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label="Close image preview"
              className="absolute top-6 right-6 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-cream/15 text-cream transition-colors hover:bg-orange-cta hover:text-white"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            <motion.figure
              initial={prefersReduced ? undefined : { opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={prefersReduced ? undefined : { opacity: 0, scale: 0.97 }}
              transition={{ duration: prefersReduced ? 0 : 0.3, ease: EDITORIAL_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="flex max-h-[88vh] max-w-4xl flex-col items-center gap-4"
            >
              <img
                src={selected.image}
                alt={selected.alt}
                className="max-h-[78vh] w-auto rounded-[18px] object-contain"
              />
              <figcaption className="flex w-full items-center justify-between text-xs font-semibold tracking-[0.14em] text-cream/85 uppercase">
                <span>{selected.title}</span>
                <span className="text-warm-orange">{selected.category}</span>
              </figcaption>
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
