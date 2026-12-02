import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { SEOHead } from '../../components/SEOHead';
import { api } from '../../services/api';
import { CheckCircle2, ArrowRight, Play, BookOpen, Sparkles, ShieldAlert } from 'lucide-react';

export function FormationBridgePage() {
  useEffect(() => {
    api.trackFunnelEvent('/formation/bridge', 'view', { service: 'Formation Bridge Video' });
  }, []);
  return (
    <>
      <SEOHead
        title="Your Blueprint Is Ready — The 3 Key Decisions | Ghazi Wazir"
        description="Watch this short briefing or read the 3 decisions that dictate how smooth your Bahrain company registration will be."
        noindex={true}
      />

      <div className="py-12 sm:py-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Header */}
        <div className="text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#f1f5f9] dark:bg-[#1e293b] text-[#0f172a] dark:text-[#f8fafc] border border-[#cbd5e1]/40 dark:border-[#334155]/40 text-xs font-bold">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>You Are Confirmed. Your Blueprint is Ready Below.</span>
          </div>

          <h1 className="font-heading font-black text-3xl sm:text-5xl text-[#0f172a] dark:text-[#f8fafc] leading-tight">
            Before You Open It: The 3 Decisions That Dictate Your{' '}
            <span className="text-gold-gradient">Company Formation Success</span>
          </h1>

          <p className="text-sm sm:text-base text-[#475569] dark:text-[#cbd5e1] max-w-2xl mx-auto leading-relaxed">
            Take two minutes to review this strategic narrative. It separates founders who secure clean Commercial Registration approvals efficiently from those who spend months stuck in ministry revisions.
          </p>
        </div>

        {/* Video / Host Card */}
        <div className="card-luxury p-6 sm:p-8 border-gold-glow max-w-3xl mx-auto">
          <div className="flex flex-col sm:flex-row items-center gap-6">
            <img
              src="/ghazi-wazir-photo.jpg"
              alt="Ghazi Wazir"
              className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl object-cover border-2 border-[#cbd5e1] dark:border-[#334155] flex-none shadow-xl"
            />
            <div className="space-y-2 text-center sm:text-left flex-1">
              <div className="font-heading font-bold text-xl text-[#0f172a] dark:text-[#f8fafc]">Ghazi Wazir</div>
              <div className="text-xs font-semibold text-[#8c6d1f] dark:text-[#e2c06d]">
                CEO &middot; Bab Al-Khaleej & Back for Brand LLC
              </div>
              <p className="text-xs text-[#475569] dark:text-[#cbd5e1] leading-relaxed">
                &ldquo;When I began navigating Bahraini commercial registries, I noticed that failed applications weren't caused by bad business ideas. They failed because founders executed steps out of order.&rdquo;
              </p>
              <div className="pt-1 text-[11px] text-[#b45309] dark:text-[#fbbf24] font-semibold flex items-center justify-center sm:justify-start gap-1">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Video Briefing: CONFIGURATION REQUIRED (Awaiting embed URL)</span>
              </div>
            </div>
          </div>
        </div>

        {/* Direct Action Button */}
        <div className="text-center">
          <Link
            to="/formation/blueprint"
            className="btn-gold inline-flex items-center gap-2 px-8 py-4 rounded-full text-xs font-bold uppercase tracking-wider text-white dark:text-[#070b14] shadow-2xl"
          >
            <BookOpen className="w-4 h-4" />
            <span>Open Interactive 7-Step Blueprint Now &rarr;</span>
          </Link>
        </div>

        {/* The Epiphany Bridge Story (5 Stages) */}
        <div className="card-luxury p-8 sm:p-12 space-y-10 border-t-2 border-t-[#0f172a] dark:border-t-[#e2c06d]">
          <div className="space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-[#8c6d1f] dark:text-[#e2c06d]">The Epiphany Bridge</span>
            <h2 className="font-heading font-bold text-2xl sm:text-3xl text-[#0f172a] dark:text-[#f8fafc]">
              Why Sequence Matters More Than Anything in Bahrain
            </h2>
          </div>

          <div className="space-y-8 text-sm sm:text-base text-[#0f172a] dark:text-[#f8fafc] leading-relaxed">
            <div className="space-y-2 pb-6 border-b border-[#e2e8f0] dark:border-[#1e293b]">
              <h3 className="font-heading font-bold text-lg text-[#8c6d1f] dark:text-[#e2c06d]">1. The Decision</h3>
              <p className="text-[#475569] dark:text-[#cbd5e1] text-xs sm:text-sm">
                You decide it is time to establish your own company in the Arabian Gulf. Bahrain offers 100% foreign ownership eligibility across permitted ISIC activities and competitive operating costs (VERIFY against official source:{' '}
                <a href="https://www.sijilat.bh" target="_blank" rel="noopener noreferrer" className="underline text-[#8c6d1f] dark:text-[#e2c06d] font-semibold">Sijilat</a>,{' '}
                <a href="https://www.moic.gov.bh" target="_blank" rel="noopener noreferrer" className="underline text-[#8c6d1f] dark:text-[#e2c06d] font-semibold">MOIC</a>,{' '}
                <a href="https://www.npra.gov.bh" target="_blank" rel="noopener noreferrer" className="underline text-[#8c6d1f] dark:text-[#e2c06d] font-semibold">NPRA</a>,{' '}
                <a href="https://www.lmra.gov.bh" target="_blank" rel="noopener noreferrer" className="underline text-[#8c6d1f] dark:text-[#e2c06d] font-semibold">LMRA</a>
                ).
              </p>
            </div>

            <div className="space-y-2 pb-6 border-b border-[#e2e8f0] dark:border-[#1e293b]">
              <h3 className="font-heading font-bold text-lg text-[#8c6d1f] dark:text-[#e2c06d]">2. The Wall</h3>
              <p className="text-[#475569] dark:text-[#cbd5e1] text-xs sm:text-sm">
                Then the bureaucratic maze begins. Which of the 2,000+ ISIC commercial activities should you choose? Does your activity require Central Bank or Ministry of Health pre-approval? Do your foreign parent documents require MOFA apostilles? One miscategorized activity code triggers a formal rejection in Sijilat and costs you weeks.
              </p>
            </div>

            <div className="space-y-2 pb-6 border-b border-[#e2e8f0] dark:border-[#1e293b]">
              <h3 className="font-heading font-bold text-lg text-[#8c6d1f] dark:text-[#e2c06d]">3. The Realisation</h3>
              <p className="text-[#475569] dark:text-[#cbd5e1] text-xs sm:text-sm">
                The international founders who navigate their Commercial Registration (CR) smoothly without repeated rejections do not know more legal statutes than you. The difference is simple: <strong>they execute the steps in the exact right order.</strong>
              </p>
            </div>

            <div className="space-y-2 pb-6 border-b border-[#e2e8f0] dark:border-[#1e293b]">
              <h3 className="font-heading font-bold text-lg text-[#8c6d1f] dark:text-[#e2c06d]">4. The 3 Decisions</h3>
              <ul className="space-y-2 text-xs sm:text-sm text-[#475569] dark:text-[#cbd5e1]">
                <li><strong className="text-[#8c6d1f] dark:text-[#e2c06d]">First:</strong> Define your commercial activity with extreme precision before filing, because it dictates your lease size, municipal zoning, and statutory licenses.</li>
                <li><strong className="text-[#8c6d1f] dark:text-[#e2c06d]">Second:</strong> Select your legal structure (W.L.L. vs. branch) to match your foreign shareholder liability and banking expectations.</li>
                <li><strong className="text-[#8c6d1f] dark:text-[#e2c06d]">Third:</strong> Audit and attest all shareholder passports and corporate resolutions once, thoroughly, before uploading to ministry portals.</li>
              </ul>
            </div>

            <div className="space-y-2">
              <h3 className="font-heading font-bold text-lg text-[#8c6d1f] dark:text-[#e2c06d]">5. The Result</h3>
              <p className="text-[#475569] dark:text-[#cbd5e1] text-xs sm:text-sm">
                You open your email to see your official Commercial Registration Certificate issued by the Ministry of Industry and Commerce, your investor residency approved, and your corporate bank account ready to accept client wires.
              </p>
            </div>
          </div>
        </div>

        {/* CTA to Blueprint & Offer */}
        <div className="text-center space-y-4">
          <Link
            to="/formation/blueprint"
            className="btn-gold inline-flex items-center gap-2 px-8 py-4 rounded-full text-xs font-bold uppercase tracking-wider text-white dark:text-[#070b14] shadow-2xl"
          >
            <BookOpen className="w-4 h-4" />
            <span>Open the 7-Step Interactive Blueprint &rarr;</span>
          </Link>
          <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-semibold text-[#8c6d1f] dark:text-[#e2c06d]">
            <Link to="/formation/offer" className="hover:underline">
              Or see our Done-With-You Setup Packages &rarr;
            </Link>
            <Link to="/services/business-registration" className="hover:underline">
              CR Service Scope &rarr;
            </Link>
            <Link to="/blog/register-company-bahrain" className="hover:underline">
              Sijilat Step-by-Step Guide &rarr;
            </Link>
            <Link to="/top-20-problems" className="hover:underline">
              Top 20 Setup Q&amp;As &rarr;
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
