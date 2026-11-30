import { Link } from 'react-router-dom';
import { SEOHead } from '../components/SEOHead';
import { ArrowLeft, Home, Compass } from 'lucide-react';

export function NotFoundPage() {
  return (
    <>
      <SEOHead
        title="404 — Page Not Found | Ghazi Wazir"
        description="The requested page could not be located."
        noindex={true}
      />

      <div className="py-24 sm:py-36 max-w-xl mx-auto px-4 text-center space-y-6">
        <div className="w-16 h-16 rounded-2xl bg-white dark:bg-[#0f172a] border border-[#e2e8f0] dark:border-[#1e293b] flex items-center justify-center mx-auto text-[#8c6d1f] dark:text-[#e2c06d]">
          <Compass className="w-8 h-8" />
        </div>

        <div className="space-y-2">
          <span className="font-heading font-black text-6xl text-gold-gradient block">404</span>
          <h1 className="font-heading font-bold text-2xl text-[#0f172a] dark:text-[#f8fafc]">Page Not Found</h1>
          <p className="text-sm text-[#475569] dark:text-[#cbd5e1] leading-relaxed">
            The page you are looking for does not exist or has been relocated to another section of the website.
          </p>
        </div>

        <div className="pt-4 flex flex-wrap justify-center gap-4">
          <Link
            to="/"
            className="btn-gold px-6 py-3 rounded-full text-xs font-bold uppercase tracking-wider text-white dark:text-[#070b14] flex items-center gap-2"
          >
            <Home className="w-4 h-4" />
            <span>Return to Homepage</span>
          </Link>
          <Link
            to="/packages"
            className="px-6 py-3 rounded-full border border-[#e2e8f0] dark:border-[#1e293b] text-xs font-semibold text-[#0f172a] dark:text-[#f8fafc] hover:border-[#cbd5e1] dark:hover:border-[#e2c06d] flex items-center gap-2"
          >
            <span>View Services</span>
          </Link>
        </div>
      </div>
    </>
  );
}
