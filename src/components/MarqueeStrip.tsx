const MARQUEE_ITEMS = [
  'Gedeb · Ethiopia',
  'Huila · Colombia',
  'Tarrazú · Costa Rica',
  'Roasted Every Tuesday',
  'Pearl District · Portland',
  'Open Daily at 7 AM',
];

export function MarqueeStrip() {
  const track = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div
      aria-hidden="true"
      className="relative z-20 overflow-hidden border-y border-cream/10 bg-espresso-dark py-3.5 text-cream"
    >
      <div className="animate-marquee items-center gap-12">
        {track.map((label, idx) => (
          <div key={`${label}-${idx}`} className="flex items-center gap-12">
            <span className="text-[11.5px] font-semibold tracking-[0.2em] text-cream/92 uppercase whitespace-nowrap">
              {label}
            </span>
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-warm-orange" />
          </div>
        ))}
      </div>
    </div>
  );
}
