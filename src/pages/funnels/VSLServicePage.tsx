import { useEffect } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { SEOHead } from '../../components/SEOHead';
import { SERVICES_CATALOG } from '../ServiceDetailPage';
import { api } from '../../services/api';
import {
  Play,
  Calendar,
  Phone,
  CheckCircle2,
  Clock,
  ShieldCheck,
  ShieldAlert,
  ArrowRight,
  Sparkles
} from 'lucide-react';
import { FunnelSalesAgent } from '../../components/FunnelSalesAgent';
import { AuthorityLinksBar } from '../../components/AuthorityLinksBar';

const LEGACY_FUNNEL_ALIASES: Record<string, string> = {
  'websites-funnels': '/funnels/digital-marketing',
  'web-development': '/funnels/digital-marketing',
  'mobile-app-development': '/funnels/automation',
  'graphic-design': '/funnels/digital-marketing',
};

export function VSLServicePage() {
  const { service } = useParams<{ service: string }>();
  if (service && LEGACY_FUNNEL_ALIASES[service]) {
    return <Navigate to={LEGACY_FUNNEL_ALIASES[service]} replace />;
  }
  const svc = service ? SERVICES_CATALOG[service] : null;

  useEffect(() => {
    if (svc) {
      api.trackFunnelEvent(`/funnels/${svc.id}`, 'view', { service: svc.name });
    }
  }, [svc?.id]);

  if (!svc) {
    return <Navigate to="/funnels" replace />;
  }

  return (
    <>
      <SEOHead
        title={`${svc.name} — Direct Executive VSL | Ghazi Wazir`}
        description={svc.headline}
        noindex={true}
      />

      <div className="py-12 sm:py-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Top Breadcrumb */}
        <div className="flex items-center gap-2 text-xs text-[#475569] dark:text-[#cbd5e1]">
          <Link to="/" className="hover:text-[#0f172a] dark:hover:text-white">Home</Link>
          <span>/</span>
          <Link to="/funnels" className="hover:text-[#0f172a] dark:hover:text-white">Funnels</Link>
          <span>/</span>
          <span className="text-[#8c6d1f] dark:text-[#e2c06d]">{svc.name}</span>
        </div>

        {/* Hero Headline */}
        <div className="text-center space-y-4">
          <div className="tag inline-block">{svc.company}</div>
          <h1 className="font-heading font-black text-3xl sm:text-5xl text-[#0f172a] dark:text-[#f8fafc] leading-tight">
            {svc.headline}
          </h1>
          <p className="text-sm sm:text-base text-[#475569] dark:text-[#cbd5e1] max-w-2xl mx-auto leading-relaxed">
            {svc.description}
          </p>
        </div>

        {/* Video Block or Host Card Fallback */}
        <div className="card-luxury p-6 sm:p-8 border-gold-glow max-w-3xl mx-auto shadow-2xl">
          <div className="flex flex-col sm:flex-row items-center gap-6">
            <img
              src="/ghazi-wazir-photo.jpg"
              alt="Ghazi Wazir"
              className="w-24 h-24 sm:w-32 sm:h-32 rounded-2xl object-cover border-2 border-[#cbd5e1] dark:border-[#334155] flex-none shadow-xl"
            />
            <div className="space-y-2 text-center sm:text-left flex-1">
              <div className="flex items-center justify-center sm:justify-start gap-2">
                <span className="font-heading font-bold text-xl text-[#0f172a] dark:text-[#f8fafc]">Ghazi Wazir</span>
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-[#f1f5f9] dark:bg-[#1e293b] text-[#0f172a] dark:text-[#f8fafc] font-bold border border-[#cbd5e1]/40 dark:border-[#334155]/40">
                  Founder &amp; CEO
                </span>
              </div>
              <p className="text-xs text-[#8c6d1f] dark:text-[#e2c06d] font-semibold">
                CEO &middot; Bab Al-Khaleej & Back for Brand LLC
              </p>
              <p className="text-xs text-[#475569] dark:text-[#cbd5e1] leading-relaxed">
                &ldquo;In this presentation, I outline the workflow, documentation scope, and official ministry steps for {svc.name}. VERIFY against official source (<a href="https://www.sijilat.bh" target="_blank" rel="noopener noreferrer" className="underline text-[#8c6d1f] dark:text-[#e2c06d]">Sijilat</a>, <a href="https://www.moic.gov.bh" target="_blank" rel="noopener noreferrer" className="underline text-[#8c6d1f] dark:text-[#e2c06d]">MOIC</a>, <a href="https://www.npra.gov.bh" target="_blank" rel="noopener noreferrer" className="underline text-[#8c6d1f] dark:text-[#e2c06d]">NPRA</a>, <a href="https://www.lmra.gov.bh" target="_blank" rel="noopener noreferrer" className="underline text-[#8c6d1f] dark:text-[#e2c06d]">LMRA</a>) for Bahrain regulatory requirements.&rdquo;
              </p>
              <div className="pt-2 text-[11px] text-[#b45309] dark:text-[#fbbf24] font-semibold flex items-center justify-center sm:justify-start gap-1">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Video Embed: CONFIGURATION REQUIRED (Awaiting embed URL)</span>
              </div>
            </div>
          </div>
        </div>

        {/* Main CTA Section */}
        <div className="text-center space-y-4 max-w-md mx-auto">
          <Link
            to="/book"
            className="block py-4 rounded-full text-xs font-bold uppercase tracking-wider text-white bg-[#0f172a] hover:bg-[#0f172a] shadow-[0_0_20px_rgba(56,189,248,0.3)] transition-all hover:scale-[1.02]"
          >
            📅 Book Your Free Consultation Now
          </Link>
          <a
            href={`https://wa.me/97334398754?text=Hello%20Ghazi%2C%20I%20am%20interested%20in%20your%20${encodeURIComponent(svc.name)}%20service.`}
            target="_blank"
            rel="noreferrer"
            className="block py-3.5 rounded-full border border-[#cbd5e1]/50 dark:border-[#334155]/50 text-xs font-bold text-[#0f172a] dark:text-[#f8fafc] hover:bg-white dark:hover:bg-[#1e293b] transition-colors"
          >
            💬 Fast WhatsApp Inquiry (+973 3439 8754)
          </a>
        </div>

        {/* Interactive Funnel Sales Agent */}
        <div className="max-w-2xl mx-auto">
          <FunnelSalesAgent
            funnelSlug={`/funnels/${svc.id}`}
            serviceName={svc.name}
            companyName={svc.company}
          />
        </div>

        {/* "What You Get" Section */}
        <div className="card-luxury p-8 sm:p-10 space-y-6 border-t-2 border-t-[#0f172a] dark:border-t-[#e2c06d]">
          <h2 className="font-heading font-bold text-2xl text-[#0f172a] dark:text-[#f8fafc]">
            What You Get With This Solution
          </h2>
          <div className="space-y-3">
            {svc.deliverables.map((item, idx) => (
              <div key={idx} className="flex items-start gap-3 p-3.5 bg-[#f8fafc] dark:bg-[#0b1220] rounded-xl border border-[#e2e8f0] dark:border-[#1e293b]">
                <CheckCircle2 className="w-5 h-5 text-[#8c6d1f] dark:text-[#e2c06d] flex-none mt-0.5" />
                <span className="text-xs sm:text-sm text-[#0f172a] dark:text-[#f8fafc] leading-relaxed">{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* 3-Step Process */}
        <div className="space-y-6">
          <h2 className="font-heading font-bold text-2xl text-[#0f172a] dark:text-[#f8fafc] text-center">
            Our 3-Step Execution Process
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="card-luxury p-6 space-y-2">
              <span className="text-xs font-bold text-[#8c6d1f] dark:text-[#e2c06d] block">Step 01</span>
              <h3 className="font-heading font-bold text-base text-[#0f172a] dark:text-[#f8fafc]">Discovery & Scoping</h3>
              <p className="text-xs text-[#475569] dark:text-[#cbd5e1] leading-relaxed">
                We review shareholder eligibility or technical infrastructure needs, verifying all documentation beforehand.
              </p>
            </div>
            <div className="card-luxury p-6 space-y-2">
              <span className="text-xs font-bold text-[#8c6d1f] dark:text-[#e2c06d] block">Step 02</span>
              <h3 className="font-heading font-bold text-base text-[#0f172a] dark:text-[#f8fafc]">Execution & Clearance</h3>
              <p className="text-xs text-[#475569] dark:text-[#cbd5e1] leading-relaxed">
                We submit official Sijilat filings or deploy semantic AI entity schemas with active monitoring.
              </p>
            </div>
            <div className="card-luxury p-6 space-y-2">
              <span className="text-xs font-bold text-[#8c6d1f] dark:text-[#e2c06d] block">Step 03</span>
              <h3 className="font-heading font-bold text-base text-[#0f172a] dark:text-[#f8fafc]">Active Delivery & Scale</h3>
              <p className="text-xs text-[#475569] dark:text-[#cbd5e1] leading-relaxed">
                Receive your Commercial Registration, investor smart cards, or live AI sales agent in production.
              </p>
            </div>
          </div>
        </div>

        {/* Meet the CEO */}
        <div className="card-luxury p-8 flex flex-col sm:flex-row items-center gap-6">
          <img
            src="/ghazi-wazir-photo.jpg"
            alt="Ghazi Wazir"
            className="w-20 h-20 rounded-full object-cover border border-[#cbd5e1] dark:border-[#334155] flex-none"
          />
          <div className="space-y-1 text-center sm:text-left">
            <span className="text-xs font-bold text-[#8c6d1f] dark:text-[#e2c06d] uppercase tracking-wider block">Direct Responsibility</span>
            <h3 className="font-heading font-bold text-lg text-[#0f172a] dark:text-[#f8fafc]">Meet Ghazi Wazir</h3>
            <p className="text-xs text-[#475569] dark:text-[#cbd5e1] leading-relaxed">
              Based in the Kingdom of Bahrain. Ghazi Wazir leads every commercial engagement personally, ensuring client operations are protected from regulatory errors and digital obsolescence.
            </p>
          </div>
        </div>

        {/* FAQ Accordion */}
        <div className="card-luxury p-6 sm:p-8 space-y-4">
          <h3 className="font-heading font-bold text-lg text-[#0f172a] dark:text-[#f8fafc]">Frequently Asked Questions</h3>
          <div className="space-y-3">
            {svc.faqs.map((f, idx) => (
              <div key={idx} className="p-4 bg-[#f8fafc] dark:bg-[#0b1220] rounded-xl border border-[#e2e8f0] dark:border-[#1e293b] space-y-1.5">
                <h4 className="font-bold text-xs text-[#8c6d1f] dark:text-[#e2c06d]">{f.q}</h4>
                <p className="text-xs text-[#475569] dark:text-[#cbd5e1] leading-relaxed">{f.a}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Regulatory Disclaimer */}
        <div className="card-luxury p-6 flex items-start gap-3 text-xs text-[#475569] dark:text-[#cbd5e1] bg-[#f8fafc] dark:bg-[#0b1220]">
          <ShieldAlert className="w-5 h-5 text-[#8c6d1f] dark:text-[#e2c06d] flex-none mt-0.5" />
          <p>
            <strong>Regulatory Disclaimer:</strong> Bab Al-Khaleej and Back for Brand LLC are private commercial and technical consultancies, not government bodies or law practices. Always verify live statutory rules on{' '}
            <a href="https://www.sijilat.bh" target="_blank" rel="noopener noreferrer" className="underline text-[#8c6d1f] dark:text-[#e2c06d] font-semibold">Sijilat</a>,{' '}
            <a href="https://www.moic.gov.bh" target="_blank" rel="noopener noreferrer" className="underline text-[#8c6d1f] dark:text-[#e2c06d] font-semibold">MOIC</a>,{' '}
            <a href="https://www.npra.gov.bh" target="_blank" rel="noopener noreferrer" className="underline text-[#8c6d1f] dark:text-[#e2c06d] font-semibold">NPRA</a>, and{' '}
            <a href="https://www.lmra.gov.bh" target="_blank" rel="noopener noreferrer" className="underline text-[#8c6d1f] dark:text-[#e2c06d] font-semibold">LMRA</a>.
          </p>
        </div>

        <AuthorityLinksBar
          scope={svc.company.includes('Bab Al-Khaleej') ? 'bahrain' : 'tech'}
          excludePath={`/services/${svc.id}`}
        />

        {/* Bottom CTA */}
        <div className="text-center pt-4 space-y-3">
          <div>
            <Link
              to="/book"
              className="btn-gold inline-flex items-center gap-2 px-8 py-4 rounded-full text-xs font-bold uppercase tracking-wider text-white dark:text-[#070b14] shadow-2xl"
            >
              <Calendar className="w-4 h-4" />
              <span>Lock Your Consultation Slot</span>
            </Link>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-semibold text-[#8c6d1f] dark:text-[#e2c06d]">
            <Link to={`/services/${svc.id}`} className="hover:underline">Full {svc.name} Specification &rarr;</Link>
            <Link to="/blog" className="hover:underline">Executive Blog &amp; Backlink Hub &rarr;</Link>
          </div>
        </div>
      </div>
    </>
  );
}
