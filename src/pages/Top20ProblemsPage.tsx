import { Link, useSearchParams } from 'react-router-dom';
import { Calendar, ArrowRight, ShieldAlert, AlertTriangle } from 'lucide-react';
import { SEOHead } from '../components/SEOHead';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { Top20ProblemsHub } from '../components/Top20ProblemsHub';
import { AuthorityLinksBar } from '../components/AuthorityLinksBar';
import { TOP_20_PROBLEMS } from '../data/top20Problems';

export function Top20ProblemsPage() {
  const [searchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') || '';

  const faqSchema = {
    '@type': 'FAQPage',
    '@id': 'https://ghazi-wazir.vercel.app/top-20-problems#faq',
    mainEntity: TOP_20_PROBLEMS.map(item => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: `${item.solution} Detailed guidance is available at https://ghazi-wazir.vercel.app${item.internalLink.to}.`,
      },
    })),
  };

  return (
    <>
      <SEOHead
        title="Top 20 Bahrain Setup, Visa & GEO Solutions | Ghazi Wazir"
        description="Search 20 Q&As covering Bahrain Sijilat CR, 100% ownership, NPRA investor visas, LMRA permits, GEO, AEO & AI agents. Book a consultation."
        canonical="https://ghazi-wazir.vercel.app/top-20-problems"
        breadcrumbs={[
          { name: 'Home', item: '/' },
          { name: 'Top 20 Solutions', item: '/top-20-problems' },
        ]}
        schema={faqSchema}
      />

      <div className="bg-white dark:bg-[#0f172a] min-h-screen py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="space-y-6">
            <Breadcrumbs
              items={[
                { label: 'Home', to: '/' },
                { label: 'Top 20 Solutions' },
              ]}
            />

            <div className="max-w-3xl space-y-3">
              <div className="tag inline-block">Executive Advisory Dossier</div>
              <h1 className="font-heading font-bold text-3xl sm:text-5xl text-[#0f172a] dark:text-[#f8fafc] leading-tight">
                Top 20 Bahrain Setup, Visa, Tax &amp; AI Growth Problems Solved
              </h1>
              <p className="text-sm sm:text-base text-[#475569] dark:text-[#cbd5e1] leading-relaxed">
                Direct, answer-first guidance covering <a href="https://www.sijilat.bh" target="_blank" rel="noopener noreferrer" className="underline text-[#8c6d1f] dark:text-[#e2c06d] font-semibold">Sijilat</a> commercial registration, Sijili vs. 100% foreign-owned W.L.L. structures, <a href="https://www.npra.gov.bh" target="_blank" rel="noopener noreferrer" className="underline text-[#8c6d1f] dark:text-[#e2c06d] font-semibold">NPRA</a> investor and Golden residency, <a href="https://www.lmra.gov.bh" target="_blank" rel="noopener noreferrer" className="underline text-[#8c6d1f] dark:text-[#e2c06d] font-semibold">LMRA</a> quotas, and Back for Brand’s technical SEO, AEO, and GEO frameworks. Any summary of Bahraini law, fees, ownership rules, or timelines must be verified — VERIFY against official source (<a href="https://www.sijilat.bh" target="_blank" rel="noopener noreferrer" className="underline text-[#8c6d1f] dark:text-[#e2c06d]">Sijilat</a>, <a href="https://www.moic.gov.bh" target="_blank" rel="noopener noreferrer" className="underline text-[#8c6d1f] dark:text-[#e2c06d]">MOIC</a>, <a href="https://www.npra.gov.bh" target="_blank" rel="noopener noreferrer" className="underline text-[#8c6d1f] dark:text-[#e2c06d]">NPRA</a>, <a href="https://www.lmra.gov.bh" target="_blank" rel="noopener noreferrer" className="underline text-[#8c6d1f] dark:text-[#e2c06d]">LMRA</a>).
              </p>
            </div>
          </div>

          {/* Searchable 20 Q&As */}
          <Top20ProblemsHub hideHeader={true} initialQuery={initialQuery} />

          {/* Answer-First Comparison Matrices (AEO / Featured Snippet Tables) */}
          <section aria-labelledby="comparison-tables-heading" className="space-y-8 pt-4 border-t border-[#e2e8f0] dark:border-[#1e293b]">
            <div className="max-w-3xl space-y-2">
              <div className="tag inline-block">Structured Comparison Matrices</div>
              <h2 id="comparison-tables-heading" className="font-heading font-bold text-2xl sm:text-3xl text-[#0f172a] dark:text-[#f8fafc]">
                Bahrain Legal Vehicles &amp; Search Visibility Frameworks Compared
              </h2>
              <p className="text-xs sm:text-sm text-[#475569] dark:text-[#cbd5e1]">
                Side-by-side reference tables structured for founder clarity and clean answer-engine extraction.
              </p>
            </div>

            {/* Table 1: Bahrain Entities */}
            <div className="card-luxury p-6 space-y-4 overflow-x-auto">
              <h3 className="font-heading font-bold text-xl text-[#8c6d1f] dark:text-[#e2c06d]">
                1. Bahrain Company Structures: Sijili (Virtual) vs. W.L.L. vs. Foreign Branch
              </h3>
              <table className="w-full text-left text-xs border-collapse min-w-[640px]">
                <thead>
                  <tr className="border-b border-[#e2e8f0] dark:border-[#1e293b] text-[#475569] dark:text-[#cbd5e1] uppercase tracking-wider text-[11px]">
                    <th className="py-3 pr-4">Criteria</th>
                    <th className="py-3 pr-4">Sijili (Virtual CR)</th>
                    <th className="py-3 pr-4">W.L.L. (100% Foreign-Owned)</th>
                    <th className="py-3">Foreign Company Branch</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#e2e8f0] dark:divide-[#1e293b] text-[#1e293b] dark:text-[#e2e8f0]">
                  <tr>
                    <td className="py-3 pr-4 font-semibold text-[#0f172a] dark:text-[#f8fafc]">Foreign Investor Eligibility</td>
                    <td className="py-3 pr-4">Not eligible (Bahraini nationals only)</td>
                    <td className="py-3 pr-4">Up to 100% permitted across most ISIC4 activities</td>
                    <td className="py-3">100% owned by verified overseas parent company</td>
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 font-semibold text-[#0f172a] dark:text-[#f8fafc]">Commercial Address</td>
                    <td className="py-3 pr-4">No physical lease required</td>
                    <td className="py-3 pr-4">Approved physical office or compliant hub/flexi-desk</td>
                    <td className="py-3">Approved commercial premises in Bahrain</td>
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 font-semibold text-[#0f172a] dark:text-[#f8fafc]">LMRA Worker &amp; Investor Visas</td>
                    <td className="py-3 pr-4">Not eligible for foreign worker quotas</td>
                    <td className="py-3 pr-4">Eligible for Investor Visa &amp; LMRA staff quotas</td>
                    <td className="py-3">Eligible for LMRA permits &amp; branch management</td>
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 font-semibold text-[#0f172a] dark:text-[#f8fafc]">Audit &amp; Compliance</td>
                    <td className="py-3 pr-4">Restricted micro-activity scope</td>
                    <td className="py-3 pr-4">Annual audited financial statements via MOIC</td>
                    <td className="py-3">Parent attestation + Bahrain branch reporting</td>
                  </tr>
                </tbody>
              </table>
              <p className="text-[11px] text-[#475569] dark:text-[#cbd5e1]">
                Compliance note: Official fees, restricted ISIC activity exceptions, and quota formulas change periodically — <strong>VERIFY against official source</strong> (<a href="https://www.sijilat.bh" target="_blank" rel="noopener noreferrer" className="underline text-[#8c6d1f] dark:text-[#e2c06d]">Sijilat</a>, <a href="https://www.moic.gov.bh" target="_blank" rel="noopener noreferrer" className="underline text-[#8c6d1f] dark:text-[#e2c06d]">MOIC</a>, <a href="https://www.npra.gov.bh" target="_blank" rel="noopener noreferrer" className="underline text-[#8c6d1f] dark:text-[#e2c06d]">NPRA</a>, <a href="https://www.lmra.gov.bh" target="_blank" rel="noopener noreferrer" className="underline text-[#8c6d1f] dark:text-[#e2c06d]">LMRA</a>).
              </p>
            </div>

            {/* Table 2: SEO vs AEO vs GEO */}
            <div className="card-luxury p-6 space-y-4 overflow-x-auto">
              <h3 className="font-heading font-bold text-xl text-[#8c6d1f] dark:text-[#e2c06d]">
                2. Traditional SEO vs. AEO vs. GEO (Search Everywhere Architecture)
              </h3>
              <table className="w-full text-left text-xs border-collapse min-w-[640px]">
                <thead>
                  <tr className="border-b border-[#e2e8f0] dark:border-[#1e293b] text-[#475569] dark:text-[#cbd5e1] uppercase tracking-wider text-[11px]">
                    <th className="py-3 pr-4">Dimension</th>
                    <th className="py-3 pr-4">Traditional SEO</th>
                    <th className="py-3 pr-4">AEO (Answer Engine)</th>
                    <th className="py-3">GEO (Generative Engine)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#e2e8f0] dark:divide-[#1e293b] text-[#1e293b] dark:text-[#e2e8f0]">
                  <tr>
                    <td className="py-3 pr-4 font-semibold text-[#0f172a] dark:text-[#f8fafc]">Primary Surface</td>
                    <td className="py-3 pr-4">Google / Bing organic blue links</td>
                    <td className="py-3 pr-4">Featured Snippets, Voice &amp; AI Overviews</td>
                    <td className="py-3">ChatGPT, Perplexity, Gemini, Claude answers</td>
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 font-semibold text-[#0f172a] dark:text-[#f8fafc]">Core Technical Signals</td>
                    <td className="py-3 pr-4">Canonicals, Core Web Vitals, internal links</td>
                    <td className="py-3 pr-4">H2/H3 Q&amp;As, 40–60 word answers, tables, FAQPage</td>
                    <td className="py-3">Entity JSON-LD, AI bot access, off-site corroboration</td>
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 font-semibold text-[#0f172a] dark:text-[#f8fafc]">Measurement Focus</td>
                    <td className="py-3 pr-4">Keyword positions &amp; organic clicks</td>
                    <td className="py-3 pr-4">Zero-click snippet ownership &amp; direct calls</td>
                    <td className="py-3">Share of Model (SoM) &amp; citation sentiment</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* Competitive Trust & Missing Owner Facts Notice */}
          <section className="p-6 rounded-2xl bg-[#f8fafc] dark:bg-[#0b1220] border border-[#cbd5e1]/30 dark:border-[#334155]/30 space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#8c6d1f] dark:text-[#e2c06d]">
              <AlertTriangle className="w-4 h-4" />
              <span>Competitor Benchmark: Trust Signals Required from Owner</span>
            </div>
            <p className="text-xs text-[#475569] dark:text-[#cbd5e1] leading-relaxed">
              Leading Bahrain corporate consultancies and GEO agencies establish E-E-A-T authority with verifiable public records. To reach full parity, update these placeholders once confirmed:
            </p>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs text-[#1e293b] dark:text-[#e2e8f0]">
              <li>&bull; [OWNER TO PROVIDE: Bab Al-Khaleej Sijilat CR Number &amp; legal name]</li>
              <li>&bull; [OWNER TO PROVIDE: Back for Brand LLC Florida Sunbiz Document Number]</li>
              <li>&bull; [OWNER TO PROVIDE: Advisory fee schedule in BHD &amp; agency tiers in USD]</li>
              <li>&bull; [OWNER TO PROVIDE: Verified LinkedIn, Google Business Profile &amp; client case studies]</li>
            </ul>
          </section>

          <AuthorityLinksBar scope="both" excludePath="/top-20-problems" />

          {/* Official Verification & Next Action */}
          <section className="p-6 sm:p-8 rounded-2xl bg-[#f8fafc] dark:bg-[#0b1220] border border-[#e2e8f0] dark:border-[#1e293b] flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#8c6d1f] dark:text-[#e2c06d]">
                <ShieldAlert className="w-4 h-4" />
                <span>Private Consultancy &amp; Official Source Notice</span>
              </div>
              <p className="text-xs sm:text-sm text-[#475569] dark:text-[#cbd5e1] leading-relaxed">
                Bab Al-Khaleej and Back for Brand LLC are private consultancies, not government ministries or law firms. Always VERIFY against official source (<a href="https://www.sijilat.bh" target="_blank" rel="noopener noreferrer" className="underline text-[#8c6d1f] dark:text-[#e2c06d] font-semibold">Sijilat</a>, <a href="https://www.moic.gov.bh" target="_blank" rel="noopener noreferrer" className="underline text-[#8c6d1f] dark:text-[#e2c06d] font-semibold">MOIC</a>, <a href="https://www.npra.gov.bh" target="_blank" rel="noopener noreferrer" className="underline text-[#8c6d1f] dark:text-[#e2c06d] font-semibold">NPRA</a>, <a href="https://www.lmra.gov.bh" target="_blank" rel="noopener noreferrer" className="underline text-[#8c6d1f] dark:text-[#e2c06d] font-semibold">LMRA</a>) for live Bahrain statutory rules, fee schedules, and processing timelines.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                to="/blog"
                className="px-5 py-3 rounded-full border border-[#e2e8f0] dark:border-[#1e293b] hover:border-[#cbd5e1] dark:hover:border-[#e2c06d] text-xs font-semibold text-[#0f172a] dark:text-[#f8fafc] inline-flex items-center gap-2 transition-colors"
              >
                <span>Blog &amp; Backlink Hub</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#8c6d1f] dark:text-[#e2c06d]" />
              </Link>
              <Link
                to="/packages"
                className="px-5 py-3 rounded-full border border-[#e2e8f0] dark:border-[#1e293b] hover:border-[#cbd5e1] dark:hover:border-[#e2c06d] text-xs font-semibold text-[#0f172a] dark:text-[#f8fafc] inline-flex items-center gap-2 transition-colors"
              >
                <span>Packages</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#8c6d1f] dark:text-[#e2c06d]" />
              </Link>
              <Link
                to="/book"
                className="btn-gold px-6 py-3 rounded-full text-xs font-bold uppercase tracking-wider text-white dark:text-[#070b14] inline-flex items-center gap-2"
              >
                <Calendar className="w-3.5 h-3.5" />
                <span>Book Consultation</span>
              </Link>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
