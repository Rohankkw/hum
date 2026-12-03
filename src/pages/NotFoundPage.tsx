import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';

export default function NotFoundPage() {
  return (
    <section className="bg-[#F5F1E8] pt-36 pb-28 text-[#141311]">
      <SeoHead
        title="Page Not Found | HUM Developers"
        description="Return to the HUM Developers residential portfolio homepage."
        canonicalPath="/"
      />
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        <h1 className="font-display text-4xl sm:text-6xl text-[#141311]">Page Not Found</h1>
        <p className="mt-4 max-w-[46ch] text-[#524E47]">
          The page you requested is unavailable. Return to the HUM Developers homepage or browse our
          residential portfolio.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <Link
            to="/"
            className="btn-press inline-flex items-center gap-2 bg-[#141311] px-6 py-3 text-sm text-[#F5F1E8]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Home</span>
          </Link>
          <Link
            to="/developments"
            className="btn-press border border-[#141311]/30 px-6 py-3 text-sm text-[#141311]"
          >
            Our Developments
          </Link>
        </div>
      </div>
    </section>
  );
}
