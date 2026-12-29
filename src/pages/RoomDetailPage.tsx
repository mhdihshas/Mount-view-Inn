import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, Phone } from 'lucide-react';
import {
  HOUSE_RULES,
  IMAGES,
  PROPERTY,
  ROOMS,
  SAMPLE_RATE_WINDOW,
} from '../data/hotel';
import { useBookingDrawer } from '../context/BookingDrawerContext';
import { useCurrency } from '../context/CurrencyContext';
import { PageHeaderBand } from '../components/PageHeaderBand';
import { Reveal } from '../components/Reveal';
import { DepthReveal, TiltCard } from '../components/SpatialPrimitives';
import { ShutterImage } from '../components/ShutterImage';

const SUPPORTING_PHOTOS = [
  {
    ...IMAGES.kitchen,
    label: 'Shared reference — Kitchen & dining',
    cropTerrace: false,
  },
  {
    ...IMAGES.bathroom,
    label: 'Shared reference — Ensuite bathroom',
    cropTerrace: false,
  },
  {
    ...IMAGES.terraceView,
    label: 'Shared reference — Terrace & hills',
    cropTerrace: true,
  },
] as const;

export function RoomDetailPage() {
  const { slug } = useParams();
  const { openDrawer } = useBookingDrawer();
  const { formatPrice, formatRateNote } = useCurrency();
  const rateNote = formatRateNote();
  const room = ROOMS.find((item) => item.slug === slug);

  if (!room) {
    return (
      <div className="bg-page">
        <PageHeaderBand
          breadcrumbs={[
            { label: 'Home', to: '/' },
            { label: 'Rooms', to: '/rooms' },
            { label: 'Not found' },
          ]}
          title="Room not found"
          subtitle="The room link you opened does not match any of the six listed room categories at Mount View Inn."
        />
        <div className="mx-auto max-w-[1360px] px-6 py-16 sm:px-10 lg:px-14">
          <Link
            to="/rooms"
            className="btn-shimmer inline-flex h-11 items-center gap-2 rounded-[2px] bg-cta px-6 text-[13px] font-semibold text-cta-fg transition-colors hover:bg-cta-hover"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to all rooms
          </Link>
        </div>
      </div>
    );
  }

  const sizeLabel = room.sizeSqm ? `${room.sizeSqm} m²` : 'Not specified';
  const viewFeatures = room.features.filter((feature) => feature.toLowerCase().includes('view'));
  const viewsLabel = viewFeatures.length > 0 ? viewFeatures.join(', ') : 'Not listed';
  const otherRooms = ROOMS.filter((item) => item.slug !== room.slug).slice(0, 3);
  const compactRules = HOUSE_RULES.filter((rule) =>
    ['Check-in', 'Check-out', 'Payment', 'Pets', 'Cots & Extra Beds'].includes(rule.label)
  );

  // All 6 room images on disk are landscape (1.33 - 1.87 ratio)
  const mainImageFrameClass =
    room.slug === 'family-room' || room.slug === 'budget-single-room'
      ? 'aspect-[16/9]'
      : 'aspect-[4/3]';

  return (
    <div className="bg-page">
      <PageHeaderBand
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Rooms', to: '/rooms' },
          { label: room.name },
        ]}
        title={room.name}
        subtitle={room.summary}
        aside={
          <div className="border-l-2 border-[#E0AD5B] pl-4 lg:border-r-2 lg:border-l-0 lg:pr-4 lg:pl-0 lg:text-right">
            <p className="font-serif text-[34px] font-normal leading-none text-[#E0AD5B] tabular-nums">
              {formatPrice(room.samplePriceUsd2Nights)}
            </p>
            <p className="mt-1.5 text-[12px] text-[#D0DCD4] tabular-nums">
              2 nights sample (~{formatPrice(room.samplePricePerNightUsd)}/night)
            </p>
          </div>
        }
      />

      <div className="mx-auto max-w-[1360px] px-6 py-14 sm:px-10 lg:px-14 lg:py-20">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <figure>
              <ShutterImage
                src={room.image.src}
                alt={room.image.alt}
                width={room.image.width}
                height={room.image.height}
                immediate
                loading="eager"
                fetchPriority="high"
                className={`${mainImageFrameClass} rounded-[10px] bg-photo-mat shadow-[0_20px_42px_-26px_rgba(11,18,15,0.45)]`}
                imgClassName="h-full w-full object-cover object-center contrast-[1.06] saturate-[1.06]"
              />
              <figcaption className="mt-3 text-[12px] text-muted">
                Listed photo for {room.name}.
              </figcaption>
            </figure>

            <section className="mt-12 border-t border-hairline pt-8" aria-label="Property reference photos">
              <h2 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-terracotta">
                Shared & property reference photos
              </h2>
              <div className="mt-5 grid grid-cols-1 gap-6 sm:grid-cols-3">
                {SUPPORTING_PHOTOS.map((photo, idx) => (
                  <DepthReveal key={photo.src} delay={idx * 0.05}>
                    <TiltCard maxTilt={2.5} sheen>
                      <figure>
                        <div className="aspect-[4/3] overflow-hidden rounded-[2px] bg-photo-mat">
                          <img
                            src={photo.src}
                            alt={photo.alt}
                            width={photo.width}
                            height={photo.height}
                            loading="lazy"
                            className={`h-full w-full contrast-[1.05] saturate-[1.06] ${
                              photo.cropTerrace
                                ? 'origin-top-left scale-[1.24] object-cover object-[18%_28%]'
                                : 'object-cover object-center'
                            }`}
                          />
                        </div>
                        <figcaption className="mt-2.5 text-[12px] text-muted">
                          {photo.label}
                        </figcaption>
                      </figure>
                    </TiltCard>
                  </DepthReveal>
                ))}
              </div>
            </section>

            {/* Warm Sand Spec Highlights */}
            <section className="mt-14 rounded-[2px] bg-sand p-7 sm:p-9">
              <h2 className="font-serif text-[30px] font-normal text-ink">Specifications</h2>
              <dl className="mt-6 grid grid-cols-1 border-y border-hairline text-[14px] sm:grid-cols-2 sm:gap-x-12">
                <div className="flex justify-between gap-4 border-b border-hairline py-4">
                  <dt className="text-muted">Guests</dt>
                  <dd className="tabular-nums font-medium text-ink">
                    Max {room.maxGuests} {room.maxGuests === 1 ? 'guest' : 'guests'}
                  </dd>
                </div>
                <div className="flex justify-between gap-4 border-b border-hairline py-4">
                  <dt className="text-muted">Area</dt>
                  <dd className="tabular-nums font-medium text-ink">{sizeLabel}</dd>
                </div>
                <div className="flex justify-between gap-4 border-b border-hairline py-4">
                  <dt className="text-muted">Beds</dt>
                  <dd className="text-right font-medium text-ink">{room.bedConfig}</dd>
                </div>
                <div className="flex justify-between gap-4 border-b border-hairline py-4">
                  <dt className="text-muted">Air Conditioning</dt>
                  <dd className="text-right">
                    {room.hasAC === true ? (
                      <span className="rounded-[2px] bg-[#224B68] px-2 py-0.5 text-[12px] font-semibold text-[#FAF6F0] dark:bg-[#4C8AB5] dark:text-[#0D151E]">
                        A/C Included
                      </span>
                    ) : (
                      <span className="rounded-[2px] bg-[var(--badge-amber-bg)] px-2 py-0.5 text-[12px] font-semibold text-[var(--badge-amber-fg)]">
                        Confirm A/C
                      </span>
                    )}
                  </dd>
                </div>
                <div className="flex justify-between gap-4 border-b border-hairline py-4">
                  <dt className="text-muted">Private Kitchen</dt>
                  <dd className="font-medium text-accent-emerald dark:text-gold">
                    {room.features.includes('Private kitchen') ? 'Included' : 'Not listed'}
                  </dd>
                </div>
                <div className="flex justify-between gap-4 border-b border-hairline py-4">
                  <dt className="text-muted">Ensuite Bathroom</dt>
                  <dd className="font-medium text-accent-emerald dark:text-gold">
                    {room.features.includes('Ensuite bathroom') ? 'Included' : 'Not listed'}
                  </dd>
                </div>
                <div className="flex justify-between gap-4 py-4 sm:col-span-2">
                  <dt className="text-muted">Views</dt>
                  <dd className="text-right font-medium text-ink">{viewsLabel}</dd>
                </div>
              </dl>
            </section>

            <section className="mt-12">
              <h2 className="font-serif text-[30px] font-normal text-ink">Included features</h2>
              <ul className="mt-5 grid grid-cols-1 gap-x-8 gap-y-3 sm:grid-cols-2">
                {room.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2.5 text-[14px] text-ink">
                    <Check className="h-4 w-4 shrink-0 text-terracotta" aria-hidden="true" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="mt-14 border-t border-hairline pt-10">
              <h2 className="font-serif text-[30px] font-normal text-ink">Good to know</h2>
              <dl className="mt-6 divide-y divide-hairline border-y border-hairline text-[14px]">
                {compactRules.map((rule) => (
                  <div key={rule.label} className="py-4">
                    <div className="flex flex-col gap-0.5 sm:flex-row sm:justify-between sm:gap-6">
                      <dt className="font-medium text-ink">{rule.label}</dt>
                      <dd className="text-muted sm:text-right">{rule.value}</dd>
                    </div>
                    {rule.note && (
                      <p className="mt-1 text-[12px] leading-relaxed text-muted">{rule.note}</p>
                    )}
                  </div>
                ))}
              </dl>
            </section>
          </div>

          {/* Right Deep-Emerald Sticky Booking Summary */}
          <aside className="lg:col-span-4">
            <TiltCard maxTilt={2} sheen edgeGlow className="rounded-[2px] lg:sticky lg:top-28">
              <div className="rounded-[2px] border-t-[3px] border-t-[#E0AD5B] bg-emerald-band p-7 text-[#F4EFE8] shadow-[0_24px_48px_-24px_rgba(11,18,25,0.5)]">
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#E0AD5B]">
                  Sample 2-night rate
                </p>
                <div className="mt-3 flex flex-wrap items-baseline gap-2.5">
                  <span className="font-serif text-[40px] font-normal leading-none text-[#F4EFE8] tabular-nums">
                    {formatPrice(room.samplePriceUsd2Nights)}
                  </span>
                  <span className="text-[13px] text-[#AEBCC9] tabular-nums">
                    (~{formatPrice(room.samplePricePerNightUsd)}/night)
                  </span>
                </div>

                {room.googleMapsNote && (
                  <p className="mt-2 text-[12px] text-[#AEBCC9]">{room.googleMapsNote}</p>
                )}

                <p className="mt-5 border-t border-white/15 pt-5 text-[12px] leading-relaxed text-[#D4DCE3] tabular-nums">
                  {SAMPLE_RATE_WINDOW.shortRangeLabel} · 2 nights · taxes & charges included · rates vary by dates
                  {rateNote && (
                    <span className="mt-1.5 block text-[#E0AD5B]">{rateNote}</span>
                  )}
                </p>

                <p className="mt-3 text-[13px] leading-relaxed text-[#F4EFE8]/90">
                  Free cancellation before 29 Dec 2026 on sample rates (varies by room and dates).
                </p>

                <div className="mt-7 flex flex-col gap-3">
                  <button
                    type="button"
                    onClick={() => openDrawer({ roomSlug: room.slug })}
                    className="btn-shimmer inline-flex h-12 w-full cursor-pointer items-center justify-center rounded-[2px] bg-[#DC7254] px-5 text-[13px] font-semibold tracking-[0.04em] text-[#0D151E] transition-colors hover:bg-[#E88468]"
                  >
                    Prepare Reservation Inquiry
                  </button>

                  <a
                    href={PROPERTY.phoneHref}
                    className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-[2px] border border-white/25 px-5 text-[14px] font-medium text-[#F4EFE8] transition-colors hover:border-[#E0AD5B] hover:text-[#E0AD5B]"
                  >
                    <Phone className="h-4 w-4 text-[#E0AD5B]" aria-hidden="true" />
                    <span className="tabular-nums">Call {PROPERTY.phoneDisplay}</span>
                  </a>
                </div>

                <div className="mt-6 space-y-3 border-t border-white/15 pt-5 text-[13px] leading-relaxed text-[#D4DCE3]">
                  <p>
                    <span className="font-semibold text-[#F4EFE8]">Payment:</span> Cash only on
                    arrival. No prepayment or credit card required.
                  </p>
                  {room.hasAC !== true && (
                    <p className="border-l-2 border-[#DC7254] pl-3 text-[#F4EFE8]">
                      Check A/C availability before booking if air conditioning is required.
                    </p>
                  )}
                </div>
              </div>
            </TiltCard>
          </aside>
        </div>
      </div>

      {/* Botanical Sage "Other Rooms" Band */}
      <section className="theme-surface border-t border-hairline bg-botanical py-16 lg:py-24">
        <div className="mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-14">
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <h2 className="font-serif text-[30px] font-normal text-ink">Other rooms</h2>
            <Link
              to="/rooms"
              className="group inline-flex items-center gap-1.5 text-[13px] font-semibold uppercase tracking-[0.14em] text-accent-emerald transition-colors hover:text-terracotta dark:text-gold"
            >
              View all 6 rooms
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
            {otherRooms.map((item, idx) => (
              <Reveal key={item.slug} delay={idx * 0.05}>
                <article className="group flex flex-col">
                  <Link
                    to={`/rooms/${item.slug}`}
                    className="block aspect-[4/3] overflow-hidden rounded-[2px] bg-photo-mat"
                  >
                    <img
                      src={item.image.src}
                      alt={item.image.alt}
                      width={item.image.width}
                      height={item.image.height}
                      loading="lazy"
                      className="h-full w-full object-cover object-center contrast-[1.05] saturate-[1.06] transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                  </Link>
                  <div className="mt-4 flex items-baseline justify-between gap-3 border-b border-hairline pb-3">
                    <h3 className="font-serif text-[20px] font-medium text-ink">
                      <Link
                        to={`/rooms/${item.slug}`}
                        className="transition-colors hover:text-terracotta"
                      >
                        {item.name}
                      </Link>
                    </h3>
                    <span className="shrink-0 font-serif text-[18px] font-medium tabular-nums text-accent-emerald dark:text-gold">
                      {formatPrice(item.samplePriceUsd2Nights)}
                    </span>
                  </div>
                  <p className="mt-2.5 text-[13px] text-muted tabular-nums">
                    Max {item.maxGuests} · {item.sizeSqm ? `${item.sizeSqm} m²` : 'Not specified'}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
