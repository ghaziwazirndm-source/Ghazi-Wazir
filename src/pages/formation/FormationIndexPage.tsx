import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { SEOHead } from '../../components/SEOHead';
import { Breadcrumbs } from '../../components/Breadcrumbs';
import { AuthorityLinksBar } from '../../components/AuthorityLinksBar';
import { api } from '../../services/api';
import { CheckCircle2, ShieldCheck, Download, AlertCircle, Clock } from 'lucide-react';

export function FormationIndexPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    api.trackFunnelEvent('/formation', 'view', { service: 'Bahrain Formation Blueprint' });
  }, []);

  const handleOptIn = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) {
      setErrorMsg('Please enter your name and corporate email address.');
      return;
    }

    setLoading(true);
    setErrorMsg('');

    try {
      await api.submitLead({
        name,
        email,
        phone: whatsapp,
        service: 'Bahrain Formation Blueprint Funnel',
        message: 'Opted in for the free 7-Step Bahrain Company Formation Blueprint',
        consent: true,
      });

      api.trackFunnelEvent('/formation', 'opt_in', { service: 'Bahrain Formation Blueprint' });

      // Navigate to Epiphany Bridge video page
      navigate('/formation/bridge');
    } catch (err: any) {
      setErrorMsg(err.message || 'Opt-in failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <SEOHead
        title="Bahrain Company Formation Blueprint | Ghazi Wazir"
        description="Get the 7-step Bahrain Company Formation Blueprint covering Sijilat CR sequence, documents, and visas. Request instant access today."
        canonical="https://ghazi-wazir.vercel.app/formation"
        breadcrumbs={[
          { name: 'Home', item: '/' },
          { name: 'Bahrain Formation Blueprint', item: '/formation' },
        ]}
      />

      <div className="py-12 sm:py-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <Breadcrumbs
          items={[
            { label: 'Home', to: '/' },
            { label: 'Bahrain Formation Hub' },
          ]}
        />
        {/* Funnel Header */}
        <div className="text-center space-y-4">
          <div className="tag inline-block">Free Strategic Blueprint &middot; Bahrain Formation</div>
          <h1 className="font-heading font-black text-3xl sm:text-5xl text-[#0f172a] dark:text-[#f8fafc] leading-tight">
            Open Your Bahrain Company the Right Way,{' '}
            <span className="text-gold-gradient">Without Weeks of Guesswork</span>
          </h1>
          <p className="text-sm sm:text-base text-[#475569] dark:text-[#cbd5e1] max-w-2xl mx-auto leading-relaxed">
            Get the free 7-step Bahrain Company Formation Blueprint: the exact sequence to follow, documents to prepare, and critical Sijilat pitfalls that stall approvals.
          </p>
        </div>

        {/* 5 Blueprint Bullets */}
        <div className="card-luxury p-8 space-y-4 max-w-2xl mx-auto border-t-2 border-t-[#0f172a] dark:border-t-[#e2c06d]">
          <h2 className="font-heading font-bold text-lg text-[#0f172a] dark:text-[#f8fafc]">What This Free Blueprint Reveals:</h2>
          <ul className="space-y-3 text-xs sm:text-sm text-[#0f172a] dark:text-[#f8fafc]">
            <li className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-[#8c6d1f] dark:text-[#e2c06d] flex-none mt-0.5" />
              <span><strong>Step 1: Activity Classification:</strong> Why your business activity code is the single most critical decision and how it impacts capital requirements.</span>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-[#8c6d1f] dark:text-[#e2c06d] flex-none mt-0.5" />
              <span><strong>Step 2: Legal Form Selection:</strong> How to compare W.L.L. vs. branch vs. sole proprietorship before committing financial fees.</span>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-[#8c6d1f] dark:text-[#e2c06d] flex-none mt-0.5" />
              <span><strong>Step 3: Document Pre-Clearance:</strong> The exact attested shareholder documents and passport standards that pass MOIC review immediately.</span>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-[#8c6d1f] dark:text-[#e2c06d] flex-none mt-0.5" />
              <span><strong>Step 4: Visas & People:</strong> Calculating LMRA workforce quota sizing and securing Investor self-sponsorship residency.</span>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-[#8c6d1f] dark:text-[#e2c06d] flex-none mt-0.5" />
              <span><strong>Step 5: Client Acquisition:</strong> What most consultants miss: setting up GEO, AEO, and web funnels to win customers upon launch.</span>
            </li>
          </ul>
        </div>

        {/* Opt-in Form Card */}
        <div className="card-luxury p-8 sm:p-10 border-gold-glow max-w-lg mx-auto shadow-2xl">
          <form onSubmit={handleOptIn} className="space-y-4">
            <div className="text-center space-y-1 mb-2">
              <h2 className="font-heading font-bold text-xl text-[#0f172a] dark:text-[#f8fafc]">Instant Access to the Blueprint</h2>
              <p className="text-xs text-[#475569] dark:text-[#cbd5e1]">Enter your details below to proceed to the briefing video and interactive checklist.</p>
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-[#475569] dark:text-[#cbd5e1] uppercase tracking-wider mb-1">
                Your First Name *
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={e => setName(e.target.value)}
                placeholder="First name"
                className="w-full px-4 py-3 rounded-xl border border-[#e2e8f0] dark:border-[#1e293b] bg-[#f8fafc] dark:bg-[#0b1220] text-sm text-[#0f172a] dark:text-[#f8fafc] focus:outline-none focus:border-[#cbd5e1] dark:focus:border-[#e2c06d]"
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-[#475569] dark:text-[#cbd5e1] uppercase tracking-wider mb-1">
                Corporate Email Address *
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="name@company.com"
                className="w-full px-4 py-3 rounded-xl border border-[#e2e8f0] dark:border-[#1e293b] bg-[#f8fafc] dark:bg-[#0b1220] text-sm text-[#0f172a] dark:text-[#f8fafc] focus:outline-none focus:border-[#cbd5e1] dark:focus:border-[#e2c06d]"
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-[#475569] dark:text-[#cbd5e1] uppercase tracking-wider mb-1">
                WhatsApp Phone Number (Optional)
              </label>
              <input
                type="tel"
                value={whatsapp}
                onChange={e => setWhatsapp(e.target.value)}
                placeholder="+973 3xxx xxxx"
                className="w-full px-4 py-3 rounded-xl border border-[#e2e8f0] dark:border-[#1e293b] bg-[#f8fafc] dark:bg-[#0b1220] text-sm text-[#0f172a] dark:text-[#f8fafc] focus:outline-none focus:border-[#cbd5e1] dark:focus:border-[#e2c06d]"
              />
            </div>

            {errorMsg && (
              <div className="p-3 bg-[#fef2f2] dark:bg-[#450a0a]/60 border border-[#ff5d5d] rounded-xl flex items-center gap-2 text-xs text-[#991b1b] dark:text-[#fca5a5]">
                <AlertCircle className="w-4 h-4 flex-none" />
                <span>{errorMsg}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="btn-gold w-full py-4 rounded-full text-xs font-bold uppercase tracking-wider text-white dark:text-[#070b14] flex items-center justify-center gap-2 shadow-xl"
            >
              <Download className="w-4 h-4" />
              <span>{loading ? 'Registering Access...' : 'Send Me the Free Blueprint \u2192'}</span>
            </button>

            <p className="text-[11px] text-[#475569] dark:text-[#cbd5e1] text-center pt-1">
              🔒 Your details are stored securely. No spam. Unsubscribe anytime.
            </p>
          </form>
        </div>

        {/* Trust Badges */}
        <div className="flex flex-wrap justify-center gap-6 text-xs text-[#475569] dark:text-[#cbd5e1] text-center">
          <span className="flex items-center gap-1.5 text-[#0f172a] dark:text-[#f8fafc]">
            <CheckCircle2 className="w-4 h-4" />
            <span>100% Free Blueprint</span>
          </span>
          <span className="flex items-center gap-1.5">
            <Clock className="w-4 h-4 text-[#8c6d1f] dark:text-[#e2c06d]" />
            <span>Instant Digital Access</span>
          </span>
          <span className="flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-[#8c6d1f] dark:text-[#e2c06d]" />
            <span>Engineered for Bahrain MOIC & Sijilat</span>
          </span>
        </div>

        {/* Host Card */}
        <div className="card-luxury p-6 max-w-2xl mx-auto flex flex-col sm:flex-row items-center gap-5">
          <img
            src="/ghazi-wazir-photo.jpg"
            alt="Ghazi Wazir"
            className="w-20 h-20 rounded-full object-cover border-2 border-[#cbd5e1] dark:border-[#334155] flex-none"
          />
          <div className="space-y-1 text-center sm:text-left">
            <span className="text-xs font-bold text-[#8c6d1f] dark:text-[#e2c06d] uppercase tracking-wider block">Author &amp; Guide</span>
            <h3 className="font-heading font-bold text-base text-[#0f172a] dark:text-[#f8fafc]">Ghazi Wazir</h3>
            <p className="text-xs text-[#475569] dark:text-[#cbd5e1] leading-relaxed">
              CEO of Bab Al-Khaleej in Bahrain and Back for Brand LLC in the United States. Providing foreign founders with transparent, accountable company setup.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-semibold text-[#8c6d1f] dark:text-[#e2c06d]">
          <Link to="/services/business-registration" className="hover:underline">Bahrain CR Service Scope &rarr;</Link>
          <Link to="/blog/company-setup-bahrain-foreign-investors-guide" className="hover:underline">Foreign Investor Setup Guide &rarr;</Link>
          <Link to="/top-20-problems" className="hover:underline">Top 20 Setup &amp; Visa Q&amp;As &rarr;</Link>
        </div>

        <AuthorityLinksBar scope="bahrain" excludePath="/formation" />
      </div>
    </>
  );
}
