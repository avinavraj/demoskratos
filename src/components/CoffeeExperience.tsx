import { EXPERIENCE_MEDIA, EXPERIENCE_PILLARS } from '../data/cafeData';
import {
  EditorialImageReveal,
  EditorialReveal,
  MaskedTextReveal,
} from './ui/MotionPrimitives';

export function CoffeeExperience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="relative bg-cream px-3 py-4 sm:px-5 sm:py-6"
    >
      <div className="mx-auto max-w-[1440px] overflow-hidden rounded-[28px] bg-espresso-dark p-5 text-cream sm:rounded-[34px] sm:p-8 lg:p-10">
        {/* Tight Dark Bento Grid: balanced 1-col mobile, 2x2 tablet, 5+7 / 3+3+3+3 desktop */}
        <div className="grid grid-cols-1 items-stretch gap-3.5 sm:grid-cols-2 sm:gap-4 lg:grid-cols-12">
          {/* Header Cell */}
          <div className="flex h-full flex-col justify-between rounded-[22px] bg-cream/[0.04] p-6 sm:col-span-2 sm:p-8 lg:col-span-5">
            <div>
              <EditorialReveal>
                <p className="mb-3 text-[11px] font-bold tracking-[0.2em] text-warm-orange uppercase">
                  The Roastery &amp; Bar
                </p>
              </EditorialReveal>
              <h2
                id="experience-heading"
                className="font-display-tight text-[clamp(2.5rem,5.5vw,4.5rem)] text-cream"
              >
                <MaskedTextReveal>CRAFT IN</MaskedTextReveal>
                <MaskedTextReveal delay={0.08} className="text-warm-orange">
                  EVERY CUP.
                </MaskedTextReveal>
              </h2>
            </div>

            <p className="mt-6 text-[14.5px] leading-[1.65] text-cream/76">
              We calibrate extraction every morning with remineralized water,
              weighed doses, and rested seasonal lots poured into warmed
              stoneware.
            </p>
          </div>

          {/* Wide Barista Action Photo Cell */}
          <div className="h-full overflow-hidden rounded-[22px] bg-charcoal sm:col-span-2 lg:col-span-7">
            <EditorialImageReveal className="h-full">
              <img
                src={EXPERIENCE_MEDIA.barista.image}
                alt={EXPERIENCE_MEDIA.barista.alt}
                loading="lazy"
                className="aspect-[3/2] h-full w-full object-cover lg:aspect-auto lg:min-h-[360px]"
              />
            </EditorialImageReveal>
          </div>

          {/* Bottom 4 Interlocking Craft Pillar Cells */}
          {EXPERIENCE_PILLARS.map((pillar, idx) => (
            <EditorialReveal
              key={pillar.index}
              delay={0.05 * idx}
              className={`flex h-full flex-col justify-between rounded-[22px] p-6 sm:col-span-1 lg:col-span-3 ${
                idx === 1
                  ? 'bg-burnt text-cream'
                  : 'border border-cream/12 bg-cream/[0.05] text-cream'
              }`}
            >
              <span
                className={`font-serif text-sm italic ${
                  idx === 1 ? 'text-cream/80' : 'text-warm-orange'
                }`}
              >
                {pillar.index}
              </span>
              <div className="mt-6">
                <h3 className="font-display text-[1.4rem] leading-[1.04] tracking-tight">
                  {pillar.title}
                </h3>
                <p
                  className={`mt-2 text-[13.5px] leading-[1.6] ${
                    idx === 1 ? 'text-cream/88' : 'text-cream/72'
                  }`}
                >
                  {pillar.detail}
                </p>
              </div>
            </EditorialReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
