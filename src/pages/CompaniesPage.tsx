import { Link } from 'react-router-dom';
import { SEOHead } from '../components/SEOHead';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { AuthorityLinksBar } from '../components/AuthorityLinksBar';
import { Building2, Globe, ArrowRight, CheckCircle2, Calendar, ShieldAlert, ExternalLink } from 'lucide-react';

export function CompaniesPage() {
  return (
    <>
      <SEOHead
        title="Bab Al-Khaleej & Back for Brand LLC | Ghazi Wazir"
        description="Meet Bab Al-Khaleej (Bahrain business registration & visas) and Back for Brand LLC (Florida GEO, AEO & AI agents). Book a consultation today."
        canonical="https://ghazi-wazir.vercel.app/companies"
        breadcrumbs={[
          { name: 'Home', item: '/' },
          { name: 'Companies', item: '/companies' },
        ]}
      />

      <div className="py-12 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <Breadcrumbs
          items={[
            { label: 'Home', to: '/' },
            { label: 'Two Companies Overview' },
          ]}
        />
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="tag inline-block">The Executive Ecosystem</div>
          <h1 className="font-heading font-black text-4xl sm:text-5xl text-[#0f172a] dark:text-[#f8fafc]">
            Two Companies. <span className="text-gold-gradient">One Standard.</span>
          </h1>
          <p className="text-base text-[#475569] dark:text-[#cbd5e1] leading-relaxed">
            Discover how Ghazi Wazir unifies traditional on-ground Middle Eastern commercial advisory with cutting-edge American AI and search technology.
          </p>
        </div>

        {/* Company 1: Bab Al-Khaleej */}
        <div className="card-luxury p-8 sm:p-12 border-t-4 border-t-[#0f172a] dark:border-t-[#e2c06d] grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6 text-left">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-[#f1f5f9] dark:bg-[#1e293b] border border-[#cbd5e1]/40 dark:border-[#334155]/40 flex items-center justify-center text-[#8c6d1f] dark:text-[#e2c06d]">
                <Building2 className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-[#8c6d1f] dark:text-[#e2c06d]">Bahrain Headquarters</span>
                <h2 className="font-heading font-black text-3xl text-[#0f172a] dark:text-[#f8fafc]">Bab Al-Khaleej</h2>
              </div>
            </div>

            <p className="text-sm text-[#475569] dark:text-[#cbd5e1] leading-relaxed">
              Bab Al-Khaleej is a premier Bahraini business advisory consultancy. We empower foreign investors, regional enterprises, and ambitious startups to establish an official, compliant presence in Bahrain with 100% foreign ownership eligibility.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-[#0f172a] dark:text-[#f8fafc]">
              <Link to="/services/business-registration" className="p-4 bg-[#f8fafc] dark:bg-[#0b1220] rounded-xl border border-[#e2e8f0] dark:border-[#1e293b] hover:border-[#b48a32] transition-colors space-y-1 block">
                <span className="font-bold text-[#8c6d1f] dark:text-[#e2c06d] block">Commercial Registration (CR) &rarr;</span>
                <p className="text-[#475569] dark:text-[#cbd5e1]">Sijilat filings, activity classification, and ministry clearances.</p>
              </Link>
              <Link to="/services/investor-visa" className="p-4 bg-[#f8fafc] dark:bg-[#0b1220] rounded-xl border border-[#e2e8f0] dark:border-[#1e293b] hover:border-[#b48a32] transition-colors space-y-1 block">
                <span className="font-bold text-[#8c6d1f] dark:text-[#e2c06d] block">Investor Visas &rarr;</span>
                <p className="text-[#475569] dark:text-[#cbd5e1]">Direct self-sponsorship partner visas for business shareholders.</p>
              </Link>
              <Link to="/services/worker-visa" className="p-4 bg-[#f8fafc] dark:bg-[#0b1220] rounded-xl border border-[#e2e8f0] dark:border-[#1e293b] hover:border-[#b48a32] transition-colors space-y-1 block">
                <span className="font-bold text-[#8c6d1f] dark:text-[#e2c06d] block">LMRA Worker Permits &rarr;</span>
                <p className="text-[#475569] dark:text-[#cbd5e1]">Work permits, quota allocations, and residency card clearing.</p>
              </Link>
              <Link to="/services/application-tracking" className="p-4 bg-[#f8fafc] dark:bg-[#0b1220] rounded-xl border border-[#e2e8f0] dark:border-[#1e293b] hover:border-[#b48a32] transition-colors space-y-1 block">
                <span className="font-bold text-[#8c6d1f] dark:text-[#e2c06d] block">Document Tracking &rarr;</span>
                <p className="text-[#475569] dark:text-[#cbd5e1]">Active queue follow-up and resolution of ministry inquiries.</p>
              </Link>
            </div>

            <div className="pt-2 flex flex-wrap gap-3">
              <Link to="/services/business-registration" className="btn-gold px-6 py-3 rounded-full text-xs font-bold uppercase tracking-wider text-white dark:text-[#070b14] flex items-center gap-2">
                <span>View Registration Services</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/formation" className="px-5 py-3 rounded-full border border-[#e2e8f0] dark:border-[#1e293b] text-xs font-semibold text-[#0f172a] dark:text-[#f8fafc] hover:border-[#cbd5e1] dark:hover:border-[#e2c06d]">
                Bahrain Formation Funnel
              </Link>
              <Link to="/blog/company-setup-bahrain-foreign-investors-guide" className="px-5 py-3 rounded-full border border-[#e2e8f0] dark:border-[#1e293b] text-xs font-semibold text-[#8c6d1f] dark:text-[#e2c06d] hover:border-[#b48a32]">
                Foreign Investor Guide &rarr;
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 bg-[#f8fafc] dark:bg-[#0b1220] border border-[#e2e8f0] dark:border-[#1e293b] rounded-2xl p-6 space-y-4">
            <h3 className="font-heading font-bold text-lg text-[#0f172a] dark:text-[#f8fafc]">
              Key Bab Al-Khaleej Facts &amp; Portals
            </h3>
            <ul className="space-y-3 text-xs text-[#475569] dark:text-[#cbd5e1]">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#8c6d1f] dark:text-[#e2c06d] flex-none mt-0.5" />
                <span>Headquartered at The Collective Hub, Yateem Center, Manama (+973 3439 8754) under CEO Ghazi Wazir.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#8c6d1f] dark:text-[#e2c06d] flex-none mt-0.5" />
                <span>Bahrain CR Number: [OWNER TO PROVIDE: Bab Al-Khaleej CR Number].</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#8c6d1f] dark:text-[#e2c06d] flex-none mt-0.5" />
                <span>
                  Private consultancy &mdash; VERIFY statutory rules, fees &amp; timelines against official source (
                  <a href="https://www.sijilat.bh" target="_blank" rel="noopener noreferrer" className="text-[#8c6d1f] dark:text-[#e2c06d] hover:underline">Sijilat</a>,{' '}
                  <a href="https://www.moic.gov.bh" target="_blank" rel="noopener noreferrer" className="text-[#8c6d1f] dark:text-[#e2c06d] hover:underline">MOIC</a>,{' '}
                  <a href="https://www.npra.gov.bh" target="_blank" rel="noopener noreferrer" className="text-[#8c6d1f] dark:text-[#e2c06d] hover:underline">NPRA</a>,{' '}
                  <a href="https://www.lmra.gov.bh" target="_blank" rel="noopener noreferrer" className="text-[#8c6d1f] dark:text-[#e2c06d] hover:underline">LMRA</a>).
                </span>
              </li>
            </ul>
            <div className="pt-3 border-t border-[#e2e8f0] dark:border-[#1e293b] flex flex-wrap gap-3 text-[11px] font-semibold">
              <Link to="/blog/bahrain-business-consultant-guide" className="text-[#8c6d1f] dark:text-[#e2c06d] hover:underline">
                Business Consultant Guide &rarr;
              </Link>
              <Link to="/top-20-problems" className="text-[#0f172a] dark:text-[#f8fafc] hover:underline">
                Top 20 Q&amp;As &rarr;
              </Link>
            </div>
          </div>
        </div>

        {/* Company 2: Back for Brand LLC */}
        <div className="card-luxury p-8 sm:p-12 border-t-4 border-t-[#8c6d1f] grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6 text-left">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-[#f1f5f9] dark:bg-[#1e293b] border border-[#8c6d1f]/40 flex items-center justify-center text-[#8c6d1f] dark:text-[#e2c06d]">
                <Globe className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-[#8c6d1f] dark:text-[#e2c06d]">USA Headquarters</span>
                <h2 className="font-heading font-black text-3xl text-[#0f172a] dark:text-[#f8fafc]">Back for Brand LLC</h2>
              </div>
            </div>

            <p className="text-sm text-[#475569] dark:text-[#cbd5e1] leading-relaxed">
              Back for Brand LLC is a Florida-registered technology and digital marketing company delivering advanced Generative Engine Optimization (GEO), Answer Engine Optimization (AEO), autonomous AI agents, and high-performance revenue funnels to businesses worldwide.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-[#0f172a] dark:text-[#f8fafc]">
              <Link to="/services/geo-aeo" className="p-4 bg-[#f8fafc] dark:bg-[#0b1220] rounded-xl border border-[#e2e8f0] dark:border-[#1e293b] hover:border-[#b48a32] transition-colors space-y-1 block">
                <span className="font-bold text-[#8c6d1f] dark:text-[#e2c06d] block">GEO &amp; AEO Systems &rarr;</span>
                <p className="text-[#475569] dark:text-[#cbd5e1]">Structured entity visibility in Perplexity, ChatGPT, and Google Gemini.</p>
              </Link>
              <Link to="/services/ai-agents" className="p-4 bg-[#f8fafc] dark:bg-[#0b1220] rounded-xl border border-[#e2e8f0] dark:border-[#1e293b] hover:border-[#b48a32] transition-colors space-y-1 block">
                <span className="font-bold text-[#8c6d1f] dark:text-[#e2c06d] block">Autonomous AI Agents &rarr;</span>
                <p className="text-[#475569] dark:text-[#cbd5e1]">Secure, 24/7 sales qualification bots with prompt injection defenses.</p>
              </Link>
              <Link to="/services/seo" className="p-4 bg-[#f8fafc] dark:bg-[#0b1220] rounded-xl border border-[#e2e8f0] dark:border-[#1e293b] hover:border-[#b48a32] transition-colors space-y-1 block">
                <span className="font-bold text-[#8c6d1f] dark:text-[#e2c06d] block">Organic &amp; Programmatic SEO &rarr;</span>
                <p className="text-[#475569] dark:text-[#cbd5e1]">Entity maps and technical search architecture that drive qualified traffic.</p>
              </Link>
              <Link to="/services/digital-marketing" className="p-4 bg-[#f8fafc] dark:bg-[#0b1220] rounded-xl border border-[#e2e8f0] dark:border-[#1e293b] hover:border-[#b48a32] transition-colors space-y-1 block">
                <span className="font-bold text-[#8c6d1f] dark:text-[#e2c06d] block">Conversion Funnels &amp; Paid Growth &rarr;</span>
                <p className="text-[#475569] dark:text-[#cbd5e1]">Direct-response VSL architectures and server-side conversion tracking.</p>
              </Link>
            </div>

            <div className="pt-2 flex flex-wrap gap-3">
              <Link to="/services/geo-aeo" className="btn-gold px-6 py-3 rounded-full text-xs font-bold uppercase tracking-wider text-white dark:text-[#070b14] flex items-center gap-2">
                <span>View Tech &amp; AI Services</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/packages" className="px-5 py-3 rounded-full border border-[#e2e8f0] dark:border-[#1e293b] text-xs font-semibold text-[#0f172a] dark:text-[#f8fafc] hover:border-[#cbd5e1] dark:hover:border-[#e2c06d]">
                Explore Tech Packages
              </Link>
              <Link to="/blog/bahrain-technology-ai-consultant" className="px-5 py-3 rounded-full border border-[#e2e8f0] dark:border-[#1e293b] text-xs font-semibold text-[#8c6d1f] dark:text-[#e2c06d] hover:border-[#b48a32]">
                Tech &amp; AI Playbook &rarr;
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 bg-[#f8fafc] dark:bg-[#0b1220] border border-[#e2e8f0] dark:border-[#1e293b] rounded-2xl p-6 space-y-4">
            <h3 className="font-heading font-bold text-lg text-[#0f172a] dark:text-[#f8fafc]">
              Key Back for Brand LLC Facts &amp; Standards
            </h3>
            <ul className="space-y-3 text-xs text-[#475569] dark:text-[#cbd5e1]">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#8c6d1f] dark:text-[#e2c06d] flex-none mt-0.5" />
                <span>Incorporated in the State of Florida, USA. Registration: [OWNER TO PROVIDE: Florida Sunbiz Number].</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#8c6d1f] dark:text-[#e2c06d] flex-none mt-0.5" />
                <span>Structured entity graphs, technical SEO, AEO, and autonomous AI agent architecture.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#8c6d1f] dark:text-[#e2c06d] flex-none mt-0.5" />
                <span>
                  Standards:{' '}
                  <a href="https://developers.google.com/search" target="_blank" rel="noopener noreferrer" className="text-[#8c6d1f] dark:text-[#e2c06d] hover:underline inline-flex items-center gap-0.5">
                    <span>Google Search Central</span>
                    <ExternalLink className="w-2.5 h-2.5" />
                  </a>,{' '}
                  <a href="https://schema.org" target="_blank" rel="noopener noreferrer" className="text-[#8c6d1f] dark:text-[#e2c06d] hover:underline">Schema.org</a>,{' '}
                  <a href="https://www.nist.gov/itl/ai-risk-management-framework" target="_blank" rel="noopener noreferrer" className="text-[#8c6d1f] dark:text-[#e2c06d] hover:underline">NIST AI RMF</a>.
                </span>
              </li>
            </ul>
            <div className="pt-3 border-t border-[#e2e8f0] dark:border-[#1e293b] flex flex-wrap gap-3 text-[11px] font-semibold">
              <Link to="/blog/technical-seo-aeo-geo-speed-architecture" className="text-[#8c6d1f] dark:text-[#e2c06d] hover:underline">
                SEO, AEO &amp; GEO Playbook &rarr;
              </Link>
              <Link to="/services/automation" className="text-[#0f172a] dark:text-[#f8fafc] hover:underline">
                CRM Automation &rarr;
              </Link>
            </div>
          </div>
        </div>

        {/* Statutory Notice */}
        <div className="card-luxury p-6 flex items-start gap-3 text-xs text-[#475569] dark:text-[#cbd5e1] bg-[#f8fafc] dark:bg-[#0b1220]">
          <ShieldAlert className="w-5 h-5 text-[#8c6d1f] dark:text-[#e2c06d] flex-none mt-0.5" />
          <p>
            <strong>Regulatory Disclosure:</strong> Bab Al-Khaleej and Back for Brand LLC are private consultancies and not government authorities or law firms. Always{' '}
            <strong>
              VERIFY against official source (
              <a href="https://www.sijilat.bh" target="_blank" rel="noopener noreferrer" className="text-[#8c6d1f] dark:text-[#e2c06d] hover:underline">Sijilat</a>,{' '}
              <a href="https://www.moic.gov.bh" target="_blank" rel="noopener noreferrer" className="text-[#8c6d1f] dark:text-[#e2c06d] hover:underline">MOIC</a>,{' '}
              <a href="https://www.npra.gov.bh" target="_blank" rel="noopener noreferrer" className="text-[#8c6d1f] dark:text-[#e2c06d] hover:underline">NPRA</a>,{' '}
              <a href="https://www.lmra.gov.bh" target="_blank" rel="noopener noreferrer" className="text-[#8c6d1f] dark:text-[#e2c06d] hover:underline">LMRA</a>)
            </strong>{' '}
            for statutory requirements and timelines.
          </p>
        </div>

        <AuthorityLinksBar scope="both" excludePath="/companies" />

        {/* Unified CTA */}
        <div className="text-center bg-white dark:bg-[#0f172a] border border-[#e2e8f0] dark:border-[#1e293b] rounded-3xl p-10 max-w-3xl mx-auto space-y-4">
          <h3 className="font-heading font-bold text-2xl text-[#0f172a] dark:text-[#f8fafc]">
            One Executive Discussion
          </h3>
          <p className="text-sm text-[#475569] dark:text-[#cbd5e1] max-w-xl mx-auto">
            Whether your immediate priority is establishing a Bahrain Commercial Registration or deploying generative AI marketing, speak directly with Ghazi Wazir.
          </p>
          <div className="pt-2">
            <Link to="/book" className="btn-gold inline-flex items-center gap-2 px-8 py-3.5 rounded-full text-xs font-bold uppercase tracking-wider text-white dark:text-[#070b14]">
              <Calendar className="w-4 h-4" />
              <span>Book Your Scoping Session</span>
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
