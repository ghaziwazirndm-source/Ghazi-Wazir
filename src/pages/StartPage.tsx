import { Link } from 'react-router-dom';
import { SEOHead } from '../components/SEOHead';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { AuthorityLinksBar } from '../components/AuthorityLinksBar';
import { Building2, TrendingUp, HelpCircle, ArrowRight, Sparkles } from 'lucide-react';

export function StartPage() {
  return (
    <>
      <SEOHead
        title="Start Here: Bahrain Setup or AI Growth | Ghazi Wazir"
        description="Choose your path with Ghazi Wazir: open a Bahrain company via Bab Al-Khaleej or scale with Back for Brand GEO & AI. Book a call today."
        canonical="https://ghazi-wazir.vercel.app/start"
        breadcrumbs={[
          { name: 'Home', item: '/' },
          { name: 'Start Here', item: '/start' },
        ]}
      />

      <div className="py-12 sm:py-20 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        <Breadcrumbs
          items={[
            { label: 'Home', to: '/' },
            { label: 'Start Here' },
          ]}
        />
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="tag inline-block">Personal Brand Hub</div>
          <h1 className="font-heading font-black text-4xl sm:text-5xl text-[#0f172a] dark:text-[#f8fafc]">
            Start Here with <span className="text-gold-gradient">Ghazi Wazir</span>
          </h1>
          <p className="text-base text-[#475569] dark:text-[#cbd5e1] leading-relaxed">
            I lead two specialized companies designed to help you launch compliantly in Bahrain and scale your client acquisition worldwide. Choose the path that matches your current priority.
          </p>
        </div>

        {/* Video / Host Card */}
        <div className="card-luxury p-6 sm:p-8 border-gold-glow flex flex-col sm:flex-row items-center gap-6 max-w-3xl mx-auto">
          <img
            src="/ghazi-wazir-photo.jpg"
            alt="Ghazi Wazir"
            className="w-24 h-24 sm:w-28 sm:h-28 rounded-full object-cover border-2 border-[#cbd5e1] dark:border-[#334155] flex-none shadow-xl"
          />
          <div className="space-y-1.5 text-center sm:text-left">
            <div className="font-heading font-bold text-xl text-[#0f172a] dark:text-[#f8fafc]">Ghazi Wazir</div>
            <div className="text-xs font-semibold text-[#8c6d1f] dark:text-[#e2c06d]">
              CEO &middot; Bab Al-Khaleej & Back for Brand LLC
            </div>
            <p className="text-xs text-[#475569] dark:text-[#cbd5e1] leading-relaxed pt-1">
              &ldquo;Welcome. Whether you are an international founder looking to establish your 100% foreign-owned Commercial Registration in Bahrain, or seeking to dominate generative AI search results, select your path below.&rdquo;
            </p>
            <div className="text-[11px] text-[#b45309] dark:text-[#fbbf24] font-medium pt-1 flex items-center justify-center sm:justify-start gap-1">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Video message: CONFIGURATION REQUIRED (Awaiting owner embed)</span>
            </div>
          </div>
        </div>

        {/* Three Strategic Paths */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Path 1 */}
          <Link
            to="/formation"
            className="card-luxury p-8 flex flex-col justify-between group hover:border-[#cbd5e1] dark:hover:border-[#e2c06d] transition-all"
          >
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-[#f1f5f9] dark:bg-[#1e293b] border border-[#cbd5e1]/40 dark:border-[#334155]/40 flex items-center justify-center text-[#8c6d1f] dark:text-[#e2c06d] group-hover:scale-110 transition-transform">
                <Building2 className="w-6 h-6" />
              </div>
              <h2 className="font-heading font-bold text-xl text-[#0f172a] dark:text-[#f8fafc] group-hover:text-[#8c6d1f] transition-colors">
                I want to start a company in Bahrain
              </h2>
              <p className="text-xs text-[#475569] dark:text-[#cbd5e1] leading-relaxed">
                Access the free Bahrain Company Formation Blueprint, understand 100% foreign ownership criteria, and explore our Done-With-You corporate setup packages.
              </p>
            </div>
            <div className="mt-8 pt-4 border-t border-[#e2e8f0] dark:border-[#1e293b] flex items-center justify-between text-xs font-bold text-[#8c6d1f] dark:text-[#e2c06d]">
              <span>Get the Blueprint</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>

          {/* Path 2 */}
          <Link
            to="/funnels"
            className="card-luxury p-8 flex flex-col justify-between group hover:border-[#8c6d1f] dark:hover:border-[#e2c06d] transition-all"
          >
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-[#f1f5f9] dark:bg-[#1e293b] border border-[#8c6d1f]/40 flex items-center justify-center text-[#8c6d1f] dark:text-[#e2c06d] group-hover:scale-110 transition-transform">
                <TrendingUp className="w-6 h-6" />
              </div>
              <h2 className="font-heading font-bold text-xl text-[#0f172a] dark:text-[#f8fafc] group-hover:text-[#8c6d1f] transition-colors">
                I want to grow my business online
              </h2>
              <p className="text-xs text-[#475569] dark:text-[#cbd5e1] leading-relaxed">
                Explore our 12 Video Sales Letter funnels across Generative Engine Optimization (GEO), Answer Engine Optimization (AEO), AI sales agents, and automated acquisition.
              </p>
            </div>
            <div className="mt-8 pt-4 border-t border-[#e2e8f0] dark:border-[#1e293b] flex items-center justify-between text-xs font-bold text-[#8c6d1f] dark:text-[#e2c06d]">
              <span>Explore 12 Funnels</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>

          {/* Path 3 */}
          <Link
            to="/book"
            className="card-luxury p-8 flex flex-col justify-between group hover:border-[#cbd5e1] dark:hover:border-[#e2c06d] transition-all"
          >
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-[#f1f5f9] dark:bg-[#1e293b] border border-[#cbd5e1]/40 dark:border-[#334155]/40 flex items-center justify-center text-[#0f172a] dark:text-[#f8fafc] group-hover:scale-110 transition-transform">
                <HelpCircle className="w-6 h-6" />
              </div>
              <h2 className="font-heading font-bold text-xl text-[#0f172a] dark:text-[#f8fafc] group-hover:text-[#0f172a] transition-colors">
                I am not sure yet & need advice
              </h2>
              <p className="text-xs text-[#475569] dark:text-[#cbd5e1] leading-relaxed">
                Book a direct, free 1-on-1 strategic consultation with Ghazi Wazir. We will review your goals and determine the exact path forward without obligation.
              </p>
            </div>
            <div className="mt-8 pt-4 border-t border-[#e2e8f0] dark:border-[#1e293b] flex items-center justify-between text-xs font-bold text-[#0f172a] dark:text-[#f8fafc]">
              <span>Book Free Consultation</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>
        </div>

        <AuthorityLinksBar scope="both" excludePath="/start" />

        {/* Footer Navigation link */}
        <div className="text-center pt-8 border-t border-[#e2e8f0] dark:border-[#1e293b] flex flex-wrap items-center justify-center gap-3">
          <Link to="/blog" className="px-4 py-2 rounded-full border border-[#e2e8f0] dark:border-[#1e293b] text-xs font-semibold text-[#0f172a] dark:text-[#f8fafc] hover:border-[#b48a32] dark:hover:border-[#e2c06d]">
            Executive Blog &amp; Backlinks &rarr;
          </Link>
          <Link to="/packages" className="px-4 py-2 rounded-full border border-[#e2e8f0] dark:border-[#1e293b] text-xs font-semibold text-[#0f172a] dark:text-[#f8fafc] hover:border-[#b48a32] dark:hover:border-[#e2c06d]">
            Service Packages &rarr;
          </Link>
          <Link to="/top-20-problems" className="px-4 py-2 rounded-full border border-[#e2e8f0] dark:border-[#1e293b] text-xs font-semibold text-[#0f172a] dark:text-[#f8fafc] hover:border-[#b48a32] dark:hover:border-[#e2c06d]">
            Top 20 Problems Solved &rarr;
          </Link>
          <Link to="/companies" className="px-4 py-2 rounded-full border border-[#e2e8f0] dark:border-[#1e293b] text-xs font-semibold text-[#0f172a] dark:text-[#f8fafc] hover:border-[#b48a32] dark:hover:border-[#e2c06d]">
            Company Background &rarr;
          </Link>
          <Link to="/about" className="px-4 py-2 rounded-full border border-[#e2e8f0] dark:border-[#1e293b] text-xs font-semibold text-[#0f172a] dark:text-[#f8fafc] hover:border-[#b48a32] dark:hover:border-[#e2c06d]">
            About Ghazi Wazir &rarr;
          </Link>
          <Link to="/social" className="px-4 py-2 rounded-full border border-[#e2e8f0] dark:border-[#1e293b] text-xs font-semibold text-[#0f172a] dark:text-[#f8fafc] hover:border-[#b48a32] dark:hover:border-[#e2c06d]">
            Official Social Channels &rarr;
          </Link>
          <Link to="/ar" className="px-4 py-2 rounded-full border border-[#e2e8f0] dark:border-[#1e293b] text-xs font-semibold text-[#8c6d1f] dark:text-[#e2c06d] hover:border-[#b48a32] dark:hover:border-[#e2c06d]">
            النسخة العربية &rarr;
          </Link>
        </div>
      </div>
    </>
  );
}
