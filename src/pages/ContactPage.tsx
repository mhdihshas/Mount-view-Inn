import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Baby,
  Check,
  Clock,
  Copy,
  PawPrint,
  Plus,
  UtensilsCrossed,
  Wallet,
} from 'lucide-react';
import {
  EXTERNAL_LINKS,
  HOUSE_RULES,
  PROPERTY,
  SAMPLE_RATE_WINDOW,
} from '../data/hotel';
import { useBookingDrawer } from '../context/BookingDrawerContext';
import { PageHeaderBand } from '../components/PageHeaderBand';
import { LUXURY_EASE } from '../components/MotionPrimitives';
import { TiltCard } from '../components/SpatialPrimitives';

interface FaqItem {
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Does Mount View Inn have an on-site restaurant or swimming pool?',
    answer:
      'No. Swimming pool, on-site restaurant, fitness centre/gym, spa, and cots/extra beds are not available on site. External dining nearby includes The Whizz (500 m), New Orchid Coffee (550 m), and Oak-Ray Rest (750 m).',
  },
  {
    question: 'Which rooms include air conditioning?',
    answer:
      'Only two listed room categories confirm air conditioning: Double Room (Air-Conditioned) and Family Room. The other four room types do not list A/C in the Booking.com room table, so check A/C availability by calling +94 812 228 995 before booking.',
  },
  {
    question: 'How far is the inn from Kandy Railway Station?',
    answer:
      'Booking.com lists Kandy Railway Station at 850 m (Agoda estimates ~500 m). Kandy Colombo Intercity Bus Station is approximately 890 m away per Agoda. Actual walking distances may vary by route.',
  },
  {
    question: 'How do I pay for my stay?',
    answer:
      'Payment is cash only at the property. Listed Booking.com sample rates require no prepayment and no credit card.',
  },
  {
    question: 'Is parking available on site?',
    answer:
      'Yes. Free private parking is available on site through the gated driveway, and an advance reservation is needed.',
  },
  {
    question: 'Are pets allowed?',
    answer:
      'Pets are allowed on request. Additional charges may apply — confirm ahead of arrival.',
  },
  {
    question: 'What are the check-in and check-out times?',
    answer:
      'Booking.com lists check-in from 11:30 AM and check-out until 10:30 AM. Google Maps lists 3:00 PM check-in and 11:00 AM check-out. Confirm your arrival timing when booking.',
  },
  {
    question: 'Is breakfast included?',
    answer:
      'Google Maps lists free breakfast, while Booking.com sample room rates do not show breakfast included. Confirm breakfast options when booking.',
  },
];

function getPolicyIcon(label: string) {
  if (label.includes('Check-')) return Clock;
  if (label.includes('Payment') || label.includes('Cancellation')) return Wallet;
  if (label.includes('Children') || label.includes('Cots')) return Baby;
  if (label.includes('Pets')) return PawPrint;
  if (label.includes('Breakfast')) return UtensilsCrossed;
  return Clock;
}

async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'absolute';
    textarea.style.left = '-9999px';
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand('copy');
    document.body.removeChild(textarea);
  }
}

export function ContactPage() {
  const { openDrawer } = useBookingDrawer();
  const [copiedField, setCopiedField] = useState<'address' | 'phone' | null>(null);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  async function handleCopy(field: 'address' | 'phone', value: string) {
    await copyText(value);
    setCopiedField(field);
    window.setTimeout(() => {
      setCopiedField((current) => (current === field ? null : current));
    }, 2200);
  }

  return (
    <div className="bg-page">
      <PageHeaderBand
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Contact' }]}
        title="Contact, Policies & FAQ"
        subtitle="Direct phone line, street address, booking channels, property rules, and quick answers before you arrive."
      />

      {/* Deep Emerald Direct Contact + Crisp Booking Channels */}
      <section className="mx-auto max-w-[1360px] px-6 py-16 sm:px-10 lg:px-14 lg:py-24">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <TiltCard maxTilt={2.5} sheen edgeGlow className="rounded-[2px] lg:col-span-7">
            <div className="h-full rounded-[2px] bg-emerald-band p-7 text-[#F4EFE8] sm:p-9">
              <h2 className="font-serif text-[30px] font-normal text-[#F4EFE8]">
                Direct contact details
              </h2>

              <dl className="mt-8 divide-y divide-white/15 border-y border-white/15">
                <div className="py-6">
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#E0AD5B]">
                    Address
                  </dt>
                  <dd className="mt-2.5 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div>
                      <p className="text-[15px] text-[#F4EFE8]">{PROPERTY.address}</p>
                      <p className="mt-1 text-[13px] text-[#AEBCC9]">
                        Plus Code: {PROPERTY.plusCode}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopy('address', PROPERTY.address)}
                      className="inline-flex h-9 shrink-0 cursor-pointer items-center gap-1.5 rounded-[2px] border border-white/25 px-4 text-[12px] font-medium text-[#F4EFE8] transition-colors hover:border-[#E0AD5B] hover:text-[#E0AD5B]"
                    >
                      {copiedField === 'address' ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#E0AD5B]" aria-hidden="true" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          Copy
                        </>
                      )}
                    </button>
                  </dd>
                </div>

                <div className="py-6">
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#E0AD5B]">
                    Phone
                  </dt>
                  <dd className="mt-2.5 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <a
                      href={PROPERTY.phoneHref}
                      className="font-serif text-[26px] font-normal tabular-nums text-[#E0AD5B] transition-colors hover:text-[#F4EFE8]"
                    >
                      {PROPERTY.phoneDisplay}
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopy('phone', PROPERTY.phoneDisplay)}
                      className="inline-flex h-9 shrink-0 cursor-pointer items-center gap-1.5 rounded-[2px] border border-white/25 px-4 text-[12px] font-medium text-[#F4EFE8] transition-colors hover:border-[#E0AD5B] hover:text-[#E0AD5B]"
                    >
                      {copiedField === 'phone' ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#E0AD5B]" aria-hidden="true" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          Copy
                        </>
                      )}
                    </button>
                  </dd>
                </div>

                <div className="py-6">
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#E0AD5B]">
                    Languages spoken
                  </dt>
                  <dd className="mt-2 text-[15px] text-[#F4EFE8]">
                    {PROPERTY.languages.join(', ')}
                  </dd>
                </div>
              </dl>

              <p className="mt-6 border-l-2 border-[#DC7254] pl-4 text-[13px] leading-relaxed text-[#D4DCE3]">
                No official email address or WhatsApp number is publicly confirmed for Mount
                View Inn yet. Use the phone line above or book through verified listing
                platforms.
              </p>
            </div>
          </TiltCard>

          <TiltCard maxTilt={2.5} sheen edgeGlow className="rounded-[2px] lg:col-span-5">
            <aside className="flex h-full flex-col justify-between rounded-[2px] border border-hairline border-t-[3px] border-t-terracotta bg-surface p-7 sm:p-9">
              <div>
                <h2 className="font-serif text-[30px] font-normal text-ink">
                  Verified booking & maps
                </h2>
                <p className="mt-3 text-[14px] leading-relaxed text-muted">
                  Check live room rates, availability, and cancellation terms directly on
                  Mount View Inn’s verified third-party listings.
                </p>

                <div className="mt-8 space-y-3">
                  <button
                    type="button"
                    onClick={openDrawer}
                    className="btn-shimmer inline-flex h-12 w-full cursor-pointer items-center justify-center rounded-[2px] bg-cta px-5 text-[13px] font-semibold tracking-[0.04em] text-cta-fg transition-colors hover:bg-cta-hover"
                  >
                    Check dates & reserve
                  </button>

                  <a
                    href={EXTERNAL_LINKS.bookingCom}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-11 items-center justify-between rounded-[2px] bg-[#224B68] px-5 text-[14px] font-medium text-[#FAF6F0] transition-colors hover:bg-[#162636]"
                  >
                    <span>Booking.com listing</span>
                    <ArrowUpRight className="h-4 w-4 text-[#E0AD5B]" aria-hidden="true" />
                  </a>
                  <a
                    href={EXTERNAL_LINKS.agoda}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-11 items-center justify-between rounded-[2px] border border-hairline bg-sand px-5 text-[14px] font-medium text-ink transition-colors hover:border-terracotta hover:text-terracotta"
                  >
                    <span>Agoda listing</span>
                    <ArrowUpRight className="h-4 w-4 text-terracotta" aria-hidden="true" />
                  </a>
                  <a
                    href={EXTERNAL_LINKS.googleMaps}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-11 items-center justify-between rounded-[2px] border border-hairline bg-botanical px-5 text-[14px] font-medium text-ink transition-colors hover:border-accent-emerald"
                  >
                    <span>Directions on Google Maps</span>
                    <ArrowUpRight className="h-4 w-4 text-accent-emerald dark:text-gold" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <p className="mt-6 text-[12px] leading-relaxed text-muted tabular-nums">
                Reference window: {SAMPLE_RATE_WINDOW.shortRangeLabel}. Rates and policies vary
                by room category and dates.
              </p>
            </aside>
          </TiltCard>
        </div>
      </section>

      {/* Warm Sand House Rules Grid */}
      <section className="theme-surface border-y border-hairline bg-sand py-20 lg:py-24">
        <div className="mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-14">
          <div className="max-w-[60ch]">
            <p className="inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-terracotta">
              <span aria-hidden="true" className="h-px w-7 bg-terracotta" />
              Policies
            </p>
            <h2 className="mt-2 font-serif text-[32px] font-normal leading-tight text-ink sm:text-[38px]">
              House rules & stay details
            </h2>
          </div>

          <dl className="mt-10 grid grid-cols-1 gap-x-10 gap-y-0 border-t border-hairline md:grid-cols-2">
            {HOUSE_RULES.map((rule) => {
              const Icon = getPolicyIcon(rule.label);
              return (
                <div key={rule.label} className="flex gap-4 border-b border-hairline py-6">
                  <Icon className="mt-1 h-4 w-4 shrink-0 text-terracotta" aria-hidden="true" />
                  <div>
                    <dt className="text-[11px] font-semibold uppercase tracking-[0.16em] text-accent-emerald dark:text-gold">
                      {rule.label}
                    </dt>
                    <dd className="mt-1.5 text-[15px] font-medium text-ink">{rule.value}</dd>
                    {rule.note && (
                      <p className="mt-1.5 text-[13px] leading-relaxed text-muted">{rule.note}</p>
                    )}
                  </div>
                </div>
              );
            })}
            <div className="flex gap-4 border-b border-hairline py-6">
              <Clock className="mt-1 h-4 w-4 shrink-0 text-terracotta" aria-hidden="true" />
              <div>
                <dt className="text-[11px] font-semibold uppercase tracking-[0.16em] text-accent-emerald dark:text-gold">
                  Parking
                </dt>
                <dd className="mt-1.5 text-[15px] font-medium text-ink">
                  Free private parking on site
                </dd>
                <p className="mt-1.5 text-[13px] leading-relaxed text-muted">
                  Reservation needed in advance through the property.
                </p>
              </div>
            </div>
          </dl>
        </div>
      </section>

      {/* Botanical Sage FAQ Accordion */}
      <section className="theme-surface bg-botanical py-20 lg:py-24">
        <div className="mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-terracotta">
                <span aria-hidden="true" className="h-px w-7 bg-terracotta" />
                FAQ
              </p>
              <h2 className="mt-2 font-serif text-[32px] font-normal leading-tight text-ink sm:text-[38px]">
                Frequently asked questions
              </h2>
            </div>

            <div className="divide-y divide-hairline border-y border-hairline lg:col-span-8">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openFaqIndex === idx;
                const panelId = `faq-panel-${idx}`;
                const buttonId = `faq-button-${idx}`;

                return (
                  <div key={item.question}>
                    <h3>
                      <button
                        id={buttonId}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                        className="flex w-full cursor-pointer items-center justify-between gap-6 py-6 text-left font-serif text-[20px] font-medium text-ink transition-colors hover:text-terracotta"
                      >
                        <span>{item.question}</span>
                        <Plus
                          className={`h-4 w-4 shrink-0 text-terracotta transition-transform duration-300 ${
                            isOpen ? 'rotate-45' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    </h3>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={panelId}
                          role="region"
                          aria-labelledby={buttonId}
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.28, ease: LUXURY_EASE }}
                          className="overflow-hidden"
                        >
                          <p className="max-w-[66ch] pb-6 text-[14px] leading-relaxed text-muted">
                            {item.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
