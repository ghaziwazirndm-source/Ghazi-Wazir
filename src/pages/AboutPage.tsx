import { Link } from 'react-router-dom';
import { SEOHead } from '../components/SEOHead';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SocialLinks } from '../components/SocialLinks';
import { AuthorityLinksBar } from '../components/AuthorityLinksBar';
import { Building2, Globe, Calendar, Phone, ExternalLink } from 'lucide-react';

export function AboutPage() {

  return (
    <>
      <SEOHead
        title="About Ghazi Wazir — CEO in Manama & Florida | Ghazi Wazir"
        description="Meet Ghazi Wazir, CEO of Bab Al-Khaleej in Manama and Back for Brand LLC in Florida. Learn his standard and book a direct consultation."
        canonical="https://ghazi-wazir.vercel.app/about"
        breadcrumbs={[
          { name: 'Home', item: '/' },
          { name: 'About Ghazi Wazir', item: '/about' },
        ]}
      />

      <div className="py-12 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <Breadcrumbs
          items={[
            { label: 'Home', to: '/' },
            { label: 'About Ghazi Wazir' },
          ]}
        />
        {/* Hero Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-md">
              <div className="absolute -inset-1 bg-gradient-to-tr from-[#0f172a] to-[#1e293b] rounded-3xl blur-sm opacity-50" />
              <div className="relative bg-white dark:bg-[#0f172a] border border-[#e2e8f0] dark:border-[#1e293b] rounded-3xl p-3 shadow-2xl">
                <img
                  src="/ghazi-wazir-photo.jpg"
                  alt="Ghazi Wazir"
                  className="w-full h-auto aspect-[4/5] object-cover rounded-2xl"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6 text-left">
            <div className="tag inline-block">Executive Biography</div>
            <h1 className="font-heading font-black text-4xl sm:text-5xl text-[#0f172a] dark:text-[#f8fafc]">
              Ghazi Wazir
            </h1>
            <p className="text-sm font-semibold text-[#8c6d1f] dark:text-[#e2c06d] tracking-wider uppercase">
              Chief Executive Officer &middot; Based in the Kingdom of Bahrain
            </p>

            <p className="text-sm sm:text-base text-[#475569] dark:text-[#cbd5e1] leading-relaxed">
              Ghazi Wazir serves as the CEO of two distinct corporate entities: <strong className="text-[#0f172a] dark:text-[#f8fafc]">Bab Al-Khaleej</strong>, a specialized corporate services consultancy in Manama, Bahrain; and <strong className="text-[#0f172a] dark:text-[#f8fafc]">Back for Brand LLC</strong>, an American technology company registered in Florida, USA.
            </p>

            <p className="text-sm sm:text-base text-[#475569] dark:text-[#cbd5e1] leading-relaxed">
              Operating at the intersection of Middle Eastern regulatory compliance and advanced generative search engineering, Ghazi Wazir provides international founders, investors, and corporate leadership with a singular, accountable standard of execution.
            </p>

            <div className="pt-2 flex flex-wrap gap-4">
              <Link to="/book" className="btn-gold px-7 py-3.5 rounded-full text-xs font-bold uppercase tracking-wider text-white dark:text-[#070b14] flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                <span>Book a Consultation</span>
              </Link>
              <a
                href="https://wa.me/97334398754"
                target="_blank"
                rel="noreferrer"
                className="px-6 py-3.5 rounded-full border border-[#e2e8f0] dark:border-[#1e293b] text-xs font-semibold text-[#0f172a] dark:text-[#f8fafc] hover:border-[#cbd5e1] dark:hover:border-[#e2c06d] flex items-center gap-2"
              >
                <Phone className="w-4 h-4 text-[#0f172a] dark:text-[#f8fafc]" />
                <span>WhatsApp (+973 3439 8754)</span>
              </a>
            </div>
          </div>
        </div>

        {/* Operating Philosophy */}
        <div className="card-luxury p-8 sm:p-12 border-t-2 border-t-[#0f172a] dark:border-t-[#e2c06d] space-y-8">
          <div className="max-w-3xl space-y-3">
            <div className="tag inline-block">The Standard</div>
            <h2 className="font-heading font-bold text-3xl text-[#0f172a] dark:text-[#f8fafc]">
              The Core Operating Principles
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs text-[#475569] dark:text-[#cbd5e1]">
            <div className="p-6 bg-[#f8fafc] dark:bg-[#0b1220] rounded-2xl border border-[#e2e8f0] dark:border-[#1e293b] space-y-3">
              <h3 className="font-heading font-bold text-base text-[#0f172a] dark:text-[#f8fafc]">
                1. No False Promises
              </h3>
              <p className="leading-relaxed">
                We are a private management consultancy, not a government ministry. We do not invent statistics, promise guaranteed visa approvals, or forecast impossible timelines. All final statutory decisions belong to the respective Bahraini authorities.
              </p>
            </div>

            <div className="p-6 bg-[#f8fafc] dark:bg-[#0b1220] rounded-2xl border border-[#e2e8f0] dark:border-[#1e293b] space-y-3">
              <h3 className="font-heading font-bold text-base text-[#0f172a] dark:text-[#f8fafc]">
                2. Real Technology, No AI Slop
              </h3>
              <p className="leading-relaxed">
                Back for Brand LLC builds real, verified digital architectures: server-enforced Generative Engine Optimization (GEO), Answer Engine Optimization (AEO), and deterministic AI sales systems backed by cryptographic audit logs.
              </p>
            </div>

            <div className="p-6 bg-[#f8fafc] dark:bg-[#0b1220] rounded-2xl border border-[#e2e8f0] dark:border-[#1e293b] space-y-3">
              <h3 className="font-heading font-bold text-base text-[#0f172a] dark:text-[#f8fafc]">
                3. Direct Executive Contact
              </h3>
              <p className="leading-relaxed">
                When you schedule a consultation with our firm, you speak directly with Ghazi Wazir. We prioritize long-term corporate relationships over high-volume transactional handling.
              </p>
            </div>
          </div>
        </div>

        {/* Dual Leadership Summary */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="card-luxury p-8 space-y-4">
            <div className="flex items-center gap-3">
              <Building2 className="w-6 h-6 text-[#8c6d1f] dark:text-[#e2c06d]" />
              <h3 className="font-heading font-bold text-xl text-[#0f172a] dark:text-[#f8fafc]">Bab Al-Khaleej</h3>
            </div>
            <p className="text-xs text-[#475569] dark:text-[#cbd5e1] leading-relaxed">
              Located at The Collective Hub, Yateem Center, Manama, Bahrain (+973 3439 8754). Specializing in Commercial Registration (CR), investor visa residency, employee LMRA clearing, and corporate document attestation.
            </p>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-1 text-xs font-bold">
              <Link to="/services/business-registration" className="text-[#8c6d1f] dark:text-[#e2c06d] hover:underline">
                CR Services &rarr;
              </Link>
              <Link to="/blog/bahrain-business-consultant-guide" className="text-[#0f172a] dark:text-[#f8fafc] hover:text-[#8c6d1f] dark:hover:text-[#e2c06d] hover:underline">
                Bahrain Business Guide &rarr;
              </Link>
              <Link to="/companies" className="text-[#475569] dark:text-[#cbd5e1] hover:underline">
                Company Overview &rarr;
              </Link>
            </div>
          </div>

          <div className="card-luxury p-8 space-y-4">
            <div className="flex items-center gap-3">
              <Globe className="w-6 h-6 text-[#64748b] dark:text-[#94a3b8]" />
              <h3 className="font-heading font-bold text-xl text-[#0f172a] dark:text-[#f8fafc]">Back for Brand LLC</h3>
            </div>
            <p className="text-xs text-[#475569] dark:text-[#cbd5e1] leading-relaxed">
              Incorporated in Florida, USA. Serving clients globally with Generative Engine Optimization (GEO), Answer Engine Optimization (AEO), AI automation, and high-converting funnels.
            </p>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-1 text-xs font-bold">
              <Link to="/services/geo-aeo" className="text-[#8c6d1f] dark:text-[#e2c06d] hover:underline">
                GEO &amp; AEO Services &rarr;
              </Link>
              <Link to="/blog/bahrain-technology-ai-consultant" className="text-[#0f172a] dark:text-[#f8fafc] hover:text-[#8c6d1f] dark:hover:text-[#e2c06d] hover:underline">
                Tech &amp; AI Guide &rarr;
              </Link>
              <Link to="/packages" className="text-[#475569] dark:text-[#cbd5e1] hover:underline">
                Explore Packages &rarr;
              </Link>
            </div>
          </div>
        </div>

        {/* Cross-Linked Guides, Services & Official Portals */}
        <AuthorityLinksBar scope="both" excludePath="/about" />

        {/* Social Channels Directory */}
        <section className="card-luxury p-8 sm:p-10 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <div className="tag inline-block">Executive Social Presence</div>
              <h2 className="font-heading font-bold text-2xl sm:text-3xl text-[#0f172a] dark:text-[#f8fafc]">
                Connect Across Official Brand Channels
              </h2>
              <p className="text-xs sm:text-sm text-[#475569] dark:text-[#cbd5e1]">
                Follow Ghazi Wazir, Bab Al-Khaleej, and Back for Brand LLC across verified social platforms and business directories.
              </p>
            </div>
            <Link
              to="/social"
              className="text-xs font-bold text-[#8c6d1f] dark:text-[#e2c06d] hover:underline inline-flex items-center gap-1.5 whitespace-nowrap"
            >
              <span>Open Social Hub</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>
          </div>

          <SocialLinks hideEmpty />
        </section>
      </div>
    </>
  );
}
