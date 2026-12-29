const MARQUEE_ITEMS = [
  '850 m to Kandy Railway Station',
  '9.1 Staff Score',
  'Private Kitchenettes',
  'Free Private Parking',
  '24-Hour Front Desk',
  'Deiyannewela, Kandy',
  'Family-Run Stay',
] as const;

export function KandyMarquee() {
  const repeated = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div
      className="marquee-wrap relative overflow-hidden border-y border-white/10 bg-emerald-band py-3.5 text-[#F4EFE8]"
      aria-label="Property highlights"
    >
      <div className="marquee-track flex items-center gap-10 whitespace-nowrap">
        {repeated.map((item, idx) => (
          <span
            key={`${item}-${idx}`}
            className="inline-flex items-center gap-10 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#F5F1E8]/90"
          >
            <span>{item}</span>
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 shrink-0 rotate-45 bg-[#E0AD5B]"
            />
          </span>
        ))}
      </div>
    </div>
  );
}
