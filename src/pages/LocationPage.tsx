import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import {
  ALL_DISTANCES,
  EXTERNAL_LINKS,
  PROPERTY,
  RATINGS,
  type DistanceItem,
} from '../data/hotel';
import { PageHeaderBand } from '../components/PageHeaderBand';
import { CountUp } from '../components/CountUp';
import { HairlineRule, LUXURY_EASE } from '../components/MotionPrimitives';
import { Reveal } from '../components/Reveal';
import { TiltCard } from '../components/SpatialPrimitives';

type DistanceTab = 'all' | 'transport' | 'landmark' | 'dining' | 'airport';

const DISTANCE_TABS: { id: DistanceTab; label: string }[] = [
  { id: 'all', label: `All (${ALL_DISTANCES.length})` },
  {
    id: 'transport',
    label: `Transport (${ALL_DISTANCES.filter((d) => d.category === 'transport').length})`,
  },
  {
    id: 'landmark',
    label: `Landmarks (${ALL_DISTANCES.filter((d) => d.category === 'landmark').length})`,
  },
  {
    id: 'dining',
    label: `Dining (${ALL_DISTANCES.filter((d) => d.category === 'dining').length})`,
  },
  {
    id: 'airport',
    label: `Airports (${ALL_DISTANCES.filter((d) => d.category === 'airport').length})`,
  },
];

const CATEGORY_META: Record<
  DistanceItem['category'],
  { title: string; subtitle: string }
> = {
  transport: {
    title: 'Public Transport',
    subtitle: 'Rail and intercity bus access around central Kandy.',
  },
  landmark: {
    title: 'Landmarks & Attractions',
    subtitle: 'Parks, heritage sites, museums, and gardens from central Kandy.',
  },
  dining: {
    title: 'Nearby Restaurants & Cafes',
    subtitle: 'External options within walking distance — no on-site restaurant.',
  },
  airport: {
    title: 'Airports & Seaplane Bases',
    subtitle: 'Regional seaplane bases and international airport transfers.',
  },
};

const CATEGORY_ORDER: DistanceItem['category'][] = ['transport', 'landmark', 'dining', 'airport'];

export function LocationPage() {
  const [activeTab, setActiveTab] = useState<DistanceTab>('all');
  const [copied, setCopied] = useState(false);

  async function handleCopyAddress() {
    try {
      await navigator.clipboard.writeText(PROPERTY.address);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = PROPERTY.address;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'absolute';
      textarea.style.left = '-9999px';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  }

  const groupedDistances = useMemo(() => {
    const categories = activeTab === 'all' ? CATEGORY_ORDER : [activeTab];
    return categories.map((category) => ({
      category,
      ...CATEGORY_META[category],
      items: ALL_DISTANCES.filter((item) => item.category === category),
    }));
  }, [activeTab]);

  return (
    <div className="bg-page">
      <PageHeaderBand
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Location' }]}
        title="Location & Kandy Guide"
        subtitle={
          <div className="space-y-1">
            <p className="text-[#F5F1E8]">{PROPERTY.address}</p>
            <p className="text-[13px] text-[#B9C6BE]">Plus Code: {PROPERTY.plusCode}</p>
          </div>
        }
        aside={
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleCopyAddress}
              className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-[2px] border border-white/25 px-4 text-[13px] font-medium text-[#F5F1E8] transition-colors hover:border-[#D6B265] hover:text-[#D6B265]"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#D6B265]" aria-hidden="true" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  Copy Address
                </>
              )}
            </button>

            <a
              href={EXTERNAL_LINKS.googleMaps}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-shimmer inline-flex h-10 items-center gap-1.5 rounded-[2px] bg-[#D6B265] px-5 text-[13px] font-semibold text-[#0B120F] transition-colors hover:bg-[#E3C47D]"
            >
              Open in Google Maps
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        }
      />

      {/* Colored Score Tiles */}
      <section aria-label="Location rating highlights" className="theme-surface border-b border-hairline bg-surface">
        <div className="mx-auto max-w-[1360px] px-6 py-10 sm:px-10 lg:px-14">
          <dl className="grid grid-cols-1 gap-5 sm:grid-cols-3">
            <TiltCard maxTilt={3} sheen edgeGlow className="rounded-[2px]">
              <div className="h-full rounded-[2px] border-t-[3px] border-t-accent-emerald bg-botanical p-6">
                <dt className="font-serif text-[40px] font-normal leading-none text-accent-emerald dark:text-[#66C79A]">
                  <CountUp to={RATINGS.googleMaps.neighborhoodLocationScore} decimals={1} />
                </dt>
                <dd className="mt-2 text-[13px] text-muted">
                  Google Neighborhood Score ({RATINGS.googleMaps.neighborhoodLabel})
                </dd>
              </div>
            </TiltCard>
            <TiltCard maxTilt={3} sheen edgeGlow className="rounded-[2px]">
              <div className="h-full rounded-[2px] border-t-[3px] border-t-terracotta bg-blush p-6">
                <dt className="font-serif text-[40px] font-normal leading-none text-terracotta">
                  <CountUp to={RATINGS.bookingCom.subRatings[2].score} decimals={1} suffix=" / 10" />
                </dt>
                <dd className="mt-2 text-[13px] text-muted">
                  Booking.com Location sub-rating
                </dd>
              </div>
            </TiltCard>
            <TiltCard maxTilt={3} sheen edgeGlow className="rounded-[2px]">
              <div className="h-full rounded-[2px] border-t-[3px] border-t-gold bg-sand p-6">
                <dt className="font-serif text-[40px] font-normal leading-none text-gold">
                  <CountUp to={RATINGS.bookingCom.couplesLocationRating} decimals={1} />
                </dt>
                <dd className="mt-2 text-[13px] text-muted">
                  Couples Trip Location Rating (Booking.com)
                </dd>
              </div>
            </TiltCard>
          </dl>
        </div>
      </section>

      {/* Botanical Sage Map Showcase Band (100% FLAT iframe) */}
      <section className="theme-surface bg-botanical py-14 lg:py-20">
        <div className="mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-14">
          <div className="h-[280px] w-full overflow-hidden rounded-[2px] border border-hairline bg-surface shadow-[0_20px_42px_-26px_rgba(11,18,15,0.45)] sm:aspect-[16/9] sm:h-auto sm:min-h-[420px]">
            <iframe
              title="Mount View Inn location map on Google Maps"
              src={EXTERNAL_LINKS.googleMapsEmbedSrc}
              width="600"
              height="450"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              className="h-full w-full"
            />
          </div>
        </div>
      </section>

      {/* Categorized Distance Ledger */}
      <section className="mx-auto max-w-[1360px] px-6 py-20 sm:px-10 lg:px-14 lg:py-24">
        <div className="flex flex-col justify-between gap-6 border-b border-hairline pb-6 md:flex-row md:items-end">
          <div>
            <p className="inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-terracotta">
              <span aria-hidden="true" className="h-px w-7 bg-terracotta" />
              Distances
            </p>
            <h2 className="mt-2 font-serif text-[32px] font-normal leading-tight text-ink sm:text-[38px]">
              Nearby transport, sights & dining
            </h2>
          </div>

          <div role="tablist" aria-label="Filter distances by category" className="flex flex-wrap gap-6">
            {DISTANCE_TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative cursor-pointer pb-2 text-[13px] font-semibold tracking-[0.02em] transition-colors ${
                    isActive
                      ? 'text-accent-emerald dark:text-gold'
                      : 'text-muted hover:text-ink'
                  }`}
                >
                  {tab.label}
                  {isActive && (
                    <motion.span
                      layoutId="location-filter-line"
                      transition={{ duration: 0.3, ease: LUXURY_EASE }}
                      aria-hidden="true"
                      className="absolute right-0 bottom-0 left-0 h-[2px] bg-terracotta"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-14 space-y-16">
          {groupedDistances.map((group) => (
            <Reveal key={group.category}>
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
                <div className="lg:col-span-4">
                  <h3 className="font-serif text-[26px] font-medium text-ink">
                    {group.title}
                  </h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-muted">
                    {group.subtitle}
                  </p>
                </div>

                <div className="lg:col-span-8">
                  <dl>
                    {group.items.map((item, idx) => (
                      <div key={item.name}>
                        <div className="flex flex-col justify-between gap-1 py-4 sm:flex-row sm:items-baseline sm:gap-6">
                          <dt className="text-[14px] font-medium text-ink">
                            {item.name}
                            {item.note && (
                              <span className="mt-0.5 block text-[12px] font-normal text-muted">
                                {item.note}
                              </span>
                            )}
                          </dt>
                          <dd className="shrink-0 font-serif text-[19px] font-medium tabular-nums text-accent-emerald dark:text-gold">
                            {item.distance}
                          </dd>
                        </div>
                        {idx < group.items.length - 1 && <HairlineRule />}
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <p className="mt-14 border-l-2 border-terracotta pl-4 text-[13px] leading-relaxed text-muted">
          Note on estimates: Kandy Colombo Intercity Bus Station (~890 m), Temple of the
          Sacred Tooth Relic (~1.7 km), and Bandaranaike International Airport (~83 km) are
          Agoda estimates. Kandy railway station is listed at 850 m on Booking.com (Agoda
          estimates ~500 m). Actual walking and driving distances may vary.
        </p>
      </section>
    </div>
  );
}
