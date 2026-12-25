import { BRAND, ROAST_ORIGINS, STORY_MEDIA } from '../data/cafeData';
import {
  EditorialImageReveal,
  EditorialReveal,
  MaskedTextReveal,
} from './ui/MotionPrimitives';

export function BrandStory() {
  return (
    <section
      id="story"
      aria-labelledby="story-heading"
      className="relative bg-cream py-16 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        {/* Tight 12-Column Interlocking Story Bento (6 | 3 | 3 on desktop, balanced 2-col on tablet) */}
        <div className="grid grid-cols-1 items-stretch gap-3.5 sm:grid-cols-2 sm:gap-4 lg:grid-cols-12">
          {/* Cell 1: Large Story Copy Card */}
          <div className="poster-grid-lines flex h-full flex-col justify-between rounded-[26px] border border-espresso/12 bg-stage p-7 sm:col-span-2 sm:p-10 lg:col-span-6 lg:p-12">
            <div>
              <EditorialReveal>
                <p className="mb-3 text-[11px] font-bold tracking-[0.2em] text-burnt uppercase">
                  Our Story &middot; Est. {BRAND.founded}
                </p>
              </EditorialReveal>

              <h2
                id="story-heading"
                className="font-display-tight text-[clamp(2.6rem,6vw,4.8rem)] text-espresso"
              >
                <MaskedTextReveal>ROASTED IN THE</MaskedTextReveal>
                <MaskedTextReveal delay={0.08} className="text-burnt">
                  PEARL DISTRICT.
                </MaskedTextReveal>
              </h2>
            </div>

            <EditorialReveal delay={0.14} className="mt-8 space-y-4">
              <p className="text-[16px] leading-[1.65] text-charcoal sm:text-[17px]">
                Started in {BRAND.founded} by roaster Hannah Sato and barista
                David Okafor around a single 12 kg drum roaster on NW Flanders
                Street. One simple goal: sweet, balanced coffees without the
                pretense.
              </p>
              <p className="text-[14px] leading-[1.7] text-charcoal-soft">
                Every Tuesday we roast fresh lots from partner washing stations,
                cup them Wednesday morning, and pull them on the bar seven days
                later.
              </p>
            </EditorialReveal>
          </div>

          {/* Cell 2: Full-Height Roastery Photo */}
          <div className="h-full overflow-hidden rounded-[26px] bg-stage sm:col-span-1 lg:col-span-3">
            <EditorialImageReveal className="h-full">
              <img
                src={STORY_MEDIA.image}
                alt={STORY_MEDIA.alt}
                loading="lazy"
                className="aspect-[4/5] h-full w-full object-cover lg:aspect-auto"
              />
            </EditorialImageReveal>
          </div>

          {/* Cell 3 + 4 Wrapper: Equal-height stacked rail on desktop, clean paired rail on tablet */}
          <div className="flex h-full flex-col gap-3.5 sm:col-span-1 sm:gap-4 lg:col-span-3">
            <EditorialReveal
              delay={0.08}
              className="flex flex-1 flex-col justify-between rounded-[26px] bg-espresso-dark p-6 text-cream"
            >
              <p className="text-[10.5px] font-bold tracking-[0.18em] text-warm-orange uppercase">
                Roast Schedule
              </p>
              <div className="mt-6">
                <p className="font-display text-5xl leading-none text-cream tabular-nums">
                  12 kg
                </p>
                <p className="mt-2 text-[13.5px] leading-snug text-cream/75">
                  Small-batch drum roast every Tuesday. Rested 7 days for peak
                  sweetness.
                </p>
              </div>
            </EditorialReveal>

            <EditorialReveal
              delay={0.14}
              className="flex flex-1 flex-col justify-between rounded-[26px] border border-espresso/12 bg-[#FCF8F2] p-6"
            >
              <p className="text-[10.5px] font-bold tracking-[0.18em] text-burnt uppercase">
                On the Cupping Table
              </p>
              <ul className="mt-4 divide-y divide-espresso/10">
                {ROAST_ORIGINS.map((lot) => (
                  <li key={lot.name} className="py-2 first:pt-0 last:pb-0">
                    <p className="text-[13.5px] font-bold text-espresso">
                      {lot.name}
                    </p>
                    <p className="text-[11.5px] text-charcoal-soft">
                      {lot.region} &middot;{' '}
                      <span className="font-semibold text-burnt">
                        {lot.process}
                      </span>
                    </p>
                  </li>
                ))}
              </ul>
            </EditorialReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
