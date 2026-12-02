import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { SEOHead } from '../../components/SEOHead';
import { Breadcrumbs } from '../../components/Breadcrumbs';
import { LeadModal } from '../../components/LeadModal';
import { AuthorityLinksBar } from '../../components/AuthorityLinksBar';
import { api } from '../../services/api';
import { CheckCircle2, XCircle, Calendar, HelpCircle } from 'lucide-react';

export function FormationOfferPage() {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedOffer, setSelectedOffer] = useState('');

  useEffect(() => {
    api.trackFunnelEvent('/formation/offer', 'view', { service: 'Fast-Track Formation Offer Package' });
  }, []);

  const handleQuoteClick = (tier: string) => {
    setSelectedOffer(tier);
    setModalOpen(true);
  };

  return (
    <>
      <SEOHead
        title="Done-With-You Bahrain Setup Offer | Ghazi Wazir"
        description="Have Bab Al-Khaleej handle your Bahrain CR filing, MOA drafting, and investor visa coordination step by step. Request a tailored quote today."
        canonical="https://ghazi-wazir.vercel.app/formation/offer"
        breadcrumbs={[
          { name: 'Home', item: '/' },
          { name: 'Formation', item: '/formation' },
          { name: 'Done-With-You Offer', item: '/formation/offer' },
        ]}
      />

      <div className="py-12 sm:py-20 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        <Breadcrumbs
          items={[
            { label: 'Home', to: '/' },
            { label: 'Formation', to: '/formation' },
            { label: 'Done-With-You Offer' },
          ]}
        />
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="tag inline-block">The Done-With-You Offer</div>
          <h1 className="font-heading font-bold text-3xl sm:text-5xl text-[#0f172a] dark:text-[#f8fafc] leading-tight tracking-tight">
            Let Us Build Your Bahrain Company{' '}
            <span className="text-gold-gradient">Step by Step</span>
          </h1>
          <p className="text-sm sm:text-base text-[#475569] dark:text-[#cbd5e1] leading-relaxed">
            Skip the bureaucratic learning curve. Bab Al-Khaleej reviews your commercial objectives, prepares verified documents, files through Sijilat, and tracks each approval until your business is active.
          </p>
        </div>

        {/* The 3 Paths */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Path 1: Essential */}
          <div className="card-luxury p-8 flex flex-col justify-between">
            <div className="space-y-4">
              <span className="text-xs font-bold text-[#8c6d1f] dark:text-[#e2c06d] uppercase tracking-wider block">Path 01</span>
              <h2 className="font-heading font-bold text-xl text-[#0f172a] dark:text-[#f8fafc]">Essential Formation</h2>
              <p className="text-xs text-[#475569] dark:text-[#cbd5e1] leading-relaxed">
                For solo founders who need a verified Commercial Registration (CR) quickly and cleanly.
              </p>

              <div className="py-3 border-y border-[#e2e8f0] dark:border-[#1e293b]">
                <span className="text-xs text-[#475569] dark:text-[#cbd5e1]">Scope:</span>
                <div className="font-heading font-bold text-lg text-[#8c6d1f] dark:text-[#e2c06d]">Tailored Quotation</div>
              </div>

              <ul className="space-y-2 text-xs text-[#0f172a] dark:text-[#f8fafc]">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#8c6d1f] dark:text-[#e2c06d] flex-none mt-0.5" />
                  <span>Commercial name clearance & registration</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#8c6d1f] dark:text-[#e2c06d] flex-none mt-0.5" />
                  <span>Activity code classification & municipal check</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#8c6d1f] dark:text-[#e2c06d] flex-none mt-0.5" />
                  <span>Drafting Memorandum of Association (MOA)</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#8c6d1f] dark:text-[#e2c06d] flex-none mt-0.5" />
                  <span>Bank introduction letter for account opening</span>
                </li>
              </ul>
            </div>

            <div className="pt-6">
              <button
                type="button"
                onClick={() => handleQuoteClick('Formation Offer: Essential Path')}
                className="w-full py-3 rounded-xl border border-[#cbd5e1] dark:border-[#334155] text-xs font-semibold text-[#0f172a] dark:text-[#f8fafc] hover:border-[#0f172a] dark:hover:border-[#e2c06d] transition-colors"
              >
                Request Quote
              </button>
            </div>
          </div>

          {/* Path 2: Complete Setup */}
          <div className="card-luxury p-8 flex flex-col justify-between border-gold-glow relative">
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-md bg-[#0f172a] text-[#e2c06d] border border-[#b48a32]/70 text-[10px] font-bold uppercase tracking-wider">
              Most Popular Choice
            </div>

            <div className="space-y-4">
              <span className="text-xs font-bold text-[#8c6d1f] dark:text-[#e2c06d] uppercase tracking-wider block">Path 02</span>
              <h2 className="font-heading font-bold text-xl text-[#0f172a] dark:text-[#f8fafc]">Complete Setup + Visa</h2>
              <p className="text-xs text-[#475569] dark:text-[#cbd5e1] leading-relaxed">
                Turnkey business registration plus partner/investor residency permits and CPR smart card clearing.
              </p>

              <div className="py-3 border-y border-[#e2e8f0] dark:border-[#1e293b]">
                <span className="text-xs text-[#475569] dark:text-[#cbd5e1]">Scope:</span>
                <div className="font-heading font-bold text-lg text-[#8c6d1f] dark:text-[#e2c06d]">Full Corporate Package</div>
              </div>

              <ul className="space-y-2 text-xs text-[#0f172a] dark:text-[#f8fafc]">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#8c6d1f] dark:text-[#e2c06d] flex-none mt-0.5" />
                  <span>Everything in Essential Path</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#8c6d1f] dark:text-[#e2c06d] flex-none mt-0.5" />
                  <span>Investor self-sponsorship visa application</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#8c6d1f] dark:text-[#e2c06d] flex-none mt-0.5" />
                  <span>Medical appointment & CPR smart card clearance</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#8c6d1f] dark:text-[#e2c06d] flex-none mt-0.5" />
                  <span>Commercial lease verification with municipality</span>
                </li>
              </ul>
            </div>

            <div className="pt-6">
              <button
                type="button"
                onClick={() => handleQuoteClick('Formation Offer: Complete Setup + Visa')}
                className="btn-gold w-full py-3.5 rounded-xl text-xs font-bold uppercase tracking-wider text-white dark:text-[#070b14]"
              >
                Request Complete Quote
              </button>
            </div>
          </div>

          {/* Path 3: Setup + Growth */}
          <div className="card-luxury p-8 flex flex-col justify-between">
            <div className="space-y-4">
              <span className="text-xs font-bold text-[#8c6d1f] dark:text-[#e2c06d] uppercase tracking-wider block">Path 03</span>
              <h2 className="font-heading font-bold text-xl text-[#0f172a] dark:text-[#f8fafc]">Setup + Growth Suite</h2>
              <p className="text-xs text-[#475569] dark:text-[#cbd5e1] leading-relaxed">
                Dual company execution: Bab Al-Khaleej corporate formation plus Back for Brand LLC digital funnels & GEO.
              </p>

              <div className="py-3 border-y border-[#e2e8f0] dark:border-[#1e293b]">
                <span className="text-xs text-[#475569] dark:text-[#cbd5e1]">Scope:</span>
                <div className="font-heading font-bold text-lg text-[#8c6d1f] dark:text-[#e2c06d]">Dual Enterprise Launch</div>
              </div>

              <ul className="space-y-2 text-xs text-[#0f172a] dark:text-[#f8fafc]">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#8c6d1f] dark:text-[#e2c06d] flex-none mt-0.5" />
                  <span>Complete Bahrain CR + Investor Residency</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#8c6d1f] dark:text-[#e2c06d] flex-none mt-0.5" />
                  <span>LMRA initial employee workforce quota filing</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#8c6d1f] dark:text-[#e2c06d] flex-none mt-0.5" />
                  <span>GEO / AEO semantic brand entity setup</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#8c6d1f] dark:text-[#e2c06d] flex-none mt-0.5" />
                  <span>High-converting VSL sales funnel architecture</span>
                </li>
              </ul>
            </div>

            <div className="pt-6">
              <button
                type="button"
                onClick={() => handleQuoteClick('Formation Offer: Setup + Growth Suite')}
                className="w-full py-3 rounded-xl border border-[#cbd5e1] dark:border-[#334155] text-xs font-semibold text-[#0f172a] dark:text-[#f8fafc] hover:border-[#0f172a] dark:hover:border-[#e2c06d] transition-colors"
              >
                Request Growth Quote
              </button>
            </div>
          </div>
        </div>

        {/* Who It Is For & Who It Is NOT For */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="card-luxury p-8 space-y-4 border-t-2 border-t-[#0f172a] dark:border-t-[#e2c06d]">
            <h3 className="font-heading font-bold text-xl text-[#0f172a] dark:text-[#f8fafc] flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-[#0f172a] dark:text-[#f8fafc]" />
              <span>Who This Is For</span>
            </h3>
            <ul className="space-y-3 text-xs text-[#475569] dark:text-[#cbd5e1]">
              <li className="flex items-start gap-2">
                <span className="text-[#0f172a] dark:text-[#f8fafc] font-bold">&bull;</span>
                <span>International entrepreneurs who value time and want zero filing errors.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#0f172a] dark:text-[#f8fafc] font-bold">&bull;</span>
                <span>Founders expanding branches or foreign subsidiaries into the GCC region.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#0f172a] dark:text-[#f8fafc] font-bold">&bull;</span>
                <span>Businesses that want modern digital infrastructure (GEO, AEO, funnels) ready on launch day.</span>
              </li>
            </ul>
          </div>

          <div className="card-luxury p-8 space-y-4 border-t-2 border-t-[#991b1b]">
            <h3 className="font-heading font-bold text-xl text-[#0f172a] dark:text-[#f8fafc] flex items-center gap-2">
              <XCircle className="w-5 h-5 text-[#991b1b] dark:text-[#fca5a5]" />
              <span>Who This Is NOT For</span>
            </h3>
            <ul className="space-y-3 text-xs text-[#475569] dark:text-[#cbd5e1]">
              <li className="flex items-start gap-2">
                <span className="text-[#991b1b] dark:text-[#fca5a5] font-bold">&bull;</span>
                <span>Anyone seeking illegal shortcuts, fake residency, or unofficial backchannels.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#991b1b] dark:text-[#fca5a5] font-bold">&bull;</span>
                <span>Individuals expecting statutory government guarantees from a private consultancy.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#991b1b] dark:text-[#fca5a5] font-bold">&bull;</span>
                <span>Founders unwilling to provide attested identity documents and legitimate commercial plans.</span>
              </li>
            </ul>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="card-luxury p-8 sm:p-10 space-y-6">
          <h3 className="font-heading font-bold text-2xl text-[#0f172a] dark:text-[#f8fafc] flex items-center gap-2">
            <HelpCircle className="w-6 h-6 text-[#8c6d1f] dark:text-[#e2c06d]" />
            <span>Frequently Asked Questions</span>
          </h3>

          <div className="space-y-4 text-xs sm:text-sm">
            <div className="p-4 bg-[#f8fafc] dark:bg-[#0b1220] rounded-xl border border-[#e2e8f0] dark:border-[#1e293b] space-y-1">
              <strong className="text-[#0f172a] dark:text-[#f8fafc] block">Do I need to be in Bahrain to incorporate?</strong>
              <p className="text-[#475569] dark:text-[#cbd5e1]">Initial commercial registration filings and trade name reservations can be initiated remotely via Power of Attorney. You will only need to visit Bahrain for mandatory biometric fingerprinting and medical examinations to finalize your CPR ID card.</p>
            </div>
            <div className="p-4 bg-[#f8fafc] dark:bg-[#0b1220] rounded-xl border border-[#e2e8f0] dark:border-[#1e293b] space-y-1">
              <strong className="text-[#0f172a] dark:text-[#f8fafc] block">How long does the entire process take?</strong>
              <p className="text-[#475569] dark:text-[#cbd5e1]">
                Indicative timelines vary (commonly 3 to 7 business days for preliminary registration without license and 1 to 2+ weeks for municipal and sector approvals depending on activity). Always VERIFY against official source (
                <a href="https://www.sijilat.bh" target="_blank" rel="noopener noreferrer" className="underline text-[#8c6d1f] dark:text-[#e2c06d] font-semibold">Sijilat</a>,{' '}
                <a href="https://www.moic.gov.bh" target="_blank" rel="noopener noreferrer" className="underline text-[#8c6d1f] dark:text-[#e2c06d] font-semibold">MOIC</a>,{' '}
                <a href="https://www.npra.gov.bh" target="_blank" rel="noopener noreferrer" className="underline text-[#8c6d1f] dark:text-[#e2c06d] font-semibold">NPRA</a>,{' '}
                <a href="https://www.lmra.gov.bh" target="_blank" rel="noopener noreferrer" className="underline text-[#8c6d1f] dark:text-[#e2c06d] font-semibold">LMRA</a>).
              </p>
            </div>
          </div>
        </div>

        {/* P.S. Note from Ghazi Wazir */}
        <div className="card-luxury p-8 border-t-2 border-t-[#8c6d1f] space-y-3 text-xs sm:text-sm text-[#0f172a] dark:text-[#f8fafc]">
          <h4 className="font-heading font-bold text-base text-[#8c6d1f] dark:text-[#e2c06d]">P.S. From Ghazi Wazir</h4>
          <p className="text-[#475569] dark:text-[#cbd5e1] leading-relaxed">
            Starting a business in a foreign country can feel intimidating when information is fragmented. When you work with Bab Al-Khaleej, you are not handing your company over to an anonymous call center. You have my personal executive oversight on your filings from day one.
          </p>
          <div className="pt-2">
            <Link to="/book" className="text-xs font-bold text-[#8c6d1f] dark:text-[#e2c06d] hover:underline flex items-center gap-1">
              <span>Book a consultation with me directly &rarr;</span>
            </Link>
          </div>
        </div>

        {/* Next Step Link */}
        <div className="text-center pt-4 space-y-3">
          <div>
            <Link
              to="/book"
              className="btn-gold inline-flex items-center gap-2 px-8 py-4 rounded-xl text-xs font-bold uppercase tracking-wider text-white dark:text-[#070b14] shadow-lg"
            >
              <Calendar className="w-4 h-4" />
              <span>Proceed to Consultation Booking</span>
            </Link>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-semibold text-[#8c6d1f] dark:text-[#e2c06d]">
            <Link to="/packages" className="hover:underline">Compare Full Dual-Entity Packages &rarr;</Link>
            <Link to="/blog" className="hover:underline">Executive Blog &amp; Backlink Hub &rarr;</Link>
          </div>
        </div>

        <AuthorityLinksBar scope="bahrain" excludePath="/formation/offer" />
      </div>

      <LeadModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        defaultService={selectedOffer}
      />
    </>
  );
}
