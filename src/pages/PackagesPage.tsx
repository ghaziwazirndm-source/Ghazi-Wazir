import { useState } from 'react';
import { Link } from 'react-router-dom';
import { SEOHead } from '../components/SEOHead';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { LeadModal } from '../components/LeadModal';
import { AuthorityLinksBar } from '../components/AuthorityLinksBar';
import { CheckCircle2, Building2, Globe, ShieldAlert } from 'lucide-react';

export function PackagesPage() {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalService, setModalService] = useState('');

  const requestQuote = (pkgName: string) => {
    setModalService(pkgName);
    setModalOpen(true);
  };

  return (
    <>
      <SEOHead
        title="Bahrain Setup & AI Growth Packages | Ghazi Wazir"
        description="Explore Bab Al-Khaleej company setup tiers and Back for Brand GEO, AI agent, and funnel scopes. Request a tailored written quotation now."
        canonical="https://ghazi-wazir.vercel.app/packages"
        breadcrumbs={[
          { name: 'Home', item: '/' },
          { name: 'Packages & Tiers', item: '/packages' },
        ]}
      />

      <div className="py-12 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        <Breadcrumbs
          items={[
            { label: 'Home', to: '/' },
            { label: 'Packages & Service Tiers' },
          ]}
        />
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="tag inline-block">Transparent Scoping</div>
          <h1 className="font-heading font-black text-4xl sm:text-5xl text-[#0f172a] dark:text-[#f8fafc]">
            Corporate Packages & <span className="text-gold-gradient">Service Tiers</span>
          </h1>
          <p className="text-base text-[#475569] dark:text-[#cbd5e1] leading-relaxed">
            Every business has distinct operational requirements, ministry classifications, and digital objectives. We tailor our agreements to your verified corporate scope.
          </p>
        </div>

        {/* Section 1: Bab Al-Khaleej Corporate Setup Packages */}
        <div className="space-y-6">
          <div className="flex items-center gap-3 pb-2 border-b border-[#e2e8f0] dark:border-[#1e293b]">
            <Building2 className="w-6 h-6 text-[#8c6d1f] dark:text-[#e2c06d]" />
            <h2 className="font-heading font-bold text-2xl text-[#0f172a] dark:text-[#f8fafc]">
              Bahrain Corporate Formation Tiers (Bab Al-Khaleej)
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Tier 1 */}
            <div className="card-luxury p-8 flex flex-col justify-between">
              <div className="space-y-4">
                <span className="text-xs font-bold text-[#8c6d1f] dark:text-[#e2c06d] uppercase tracking-wider block">Tier 1</span>
                <h3 className="font-heading font-bold text-xl text-[#0f172a] dark:text-[#f8fafc]">Essential CR Setup</h3>
                <p className="text-xs text-[#475569] dark:text-[#cbd5e1] leading-relaxed">
                  Ideal for solo founders requiring swift commercial registration without initial employee quotas.
                </p>

                <div className="py-2 border-y border-[#e2e8f0] dark:border-[#1e293b]">
                  <span className="text-xs text-[#475569] dark:text-[#cbd5e1]">Fee Structure:</span>
                  <div className="font-heading font-bold text-lg text-[#8c6d1f] dark:text-[#e2c06d]">Custom Quotation</div>
                </div>

                <ul className="space-y-2.5 text-xs text-[#0f172a] dark:text-[#f8fafc]">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#8c6d1f] dark:text-[#e2c06d] flex-none mt-0.5" />
                    <span>Commercial Registration (CR) filing via Sijilat</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#8c6d1f] dark:text-[#e2c06d] flex-none mt-0.5" />
                    <span>Standard commercial activity approval coordination</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#8c6d1f] dark:text-[#e2c06d] flex-none mt-0.5" />
                    <span>Drafting of Memorandum of Association (MOA)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#8c6d1f] dark:text-[#e2c06d] flex-none mt-0.5" />
                    <span>Bank introduction letter for corporate account</span>
                  </li>
                </ul>
              </div>

              <div className="pt-8 space-y-2.5">
                <button
                  type="button"
                  onClick={() => requestQuote('Essential CR Setup Package')}
                  className="w-full py-3 rounded-full border border-[#e2e8f0] dark:border-[#1e293b] text-xs font-semibold text-[#0f172a] dark:text-[#f8fafc] hover:border-[#cbd5e1] dark:hover:border-[#e2c06d] transition-colors"
                >
                  Request Quote
                </button>
                <div className="flex items-center justify-between text-[11px] font-semibold px-1">
                  <Link to="/services/business-registration" className="text-[#8c6d1f] dark:text-[#e2c06d] hover:underline">
                    CR Scope &rarr;
                  </Link>
                  <Link to="/blog/register-company-bahrain" className="text-[#475569] dark:text-[#cbd5e1] hover:underline">
                    Sijilat Guide &rarr;
                  </Link>
                </div>
              </div>
            </div>

            {/* Tier 2: Complete */}
            <div className="card-luxury p-8 flex flex-col justify-between border-gold-glow relative">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-gradient-to-r from-[#0f172a] to-[#1e293b] text-white text-[10px] font-black uppercase tracking-wider">
                Most Requested
              </div>
              <div className="space-y-4">
                <span className="text-xs font-bold text-[#8c6d1f] dark:text-[#e2c06d] uppercase tracking-wider block">Tier 2</span>
                <h3 className="font-heading font-bold text-xl text-[#0f172a] dark:text-[#f8fafc]">Complete Setup + Investor Visa</h3>
                <p className="text-xs text-[#475569] dark:text-[#cbd5e1] leading-relaxed">
                  Full corporate registration combined with partner/investor residency permit and active document clearance.
                </p>

                <div className="py-2 border-y border-[#e2e8f0] dark:border-[#1e293b]">
                  <span className="text-xs text-[#475569] dark:text-[#cbd5e1]">Fee Structure:</span>
                  <div className="font-heading font-bold text-lg text-[#8c6d1f] dark:text-[#e2c06d]">Comprehensive Package</div>
                </div>

                <ul className="space-y-2.5 text-xs text-[#0f172a] dark:text-[#f8fafc]">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#8c6d1f] dark:text-[#e2c06d] flex-none mt-0.5" />
                    <span>All services in Essential CR Tier</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#8c6d1f] dark:text-[#e2c06d] flex-none mt-0.5" />
                    <span>Investor Visa application, medical, and CPR ID clearance</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#8c6d1f] dark:text-[#e2c06d] flex-none mt-0.5" />
                    <span>Municipality commercial address coordination</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#8c6d1f] dark:text-[#e2c06d] flex-none mt-0.5" />
                    <span>Direct application tracking in ministry queues</span>
                  </li>
                </ul>
              </div>

              <div className="pt-8 space-y-2.5">
                <button
                  type="button"
                  onClick={() => requestQuote('Complete Setup + Investor Visa')}
                  className="btn-gold w-full py-3.5 rounded-full text-xs font-bold uppercase tracking-wider text-white dark:text-[#070b14]"
                >
                  Request Complete Quote
                </button>
                <div className="flex items-center justify-between text-[11px] font-semibold px-1">
                  <Link to="/services/investor-visa" className="text-[#8c6d1f] dark:text-[#e2c06d] hover:underline">
                    Investor Visa Scope &rarr;
                  </Link>
                  <Link to="/blog/bahrain-golden-visa-vs-investor-visa" className="text-[#475569] dark:text-[#cbd5e1] hover:underline">
                    Residency Guide &rarr;
                  </Link>
                </div>
              </div>
            </div>

            {/* Tier 3: Growth */}
            <div className="card-luxury p-8 flex flex-col justify-between">
              <div className="space-y-4">
                <span className="text-xs font-bold text-[#8c6d1f] dark:text-[#e2c06d] uppercase tracking-wider block">Tier 3</span>
                <h3 className="font-heading font-bold text-xl text-[#0f172a] dark:text-[#f8fafc]">Setup + Growth Suite</h3>
                <p className="text-xs text-[#475569] dark:text-[#cbd5e1] leading-relaxed">
                  Seamlessly combines Bab Al-Khaleej corporate formation with Back for Brand LLC digital foundation and funnels.
                </p>

                <div className="py-2 border-y border-[#e2e8f0] dark:border-[#1e293b]">
                  <span className="text-xs text-[#475569] dark:text-[#cbd5e1]">Fee Structure:</span>
                  <div className="font-heading font-bold text-lg text-[#8c6d1f] dark:text-[#e2c06d]">Dual Enterprise Tier</div>
                </div>

                <ul className="space-y-2.5 text-xs text-[#0f172a] dark:text-[#f8fafc]">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#8c6d1f] dark:text-[#e2c06d] flex-none mt-0.5" />
                    <span>Complete Bahrain CR + Investor Residency</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#8c6d1f] dark:text-[#e2c06d] flex-none mt-0.5" />
                    <span>LMRA initial employee quota filing</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#8c6d1f] dark:text-[#e2c06d] flex-none mt-0.5" />
                    <span>GEO / AEO semantic brand foundation setup</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#8c6d1f] dark:text-[#e2c06d] flex-none mt-0.5" />
                    <span>Direct-response VSL funnel and conversion rate optimization</span>
                  </li>
                </ul>
              </div>

              <div className="pt-8 space-y-2.5">
                <button
                  type="button"
                  onClick={() => requestQuote('Setup + Growth Suite')}
                  className="w-full py-3 rounded-full border border-[#e2e8f0] dark:border-[#1e293b] text-xs font-semibold text-[#0f172a] dark:text-[#f8fafc] hover:border-[#cbd5e1] dark:hover:border-[#e2c06d] transition-colors"
                >
                  Request Suite Quote
                </button>
                <div className="flex items-center justify-between text-[11px] font-semibold px-1">
                  <Link to="/formation" className="text-[#8c6d1f] dark:text-[#e2c06d] hover:underline">
                    Formation Blueprint &rarr;
                  </Link>
                  <Link to="/blog/bahrain-business-consultant-guide" className="text-[#475569] dark:text-[#cbd5e1] hover:underline">
                    Advisory Guide &rarr;
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Section 2: Back for Brand LLC Technology Packages */}
        <div className="space-y-6 pt-10 border-t border-[#e2e8f0] dark:border-[#1e293b]">
          <div className="flex items-center gap-3 pb-2 border-b border-[#e2e8f0] dark:border-[#1e293b]">
            <Globe className="w-6 h-6 text-[#64748b] dark:text-[#94a3b8]" />
            <h2 className="font-heading font-bold text-2xl text-[#0f172a] dark:text-[#f8fafc]">
              Technology & AI Growth Packages (Back for Brand LLC)
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Tech 1 */}
            <div className="card-luxury p-8 flex flex-col justify-between">
              <div className="space-y-4">
                <h3 className="font-heading font-bold text-xl text-[#0f172a] dark:text-[#f8fafc]">GEO & AEO Implementation</h3>
                <p className="text-xs text-[#475569] dark:text-[#cbd5e1] leading-relaxed">
                  Entity authority architecture, schema structuring, and LLM answer box citations across ChatGPT, Perplexity, and Gemini.
                </p>
                <div className="py-2 border-y border-[#e2e8f0] dark:border-[#1e293b]">
                  <span className="text-xs text-[#475569] dark:text-[#cbd5e1]">Scope:</span>
                  <div className="font-heading font-bold text-sm text-[#0f172a] dark:text-[#f8fafc]">Monthly or Project-Based</div>
                </div>
              </div>
              <div className="pt-6 space-y-2.5">
                <button
                  type="button"
                  onClick={() => requestQuote('GEO and AEO Implementation Package')}
                  className="w-full py-3 rounded-full border border-[#e2e8f0] dark:border-[#1e293b] text-xs font-semibold text-[#0f172a] dark:text-[#f8fafc] hover:border-[#cbd5e1] dark:hover:border-[#e2c06d]"
                >
                  Inquire Scope
                </button>
                <div className="flex items-center justify-between text-[11px] font-semibold px-1">
                  <Link to="/services/geo-aeo" className="text-[#8c6d1f] dark:text-[#e2c06d] hover:underline">
                    GEO &amp; AEO Details &rarr;
                  </Link>
                  <Link to="/blog/what-is-geo-and-aeo" className="text-[#475569] dark:text-[#cbd5e1] hover:underline">
                    Read Guide &rarr;
                  </Link>
                </div>
              </div>
            </div>

            {/* Tech 2 */}
            <div className="card-luxury p-8 flex flex-col justify-between">
              <div className="space-y-4">
                <h3 className="font-heading font-bold text-xl text-[#0f172a] dark:text-[#f8fafc]">Autonomous AI Agent Suite</h3>
                <p className="text-xs text-[#475569] dark:text-[#cbd5e1] leading-relaxed">
                  Deploy custom server-side AI sales reps with verified knowledge base grounding, prompt injection security, and CRM handoff.
                </p>
                <div className="py-2 border-y border-[#e2e8f0] dark:border-[#1e293b]">
                  <span className="text-xs text-[#475569] dark:text-[#cbd5e1]">Scope:</span>
                  <div className="font-heading font-bold text-sm text-[#0f172a] dark:text-[#f8fafc]">Custom Development</div>
                </div>
              </div>
              <div className="pt-6 space-y-2.5">
                <button
                  type="button"
                  onClick={() => requestQuote('Autonomous AI Agent Deployment')}
                  className="w-full py-3 rounded-full border border-[#e2e8f0] dark:border-[#1e293b] text-xs font-semibold text-[#0f172a] dark:text-[#f8fafc] hover:border-[#cbd5e1] dark:hover:border-[#e2c06d]"
                >
                  Inquire Scope
                </button>
                <div className="flex items-center justify-between text-[11px] font-semibold px-1">
                  <Link to="/services/ai-agents" className="text-[#8c6d1f] dark:text-[#e2c06d] hover:underline">
                    AI Agent Architecture &rarr;
                  </Link>
                  <Link to="/blog/ai-agents-for-small-business" className="text-[#475569] dark:text-[#cbd5e1] hover:underline">
                    Read Guide &rarr;
                  </Link>
                </div>
              </div>
            </div>

            {/* Tech 3 */}
            <div className="card-luxury p-8 flex flex-col justify-between">
              <div className="space-y-4">
                <h3 className="font-heading font-bold text-xl text-[#0f172a] dark:text-[#f8fafc]">High-Converting VSL Funnel</h3>
                <p className="text-xs text-[#475569] dark:text-[#cbd5e1] leading-relaxed">
                  End-to-end direct-response funnel engineering: Russell Brunson Epiphany Bridge frameworks, video embeds, and slot locking.
                </p>
                <div className="py-2 border-y border-[#e2e8f0] dark:border-[#1e293b]">
                  <span className="text-xs text-[#475569] dark:text-[#cbd5e1]">Scope:</span>
                  <div className="font-heading font-bold text-sm text-[#0f172a] dark:text-[#f8fafc]">Turnkey Architecture</div>
                </div>
              </div>
              <div className="pt-6 space-y-2.5">
                <button
                  type="button"
                  onClick={() => requestQuote('High-Converting VSL Funnel')}
                  className="w-full py-3 rounded-full border border-[#e2e8f0] dark:border-[#1e293b] text-xs font-semibold text-[#0f172a] dark:text-[#f8fafc] hover:border-[#cbd5e1] dark:hover:border-[#e2c06d]"
                >
                  Inquire Scope
                </button>
                <div className="flex items-center justify-between text-[11px] font-semibold px-1">
                  <Link to="/services/digital-marketing" className="text-[#8c6d1f] dark:text-[#e2c06d] hover:underline">
                    Funnel Service &rarr;
                  </Link>
                  <Link to="/blog/technical-seo-aeo-geo-speed-architecture" className="text-[#475569] dark:text-[#cbd5e1] hover:underline">
                    Speed &amp; SEO Guide &rarr;
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Notice on Price Transparency */}
        <div className="card-luxury p-6 max-w-4xl mx-auto flex items-start gap-3 bg-[#f8fafc] dark:bg-[#0b1220] text-xs text-[#475569] dark:text-[#cbd5e1]">
          <ShieldAlert className="w-5 h-5 text-[#8c6d1f] dark:text-[#e2c06d] flex-none mt-0.5" />
          <p>
            <strong>Pricing Policy &amp; Official Fee Verification:</strong> Bahrain government fees (Sijilat CR fees, Chamber dues, LMRA levies, and municipality charges) vary by activity and headcount &mdash;{' '}
            <strong>
              VERIFY against official source (
              <a href="https://www.sijilat.bh" target="_blank" rel="noopener noreferrer" className="text-[#8c6d1f] dark:text-[#e2c06d] hover:underline">Sijilat</a>,{' '}
              <a href="https://www.moic.gov.bh" target="_blank" rel="noopener noreferrer" className="text-[#8c6d1f] dark:text-[#e2c06d] hover:underline">MOIC</a>,{' '}
              <a href="https://www.npra.gov.bh" target="_blank" rel="noopener noreferrer" className="text-[#8c6d1f] dark:text-[#e2c06d] hover:underline">NPRA</a>,{' '}
              <a href="https://www.lmra.gov.bh" target="_blank" rel="noopener noreferrer" className="text-[#8c6d1f] dark:text-[#e2c06d] hover:underline">LMRA</a>)
            </strong>. Consultancy fee brackets: [OWNER TO PROVIDE: Published Fee Ranges or Written Custom Proposal After Scoping].
          </p>
        </div>

        <AuthorityLinksBar scope="both" excludePath="/packages" />
      </div>

      <LeadModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        defaultService={modalService}
      />
    </>
  );
}
