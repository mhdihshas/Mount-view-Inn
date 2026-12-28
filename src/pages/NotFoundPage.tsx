import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { PageHeaderBand } from '../components/PageHeaderBand';

export function NotFoundPage() {
  return (
    <div className="bg-page">
      <PageHeaderBand
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: '404' }]}
        title="This page does not exist."
        subtitle="The link you opened could not be found on the Mount View Inn website preview."
      />
      <section className="mx-auto max-w-[1360px] px-6 py-16 sm:px-10 lg:px-14">
        <div className="flex flex-wrap items-center gap-6">
          <Link
            to="/"
            className="btn-shimmer inline-flex h-11 items-center gap-2 rounded-[2px] bg-cta px-6 text-[13px] font-semibold text-cta-fg transition-colors hover:bg-cta-hover"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to Home
          </Link>
          <Link
            to="/rooms"
            className="text-[14px] font-medium text-ink underline decoration-hairline underline-offset-8 transition-colors hover:text-gold hover:decoration-gold"
          >
            View all rooms
          </Link>
        </div>
      </section>
    </div>
  );
}
