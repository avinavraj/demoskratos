import { useState } from 'react';
import { ArrowUpRight, Check, Clock, Copy, Mail, MapPin, Phone } from 'lucide-react';
import { EXPERIENCE_MEDIA, VISIT_INFO } from '../data/cafeData';
import {
  EditorialImageReveal,
  EditorialReveal,
  MaskedTextReveal,
} from './ui/MotionPrimitives';

export function VisitUsSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(VISIT_INFO.fullAddress);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="visit"
      aria-labelledby="visit-heading"
      className="relative border-t border-espresso/12 bg-stage py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Matte Architectural Interior Photo */}
          <div className="lg:col-span-5">
            <EditorialImageReveal className="rounded-t-[180px] rounded-b-[20px] bg-cream-deep sm:rounded-t-[240px]">
              <img
                src={EXPERIENCE_MEDIA.interior.image}
                alt={EXPERIENCE_MEDIA.interior.alt}
                loading="lazy"
                className="aspect-[4/5] w-full object-cover"
              />
            </EditorialImageReveal>
            <div className="mt-4 flex items-center justify-between border-b border-espresso/12 pb-3 text-[11px] font-medium tracking-[0.14em] text-espresso/60 uppercase">
              <span>248 NW Flanders St</span>
              <span>Walk-In Welcome</span>
            </div>
          </div>

          {/* Right Visit Info — Matte Hairline Editorial Layout */}
          <div className="lg:col-span-6 lg:col-start-7">
            <EditorialReveal>
              <p className="mb-4 text-[11px] font-bold tracking-[0.2em] text-burnt uppercase">
                Flagship Cafe &middot; Pearl District
              </p>
            </EditorialReveal>

            <h2
              id="visit-heading"
              className="font-display-tight text-[clamp(2.8rem,6.8vw,5.4rem)] text-espresso"
            >
              <MaskedTextReveal>
                VISIT <span className="text-burnt">FLANDERS ST.</span>
              </MaskedTextReveal>
            </h2>

            <p className="mt-5 max-w-md text-[15px] leading-[1.7] text-charcoal-soft">
              Our cafe and roastery share one sunlit corner room. Come by for a
              morning pour, browse fresh whole-bean bags, or stay for an
              afternoon tonic.
            </p>

            {/* Clean Hairline Rows (matte, no shiny cards) */}
            <div className="mt-10 divide-y divide-espresso/14 border-y border-espresso/14">
              {/* Address */}
              <EditorialReveal
                delay={0.06}
                className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:items-start"
              >
                <span className="flex items-center gap-2 text-[11px] font-bold tracking-[0.16em] text-espresso/65 uppercase sm:col-span-4 sm:pt-0.5">
                  <MapPin className="h-3.5 w-3.5 text-burnt" aria-hidden="true" />
                  Address
                </span>
                <div className="flex flex-1 items-start justify-between gap-4 sm:col-span-8">
                  <address className="text-[15px] leading-relaxed text-charcoal not-italic">
                    {VISIT_INFO.addressLines.join(', ')}
                  </address>
                  <button
                    type="button"
                    onClick={handleCopyAddress}
                    className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 text-[11px] font-semibold tracking-[0.08em] text-espresso/70 uppercase transition-colors hover:text-burnt"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-burnt" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </EditorialReveal>

              {/* Hours */}
              <EditorialReveal
                delay={0.12}
                className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:items-start"
              >
                <span className="flex items-center gap-2 text-[11px] font-bold tracking-[0.16em] text-espresso/65 uppercase sm:col-span-4 sm:pt-0.5">
                  <Clock className="h-3.5 w-3.5 text-burnt" aria-hidden="true" />
                  Hours
                </span>
                <dl className="space-y-1.5 text-[15px] sm:col-span-8">
                  {VISIT_INFO.hours.map((entry) => (
                    <div
                      key={entry.days}
                      className="flex flex-wrap items-baseline justify-between gap-4"
                    >
                      <dt className="text-charcoal-soft">{entry.days}</dt>
                      <dd className="font-medium text-espresso tabular-nums">
                        {entry.time}
                      </dd>
                    </div>
                  ))}
                </dl>
              </EditorialReveal>

              {/* Contact */}
              <EditorialReveal
                delay={0.18}
                className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:items-start"
              >
                <span className="flex items-center gap-2 text-[11px] font-bold tracking-[0.16em] text-espresso/65 uppercase sm:col-span-4 sm:pt-0.5">
                  <Phone className="h-3.5 w-3.5 text-burnt" aria-hidden="true" />
                  Contact
                </span>
                <div className="flex flex-col gap-1.5 text-[15px] sm:col-span-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-7">
                  <a
                    href={`tel:${VISIT_INFO.contact.phone.replace(/[^\d+]/g, '')}`}
                    className="text-charcoal tabular-nums transition-colors hover:text-burnt"
                  >
                    {VISIT_INFO.contact.phone}
                  </a>
                  <a
                    href={`mailto:${VISIT_INFO.contact.email}`}
                    className="inline-flex items-center gap-1.5 text-charcoal transition-colors hover:text-burnt"
                  >
                    <Mail className="h-3.5 w-3.5 text-espresso/45" aria-hidden="true" />
                    <span>{VISIT_INFO.contact.email}</span>
                  </a>
                </div>
              </EditorialReveal>
            </div>

            <EditorialReveal delay={0.22} className="mt-8">
              <a
                href={VISIT_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-full bg-espresso px-7 py-3.5 text-[11.5px] font-semibold tracking-[0.12em] text-cream uppercase transition-colors duration-300 hover:bg-burnt"
              >
                <span>Get Directions</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </EditorialReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
