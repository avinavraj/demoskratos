import { useEffect } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Coffee, Minus, Plus, Trash2, X } from 'lucide-react';
import type { SignatureDrink } from '../data/cafeData';
import { EDITORIAL_EASE } from './ui/MotionPrimitives';

export interface PreviewTrayItem {
  drink: SignatureDrink;
  quantity: number;
}

interface OrderPreviewDrawerProps {
  open: boolean;
  onClose: () => void;
  items: PreviewTrayItem[];
  onIncrement: (id: string) => void;
  onDecrement: (id: string) => void;
  onRemove: (id: string) => void;
  onClear: () => void;
}

function formatUsd(cents: number) {
  return `$${(cents / 100).toFixed(2)}`;
}

export function OrderPreviewDrawer({
  open,
  onClose,
  items,
  onIncrement,
  onDecrement,
  onRemove,
  onClear,
}: OrderPreviewDrawerProps) {
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  const totalCups = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotalCents = items.reduce(
    (sum, item) => sum + item.drink.priceCents * item.quantity,
    0,
  );

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReduced ? 0 : 0.25 }}
            onClick={onClose}
            aria-hidden="true"
            className="fixed inset-0 z-50 bg-charcoal/55 backdrop-blur-[2px]"
          />

          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Your order bag"
            initial={prefersReduced ? { opacity: 1 } : { x: '100%' }}
            animate={{ x: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { x: '100%' }}
            transition={{ duration: prefersReduced ? 0 : 0.36, ease: EDITORIAL_EASE }}
            className="fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col border-l border-espresso/14 bg-stage text-charcoal shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-espresso/12 px-6 py-5">
              <div>
                <h2 className="font-display text-2xl tracking-tight text-espresso">
                  Order Bag
                </h2>
                <p className="text-[11px] font-semibold tracking-[0.14em] text-burnt uppercase">
                  {totalCups} {totalCups === 1 ? 'Item' : 'Items'} &middot; Pickup at Flanders St.
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close order bag"
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-espresso/20 text-espresso transition-colors hover:bg-espresso hover:text-cream"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-6 py-6">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center py-12 text-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full border border-espresso/16 text-burnt">
                    <Coffee className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <p className="mt-5 font-display text-xl text-espresso">
                    Your bag is empty
                  </p>
                  <p className="mt-2 max-w-[260px] text-sm leading-relaxed text-charcoal-soft">
                    Add drinks from the menu to build your pickup order.
                  </p>
                  <a
                    href="#menu"
                    onClick={onClose}
                    className="mt-6 rounded-full bg-espresso px-6 py-2.5 text-[11px] font-semibold tracking-[0.12em] text-cream uppercase transition-colors hover:bg-orange-cta"
                  >
                    Browse Menu
                  </a>
                </div>
              ) : (
                <ul className="divide-y divide-espresso/12">
                  {items.map(({ drink, quantity }) => (
                    <li key={drink.id} className="flex gap-4 py-4 first:pt-0">
                      <img
                        src={drink.image}
                        alt={drink.alt}
                        className="h-20 w-16 shrink-0 rounded-xl bg-cream-deep object-cover"
                      />
                      <div className="flex flex-1 flex-col justify-between">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <h3 className="font-display text-lg leading-tight text-espresso">
                              {drink.name}
                            </h3>
                            <p className="mt-0.5 text-[11px] font-medium tracking-[0.08em] text-burnt uppercase tabular-nums">
                              {drink.size} &middot; {drink.serving} &middot;{' '}
                              {formatUsd(drink.priceCents * quantity)}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => onRemove(drink.id)}
                            aria-label={`Remove ${drink.name}`}
                            className="cursor-pointer p-1 text-charcoal-soft transition-colors hover:text-burnt"
                          >
                            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </div>

                        <div className="mt-3 flex items-center gap-3">
                          <button
                            type="button"
                            onClick={() => onDecrement(drink.id)}
                            aria-label={`Decrease quantity of ${drink.name}`}
                            className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-espresso/20 text-espresso transition-colors hover:bg-espresso hover:text-cream"
                          >
                            <Minus className="h-3 w-3" aria-hidden="true" />
                          </button>
                          <span className="min-w-5 text-center text-sm font-semibold text-charcoal tabular-nums">
                            {quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onIncrement(drink.id)}
                            aria-label={`Increase quantity of ${drink.name}`}
                            className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-espresso/20 text-espresso transition-colors hover:bg-espresso hover:text-cream"
                          >
                            <Plus className="h-3 w-3" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Footer */}
            <div className="border-t border-espresso/12 bg-cream/85 px-6 py-5">
              <div className="flex items-center justify-between text-xs font-bold tracking-[0.12em] text-espresso uppercase">
                <span>Subtotal</span>
                <span className="text-lg font-semibold tabular-nums">
                  {formatUsd(subtotalCents)}
                </span>
              </div>
              <p className="mt-1.5 text-xs text-charcoal-soft">
                Ready in about 8–10 minutes at 248 NW Flanders St. Demo mode: no
                payment is processed.
              </p>
              <div className="mt-4 flex gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="flex-1 cursor-pointer rounded-full bg-orange-cta px-5 py-3 text-[11px] font-bold tracking-[0.12em] text-white uppercase shadow-[0_8px_18px_rgba(198,91,50,0.25)] transition-colors hover:bg-espresso"
                >
                  Keep Browsing
                </button>
                {items.length > 0 && (
                  <button
                    type="button"
                    onClick={onClear}
                    className="cursor-pointer rounded-full border border-espresso/25 px-4 py-3 text-[11px] font-semibold tracking-[0.1em] text-espresso uppercase transition-colors hover:border-burnt hover:text-burnt"
                  >
                    Clear
                  </button>
                )}
              </div>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
