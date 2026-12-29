import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { EXTERNAL_LINKS, RATINGS, REVIEWS } from '../data/hotel';
import { PageHeaderBand } from '../components/PageHeaderBand';
import { CountUp } from '../components/CountUp';
import { LUXURY_EASE } from '../components/MotionPrimitives';
import { Reveal } from '../components/Reveal';
import { TiltCard } from '../components/SpatialPrimitives';

type SourceFilter = 'all' | 'Booking.com' | 'Google';

const SOURCE_TABS: { id: SourceFilter; label: string }[] = [
  { id: 'all', label: `All (${REVIEWS.length})` },
  {
    id: 'Booking.com',
    label: `Booking.com (${REVIEWS.filter((r) => r.source === 'Booking.com').length})`,
  },
  {
    id: 'Google',
    label: `Google (${REVIEWS.filter((r) => r.source === 'Google').length})`,
  },
];

const SUB_BAR_COLORS = [
  'bg-[#224B68] dark:bg-[#4C8AB5]',
  'bg-[#E0AD5B]',
  'bg-[#A64329] dark:bg-[#DC7254]',
] as const;

export function ReviewsPage() {
  const [sourceFilter, setSourceFilter] = useState<SourceFilter>('all');

  const filteredReviews = useMemo(() => {
    if (sourceFilter === 'all') return REVIEWS;
    return REVIEWS.filter((review) => review.source === sourceFilter);
  }, [sourceFilter]);

  const maxBreakdownCount = Math.max(
    ...RATINGS.bookingCom.breakdown.map((item) => item.count)
  );

  return (
    <div className="bg-page">
      <PageHeaderBand
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Reviews' }]}
        title="Guest Ratings & Reviews"
        subtitle="Published scores from Booking.com and Google Maps alongside de-duplicated guest excerpts, including candid feedback on central road location and room amenities."
        aside={
          <div className="flex flex-wrap gap-5 text-[13px] font-medium">
            <a
              href={EXTERNAL_LINKS.bookingCom}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[#F4EFE8] underline decoration-[#E0AD5B]/50 underline-offset-4 transition-colors hover:text-[#E0AD5B]"
            >
              Booking.com
              <ArrowUpRight className="h-3.5 w-3.5 text-[#DC7254]" aria-hidden="true" />
            </a>
            <a
              href={EXTERNAL_LINKS.googleMaps}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[#F4EFE8] underline decoration-[#E0AD5B]/50 underline-offset-4 transition-colors hover:text-[#E0AD5B]"
            >
              Google Maps
              <ArrowUpRight className="h-3.5 w-3.5 text-[#DC7254]" aria-hidden="true" />
            </a>
          </div>
        }
      />

      {/* Deep Hill Emerald Ratings Overview Band */}
      <section className="theme-surface border-t border-white/10 bg-emerald-band py-16 text-[#F5F1E8] lg:py-24">
        <div className="mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <TiltCard maxTilt={2.5} sheen edgeGlow className="rounded-[2px] lg:col-span-7">
              <div className="h-full rounded-[2px] border border-white/14 bg-white/[0.05] p-6 backdrop-blur-sm sm:p-8">
                <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-white/14 pb-6">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#E0AD5B]">
                      Booking.com
                    </p>
                    <p className="mt-2 font-serif text-[64px] font-normal leading-none text-[#F4EFE8] sm:text-[74px]">
                      <CountUp to={RATINGS.bookingCom.score} decimals={1} />
                      <span className="text-[24px] text-[#AEBCC9]"> / 10</span>
                    </p>
                  </div>
                  <div className="text-left sm:text-right">
                    <p className="text-[16px] font-semibold text-[#E0AD5B]">
                      {RATINGS.bookingCom.label}
                    </p>
                    <p className="mt-1 text-[13px] text-[#D4DCE3] tabular-nums">
                      <CountUp to={RATINGS.bookingCom.reviewCount} /> verified reviews
                    </p>
                  </div>
                </div>

                <ul className="mt-8 space-y-4">
                  {RATINGS.bookingCom.breakdown.map((row, idx) => {
                    const pct = row.count / maxBreakdownCount;
                    return (
                      <li
                        key={row.label}
                        className="grid grid-cols-[126px_1fr_44px] items-center gap-4 text-[13px]"
                      >
                        <span className="text-[#F4EFE8]">
                          {row.label}{' '}
                          <span className="tabular-nums text-[#AEBCC9]">({row.scoreRange})</span>
                        </span>
                        <div className="h-[4px] overflow-hidden rounded-full bg-white/15">
                          <motion.div
                            initial={{ scaleX: 0 }}
                            whileInView={{ scaleX: pct }}
                            viewport={{ once: true, amount: 'some' }}
                            transition={{
                              duration: 0.75,
                              delay: idx * 0.06,
                              ease: LUXURY_EASE,
                            }}
                            className="h-full origin-left rounded-full bg-[#E0AD5B]"
                            aria-hidden="true"
                          />
                        </div>
                        <span className="text-right tabular-nums text-[#E0AD5B]">
                          {row.count}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </TiltCard>

            <div className="flex flex-col justify-between gap-6 lg:col-span-5">
              <TiltCard maxTilt={2.5} sheen edgeGlow className="rounded-[2px]">
                <div className="rounded-[2px] border border-white/14 bg-white/[0.05] p-6 backdrop-blur-sm sm:p-8">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#DC7254]">
                    Google Maps
                  </p>
                  <p className="mt-2 font-serif text-[64px] font-normal leading-none text-[#F4EFE8] sm:text-[72px]">
                    <CountUp to={RATINGS.googleMaps.score} decimals={1} />
                    <span className="text-[24px] text-[#AEBCC9]"> / 5</span>
                  </p>
                  <p className="mt-2 text-[14px] text-[#D4DCE3] tabular-nums">
                    Based on <CountUp to={RATINGS.googleMaps.reviewCount} /> Google reviews ·
                    Neighborhood score{' '}
                    <span className="font-semibold text-[#E0AD5B]">
                      {RATINGS.googleMaps.neighborhoodLocationScore.toFixed(1)}
                    </span>
                  </p>
                </div>
              </TiltCard>

              <div className="rounded-[2px] border border-terracotta/30 bg-blush p-6 text-ink">
                <h2 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-terracotta">
                  Good to know before you book
                </h2>
                <ul className="mt-3.5 space-y-2 text-[13px] leading-relaxed text-muted">
                  <li>Check A/C availability per room — only two categories explicitly list air conditioning.</li>
                  <li>Central main-road location on William Gopallawa Mawatha for quick town access.</li>
                  <li>Cash-only payment on arrival; no credit card required on listed rates.</li>
                  <li>Confirm breakfast options, parking space, and arrival time when booking.</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Surface 7 Sub-Rating Bars */}
      <section className="theme-surface border-b border-hairline bg-surface py-16 lg:py-20">
        <div className="mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-14">
          <h2 className="font-serif text-[28px] font-normal text-ink sm:text-[34px]">
            Booking.com category scores
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-x-12 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
            {RATINGS.bookingCom.subRatings.map((item, idx) => (
              <div key={item.label}>
                <div className="flex items-baseline justify-between gap-4 text-[14px]">
                  <span className="font-medium text-ink">{item.label}</span>
                  <span className="font-serif text-[20px] font-medium tabular-nums text-accent-emerald dark:text-gold">
                    {item.score.toFixed(1)}
                  </span>
                </div>
                <div className="mt-2 h-[4px] overflow-hidden rounded-full bg-hairline">
                  <motion.div
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: item.score / 10 }}
                    viewport={{ once: true, amount: 'some' }}
                    transition={{
                      duration: 0.72,
                      delay: idx * 0.05,
                      ease: LUXURY_EASE,
                    }}
                    className={`h-full origin-left rounded-full ${
                      SUB_BAR_COLORS[idx % SUB_BAR_COLORS.length]
                    }`}
                    aria-hidden="true"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Alternating Sand / Surface Review Quotes */}
      <section className="theme-surface bg-sand py-20 lg:py-24">
        <div className="mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-14">
          <div className="flex flex-col justify-between gap-6 border-b border-hairline pb-6 md:flex-row md:items-end">
            <div>
              <p className="inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-terracotta">
                <span aria-hidden="true" className="h-px w-7 bg-terracotta" />
                Excerpts
              </p>
              <h2 className="mt-2 font-serif text-[32px] font-normal text-ink sm:text-[38px]">
                Verified guest voices
              </h2>
            </div>

            <div role="tablist" aria-label="Filter reviews by platform" className="flex flex-wrap gap-6">
              {SOURCE_TABS.map((tab) => {
                const isActive = sourceFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSourceFilter(tab.id)}
                    className={`relative cursor-pointer pb-2 text-[13px] font-semibold tracking-[0.02em] transition-colors ${
                      isActive
                        ? 'text-accent-emerald dark:text-gold'
                        : 'text-muted hover:text-ink'
                    }`}
                  >
                    {tab.label}
                    {isActive && (
                      <motion.span
                        layoutId="reviews-filter-line"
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

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            {filteredReviews.map((review, index) => (
              <Reveal key={review.id} delay={Math.min(index * 0.03, 0.12)}>
                <TiltCard maxTilt={2.5} sheen className="h-full rounded-[2px]">
                  <article
                    className={`flex h-full flex-col justify-between rounded-[2px] border bg-surface p-7 ${
                      review.candidNote
                        ? 'border-terracotta/40 border-l-[3px] border-l-terracotta'
                        : 'border-hairline'
                    }`}
                  >
                    <div>
                      {review.candidNote && (
                        <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-terracotta">
                          Candid guest note
                        </p>
                      )}
                      <span
                        aria-hidden="true"
                        className="block font-serif text-[52px] leading-none text-terracotta/70 -mb-5"
                      >
                        “
                      </span>
                      <blockquote className="font-serif text-[19px] font-normal leading-[1.58] text-ink">
                        {review.quote}
                      </blockquote>
                    </div>

                    <footer className="mt-6 flex items-baseline justify-between gap-4 border-t border-hairline pt-4 text-[13px] text-muted">
                      <p>
                        <span className="font-semibold text-ink">{review.author}</span>
                        {review.country ? ` · ${review.country}` : ''} · {review.dateLabel}
                      </p>
                      <span className="shrink-0 rounded-[2px] bg-botanical px-2.5 py-0.5 text-[11px] font-semibold tabular-nums text-accent-emerald dark:text-gold">
                        {review.source}
                        {review.ratingLabel ? ` · ${review.ratingLabel}` : ''}
                      </span>
                    </footer>
                  </article>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
