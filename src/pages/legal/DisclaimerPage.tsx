import { Link } from 'react-router-dom';
import { SEOHead } from '../../components/SEOHead';
import { ShieldAlert } from 'lucide-react';

export function DisclaimerPage() {
  return (
    <>
      <SEOHead
        title="Consultancy Disclaimer — Ghazi Wazir | Private Consultancy Notice"
        description="Statutory non-government consultancy disclaimer and general legal notice for Bab Al-Khaleej and Back for Brand LLC."
        canonical="https://ghazi-wazir.vercel.app/disclaimer"
      />

      <div className="py-16 sm:py-24 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 text-left">
        <div className="space-y-3">
          <div className="tag inline-block">Regulatory Notice</div>
          <h1 className="font-heading font-black text-3xl sm:text-4xl text-[#0f172a] dark:text-[#f8fafc]">
            Consultancy & Legal Disclaimer
          </h1>
          <p className="text-xs text-[#475569] dark:text-[#cbd5e1]">
            Mandatory disclosure regarding governmental status and legal advice limitations
          </p>
        </div>

        <div className="card-luxury p-8 sm:p-10 space-y-6 text-xs sm:text-sm text-[#475569] dark:text-[#cbd5e1] leading-relaxed border-t-2 border-t-[#0f172a] dark:border-t-[#e2c06d]">
          <div className="flex items-start gap-3 p-4 bg-white dark:bg-[#0f172a] rounded-xl border border-[#cbd5e1]/40 dark:border-[#334155]/40 text-[#0f172a] dark:text-[#f8fafc]">
            <ShieldAlert className="w-5 h-5 text-[#8c6d1f] dark:text-[#e2c06d] flex-none mt-0.5" />
            <p className="font-semibold text-xs leading-relaxed">
              Bab Al-Khaleej and Back for Brand LLC are independent private commercial consultancies. We are NOT a government ministry, official authority, immigration department, or law firm.
            </p>
          </div>

          <section className="space-y-2">
            <h2 className="font-heading font-bold text-lg text-[#0f172a] dark:text-[#f8fafc]">1. General Information Only</h2>
            <p>
              The content published across this website, including all guides, checklist blueprints, video sales letters, and automated AI agent responses, is provided exclusively for general business intelligence and scoping orientation. It does not constitute formal legal, taxation, or statutory immigration advice.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-heading font-bold text-lg text-[#0f172a] dark:text-[#f8fafc]">2. Government Authority Jurisdiction</h2>
            <p>
              In the Kingdom of Bahrain, all decisions regarding trade name reservation, Commercial Registration (CR) approval, commercial activity authorization, municipal address clearance, Labour Market Regulatory Authority (LMRA) workforce quota allocation, and investor/worker residency permits remain the sole, sovereign, and statutory prerogative of the relevant ministerial authorities.
            </p>
            <p>
              Neither Ghazi Wazir, Bab Al-Khaleej, nor Back for Brand LLC promises, warrants, or guarantees approval outcomes, specific processing speeds, or bureaucratic exceptions.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-heading font-bold text-lg text-[#0f172a] dark:text-[#f8fafc]">3. Technology & Search Engine Visibility</h2>
            <p>
              Back for Brand LLC provides Generative Engine Optimization (GEO) and technical SEO based on documented search engineering methodologies. We do not represent, partner with, or act on behalf of Google, OpenAI, Anthropic, or Perplexity. We make zero guarantees regarding specific search ranks, search traffic quantities, or commercial revenue generation.
            </p>
          </section>
        </div>
      </div>
    </>
  );
}
