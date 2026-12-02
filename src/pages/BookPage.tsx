import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { SEOHead } from '../components/SEOHead';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { BookingWidget } from '../components/BookingWidget';
import { AuthorityLinksBar } from '../components/AuthorityLinksBar';
import { api } from '../services/api';
import { Phone } from 'lucide-react';

export function BookPage() {
  useEffect(() => {
    api.trackFunnelEvent('/book', 'view', { service: 'Direct Consultation Booking' });
  }, []);
  return (
    <>
      <SEOHead
        title="Book a Consultation: Bahrain & GEO | Ghazi Wazir"
        description="Schedule a private 1-on-1 strategy session with Ghazi Wazir for Bahrain CR setup, investor visas, or GEO & AI automation. Reserve your slot."
        canonical="https://ghazi-wazir.vercel.app/book"
        breadcrumbs={[
          { name: 'Home', item: '/' },
          { name: 'Book Consultation', item: '/book' },
        ]}
      />

      <div className="py-12 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <Breadcrumbs
          items={[
            { label: 'Home', to: '/' },
            { label: 'Book a Consultation' },
          ]}
        />
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="tag inline-block">1-on-1 Consultation</div>
          <h1 className="font-heading font-black text-4xl sm:text-5xl text-[#0f172a] dark:text-[#f8fafc]">
            Schedule Your <span className="text-gold-gradient">Executive Session</span>
          </h1>
          <p className="text-base text-[#475569] dark:text-[#cbd5e1] leading-relaxed">
            Select an available time slot below. All consultations are conducted directly with Ghazi Wazir, CEO of Bab Al-Khaleej and Back for Brand LLC.
          </p>
        </div>

        {/* Host banner */}
        <div className="card-luxury p-6 max-w-3xl mx-auto border-gold-glow flex flex-col sm:flex-row items-center gap-5">
          <img
            src="/ghazi-wazir-photo.jpg"
            alt="Ghazi Wazir"
            className="w-20 h-20 rounded-full object-cover border-2 border-[#cbd5e1] dark:border-[#334155] flex-none shadow-lg"
          />
          <div className="space-y-1 text-center sm:text-left">
            <h2 className="font-heading font-bold text-lg text-[#0f172a] dark:text-[#f8fafc]">What to Expect During Your Call</h2>
            <p className="text-xs text-[#475569] dark:text-[#cbd5e1] leading-relaxed">
              We review your exact situation, confirm ministry eligibility criteria in Bahrain, or scope your brand's AI search visibility strategy. You will receive clear, direct answers with zero sales fluff.
            </p>
          </div>
        </div>

        {/* Booking Calendar Widget */}
        <BookingWidget defaultService="Free Strategic Consultation" />

        {/* Fast Fallback */}
        <div className="text-center max-w-xl mx-auto pt-4 space-y-3">
          <p className="text-xs text-[#475569] dark:text-[#cbd5e1]">
            Need immediate assistance or have an urgent filing question?
          </p>
          <a
            href="https://wa.me/97334398754?text=Hello%20Ghazi%2C%20I%20have%20an%20urgent%20consultation%20inquiry."
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full border border-[#cbd5e1]/50 dark:border-[#334155]/50 text-xs font-bold text-[#0f172a] dark:text-[#f8fafc] hover:bg-white dark:hover:bg-[#1e293b]"
          >
            <Phone className="w-4 h-4" />
            <span>Chat Directly on WhatsApp (+973 3439 8754)</span>
          </a>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-4 text-xs font-semibold text-[#8c6d1f] dark:text-[#e2c06d]">
            <Link to="/blog" className="hover:underline">Read Strategic Blog Guides &rarr;</Link>
            <Link to="/packages" className="hover:underline">View Service Packages &rarr;</Link>
            <Link to="/top-20-problems" className="hover:underline">Top 20 Setup &amp; GEO Q&amp;As &rarr;</Link>
            <Link to="/contact" className="hover:underline">Manama Office Contact &rarr;</Link>
          </div>
        </div>

        <AuthorityLinksBar scope="both" excludePath="/book" />
      </div>
    </>
  );
}
