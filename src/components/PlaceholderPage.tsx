import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { EXTERNAL_LINKS } from '../data/hotel';

interface PlaceholderPageProps {
  title: string;
  breadcrumbLabel: string;
  parentBreadcrumb?: { label: string; to: string };
  summary: string;
  phaseNote?: string;
}

export function PlaceholderPage({
  title,
  breadcrumbLabel,
  parentBreadcrumb,
  summary,
  phaseNote = 'Full page layout and interactive details land in the next phase.',
}: PlaceholderPageProps) {
  return (
    <section className="mx-auto max-w-[1280px] px-5 py-16 sm:px-8 lg:px-10 lg:py-24">
      <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-2 text-[13px] text-sage">
        <Link to="/" className="transition-colors hover:text-emerald-deep">
          Home
        </Link>
        <span aria-hidden="true">/</span>
        {parentBreadcrumb && (
          <>
            <Link to={parentBreadcrumb.to} className="transition-colors hover:text-emerald-deep">
              {parentBreadcrumb.label}
            </Link>
            <span aria-hidden="true">/</span>
          </>
        )}
        <span className="text-ink">{breadcrumbLabel}</span>
      </nav>

      <div className="max-w-[68ch] border-t border-stone-border pt-10">
        <h1 className="font-serif text-[36px] font-medium leading-[1.15] tracking-[-0.02em] text-ink sm:text-[46px]">
          {title}
        </h1>
        <p className="mt-5 text-[16px] leading-relaxed text-sage">{summary}</p>
        <p className="mt-4 border-l-2 border-terracotta pl-4 text-[14px] leading-relaxed text-ink">
          {phaseNote}
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <Link
            to="/"
            className="inline-flex h-11 items-center gap-2 rounded-[2px] border border-stone-dark bg-paper px-5 text-[14px] font-medium text-ink transition-colors hover:bg-cream"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Return to Home
          </Link>
          <a
            href={EXTERNAL_LINKS.bookingCom}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 items-center gap-1.5 rounded-[2px] bg-emerald-deep px-5 text-[14px] font-semibold text-cream transition-colors hover:bg-emerald-hover"
          >
            View on Booking.com
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
