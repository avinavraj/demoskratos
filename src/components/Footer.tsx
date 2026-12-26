import { useState, type FormEvent } from 'react';
import { ArrowRight, ArrowUp, Check } from 'lucide-react';
import { BRAND, NAV_ITEMS, VISIT_INFO } from '../data/cafeData';
import { EditorialReveal } from './ui/MotionPrimitives';

function FooterBeanMark() {
  return (
    <svg
      viewBox="0 0 36 28"
      fill="none"
      aria-hidden="true"
      className="h-7 w-9 shrink-0"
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
        stroke="#28221E"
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
        stroke="#28221E"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) return;
    setSubscribed(true);
    setEmail('');
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative overflow-hidden bg-charcoal pt-16 text-cream sm:pt-24">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Top Row: Brand Story + Roast Notes Newsletter */}
        <div className="grid grid-cols-1 gap-10 border-b border-cream/12 pb-14 lg:grid-cols-12 lg:items-end">
          <EditorialReveal className="lg:col-span-6">
            <a
              href="#top"
              className="inline-flex items-center gap-2.5 text-cream transition-opacity hover:opacity-85"
            >
              <FooterBeanMark />
              <span className="font-display text-3xl tracking-tight sm:text-4xl">
                {BRAND.fullName}
              </span>
            </a>
            <p className="mt-4 max-w-md text-[15px] leading-relaxed text-cream/68">
              {BRAND.tagline} Walk-in espresso bar, slow filter pours, and
              whole-bean bags roasted on site.
            </p>
          </EditorialReveal>

          <EditorialReveal delay={0.08} className="lg:col-span-5 lg:col-start-8">
            <p className="text-[11px] font-bold tracking-[0.18em] text-warm-orange uppercase">
              Tuesday Roast Notes
            </p>
            <p className="mt-1.5 text-[13.5px] text-cream/62">
              One short email when a new micro-lot hits the bar.
            </p>
            {subscribed ? (
              <p className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-cream">
                <Check className="h-4 w-4 text-warm-orange" aria-hidden="true" />
                <span>You&rsquo;re on the list. Demo only: nothing was sent.</span>
              </p>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="mt-4 flex items-center gap-2 border-b border-cream/25 pb-2 focus-within:border-warm-orange"
              >
                <label htmlFor="newsletter-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email address"
                  className="w-full bg-transparent text-[15px] text-cream placeholder:text-cream/38 focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Subscribe to roast notes"
                  className="group inline-flex shrink-0 cursor-pointer items-center gap-1.5 text-[11px] font-bold tracking-[0.14em] text-warm-orange uppercase transition-colors hover:text-cream"
                >
                  <span>Join</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </button>
              </form>
            )}
          </EditorialReveal>
        </div>

        {/* Middle Structured Columns */}
        <div className="grid grid-cols-2 gap-x-8 gap-y-10 py-14 sm:grid-cols-4 lg:py-16">
          <div>
            <h3 className="text-[11px] font-bold tracking-[0.18em] text-cream/42 uppercase">
              Cafe
            </h3>
            <ul className="mt-4 space-y-2.5 text-[14.5px]">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-cream/82 transition-colors hover:text-warm-orange"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-[11px] font-bold tracking-[0.18em] text-cream/42 uppercase">
              Hours
            </h3>
            <dl className="mt-4 space-y-2.5 text-[14px]">
              {VISIT_INFO.hours.map((entry) => (
                <div key={entry.days}>
                  <dt className="text-cream/55">{entry.days}</dt>
                  <dd className="text-cream/88 tabular-nums">{entry.time}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div>
            <h3 className="text-[11px] font-bold tracking-[0.18em] text-cream/42 uppercase">
              Visit
            </h3>
            <div className="mt-4 space-y-1.5 text-[14px] text-cream/80">
              <p>{VISIT_INFO.addressLines[0]}</p>
              <p>{VISIT_INFO.addressLines[1]}</p>
              <p>{VISIT_INFO.addressLines[2]}</p>
              <p className="pt-2">
                <a
                  href={`tel:${VISIT_INFO.contact.phone.replace(/[^\d+]/g, '')}`}
                  className="tabular-nums transition-colors hover:text-warm-orange"
                >
                  {VISIT_INFO.contact.phone}
                </a>
              </p>
            </div>
          </div>

          <div>
            <h3 className="text-[11px] font-bold tracking-[0.18em] text-cream/42 uppercase">
              Connect
            </h3>
            <ul className="mt-4 space-y-2.5 text-[14.5px]">
              <li>
                <a
                  href={`mailto:${VISIT_INFO.contact.email}`}
                  className="text-cream/82 transition-colors hover:text-warm-orange"
                >
                  Email Us
                </a>
              </li>
              {VISIT_INFO.socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target={social.href.startsWith('http') ? '_blank' : undefined}
                    rel={
                      social.href.startsWith('http')
                        ? 'noopener noreferrer'
                        : undefined
                    }
                    className="text-cream/82 transition-colors hover:text-warm-orange"
                  >
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Legal & Back-to-Top Bar */}
        <div className="flex flex-col items-start justify-between gap-4 border-t border-cream/12 py-6 text-[11.5px] font-medium text-cream/48 sm:flex-row sm:items-center">
          <p>
            &copy; {BRAND.year} {BRAND.fullName} &middot; {BRAND.neighborhood},{' '}
            {BRAND.city}
          </p>
          <div className="flex items-center gap-6">
            <a
              href={BRAND.creditUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-cream/62 transition-colors hover:text-warm-orange"
            >
              {BRAND.creditLabel}
            </a>
            <button
              type="button"
              onClick={scrollToTop}
              className="group inline-flex cursor-pointer items-center gap-1.5 text-cream/72 transition-colors hover:text-warm-orange"
            >
              <span>Back to top</span>
              <ArrowUp
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </button>
          </div>
        </div>
      </div>

      {/* Tasteful Oversized Monumental Wordmark Crop */}
      <div
        aria-hidden="true"
        className="pointer-events-none mx-auto max-w-[1680px] overflow-hidden px-4 pt-2 select-none"
      >
        <p className="font-display text-center text-[clamp(4.8rem,18vw,17.5rem)] leading-[0.78] tracking-[-0.02em] text-cream/[0.06] whitespace-nowrap">
          {BRAND.name} <span className="text-warm-orange/[0.1]">COFFEE</span>
        </p>
      </div>
    </footer>
  );
}
