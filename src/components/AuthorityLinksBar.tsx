import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Compass, ExternalLink } from 'lucide-react';

interface AuthorityLinksBarProps {
  scope?: 'bahrain' | 'tech' | 'both';
  excludePath?: string;
  title?: string;
}

interface InternalLinkItem {
  label: string;
  to: string;
  meta: string;
  group: 'bahrain' | 'tech' | 'core';
}

interface ExternalLinkItem {
  label: string;
  url: string;
  authority: string;
  group: 'bahrain' | 'tech';
}

const BLOG_GUIDE_LINKS: InternalLinkItem[] = [
  {
    label: 'Bahrain Foreign Investor Setup (Flagship Guide)',
    to: '/blog/company-setup-bahrain-foreign-investors-guide',
    meta: 'Bab Al-Khaleej · Pillar',
    group: 'bahrain',
  },
  {
    label: 'Business Consultant in Bahrain: CR, VAT & Structuring',
    to: '/blog/bahrain-business-consultant-guide',
    meta: 'Bab Al-Khaleej · Guide',
    group: 'bahrain',
  },
  {
    label: '10-Year Golden Residency vs Investor Visa in Bahrain',
    to: '/blog/bahrain-golden-visa-vs-investor-visa',
    meta: 'NPRA · Residency Guide',
    group: 'bahrain',
  },
  {
    label: 'How to Register a Company in Bahrain via Sijilat',
    to: '/blog/register-company-bahrain',
    meta: 'MOIC · Sijilat Guide',
    group: 'bahrain',
  },
  {
    label: 'Technology & AI Consultant in Bahrain & GCC',
    to: '/blog/bahrain-technology-ai-consultant',
    meta: 'Back for Brand LLC · Guide',
    group: 'tech',
  },
  {
    label: 'High-Speed Technical SEO, AEO & GEO Architecture',
    to: '/blog/technical-seo-aeo-geo-speed-architecture',
    meta: 'Core Web Vitals · Schema',
    group: 'tech',
  },
  {
    label: 'What Is GEO & AEO? Search Ranks to AI Answers',
    to: '/blog/what-is-geo-and-aeo',
    meta: 'Generative Engine Optimization',
    group: 'tech',
  },
  {
    label: 'AI Sales Agents for SMEs: Guardrails & CRM Routing',
    to: '/blog/ai-agents-for-small-business',
    meta: 'Automation · AI Systems',
    group: 'tech',
  },
];

const SITE_HUB_LINKS: InternalLinkItem[] = [
  { label: 'Executive Blog & 100-Article Roadmap', to: '/blog', meta: 'Knowledge Hub', group: 'core' },
  { label: '200 Verified Backlinks & Ecosystem Directory', to: '/blog#ecosystem-backlinks', meta: 'Citations & Directories', group: 'core' },
  { label: 'Top 20 Setup, Visa & AI Problems Solved', to: '/top-20-problems', meta: 'AEO Q&A', group: 'core' },
  { label: 'Business Registration (CR) in Bahrain', to: '/services/business-registration', meta: 'Bab Al-Khaleej', group: 'bahrain' },
  { label: 'Investor & Partner Visas (NPRA)', to: '/services/investor-visa', meta: 'Bab Al-Khaleej', group: 'bahrain' },
  { label: 'Worker Visas & LMRA Quota Clearance', to: '/services/worker-visa', meta: 'Bab Al-Khaleej', group: 'bahrain' },
  { label: 'Document Consultancy & MOFA Attestation', to: '/services/document-consultancy', meta: 'Bab Al-Khaleej', group: 'bahrain' },
  { label: 'GEO & AEO Entity Architecture', to: '/services/geo-aeo', meta: 'Back for Brand LLC', group: 'tech' },
  { label: 'Technical & Programmatic SEO', to: '/services/seo', meta: 'Back for Brand LLC', group: 'tech' },
  { label: 'Autonomous AI Sales Agents', to: '/services/ai-agents', meta: 'Back for Brand LLC', group: 'tech' },
  { label: 'Workflow & CRM Automation', to: '/services/automation', meta: 'Back for Brand LLC', group: 'tech' },
  { label: 'Packages & Corporate Service Tiers', to: '/packages', meta: 'Dual-Entity Scope', group: 'core' },
  { label: 'Bab Al-Khaleej & Back for Brand Overview', to: '/companies', meta: 'Dual Leadership', group: 'core' },
  { label: 'About CEO Ghazi Wazir', to: '/about', meta: 'Executive Bio', group: 'core' },
];

const OFFICIAL_EXTERNAL_PORTALS: ExternalLinkItem[] = [
  { label: 'Sijilat Commercial Registration', url: 'https://www.sijilat.bh', authority: 'MOIC Bahrain', group: 'bahrain' },
  { label: 'Ministry of Industry & Commerce (MOIC)', url: 'https://www.moic.gov.bh', authority: 'Kingdom of Bahrain', group: 'bahrain' },
  { label: 'LMRA Work Permits & Expat Portal', url: 'https://www.lmra.gov.bh', authority: 'Labour Market Authority', group: 'bahrain' },
  { label: 'NPRA Investor & Golden Visas', url: 'https://www.npra.gov.bh', authority: 'Ministry of Interior', group: 'bahrain' },
  { label: 'NBR Value Added Tax (10% VAT)', url: 'https://www.nbr.gov.bh', authority: 'National Bureau for Revenue', group: 'bahrain' },
  { label: 'Bahrain Economic Development Board', url: 'https://www.bahrainedb.com', authority: 'FDI & Sectors', group: 'bahrain' },
  { label: 'Tamkeen Bahrain Labour Fund', url: 'https://www.tamkeen.bh', authority: 'Enterprise Support', group: 'bahrain' },
  { label: 'Bahrain Chamber of Commerce (BCCI)', url: 'https://www.bahrainchamber.bh', authority: 'Commercial Chamber', group: 'bahrain' },
  { label: 'Google Search Central Guidelines', url: 'https://developers.google.com/search', authority: 'Technical SEO & Core Vitals', group: 'tech' },
  { label: 'Schema.org Structured Data Spec', url: 'https://schema.org', authority: 'Semantic Entity Graph', group: 'tech' },
  { label: 'web.dev Speed & Lighthouse Standards', url: 'https://web.dev/explore/fast', authority: 'Chrome Engineering', group: 'tech' },
  { label: 'NIST AI Risk Management Framework', url: 'https://www.nist.gov/itl/ai-risk-management-framework', authority: 'AI Governance Standard', group: 'tech' },
  { label: 'OWASP Top 10 for LLM Applications', url: 'https://owasp.org/www-project-top-10-for-large-language-model-applications/', authority: 'AI Security Standard', group: 'tech' },
  { label: 'LLMs.txt Discovery Specification', url: 'https://llmstxt.org/', authority: 'AI Retrieval Standard', group: 'tech' },
];

export function AuthorityLinksBar({
  scope = 'both',
  excludePath,
  title = 'Explore Related Guides, Services & Official Verification Portals',
}: AuthorityLinksBarProps) {
  const visibleGuides = BLOG_GUIDE_LINKS.filter(
    item =>
      item.to !== excludePath &&
      (scope === 'both' || item.group === scope)
  ).slice(0, 6);

  const visibleHubs = SITE_HUB_LINKS.filter(
    item =>
      item.to !== excludePath &&
      (scope === 'both' || item.group === 'core' || item.group === scope)
  ).slice(0, 6);

  const visibleExternal = OFFICIAL_EXTERNAL_PORTALS.filter(
    item => scope === 'both' || item.group === scope
  ).slice(0, 8);

  return (
    <section
      aria-label="Internal Cross-Links and External Verification Authorities"
      className="card-luxury p-6 sm:p-8 space-y-6"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#e2e8f0] dark:border-[#1e293b]">
        <div className="space-y-1">
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#8c6d1f] dark:text-[#e2c06d]">
            Internal Knowledge Graph &amp; External Citations
          </p>
          <h2 className="font-heading font-bold text-xl sm:text-2xl text-[#0f172a] dark:text-[#f8fafc]">
            {title}
          </h2>
        </div>
        <Link
          to="/blog"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#8c6d1f] dark:text-[#e2c06d] hover:underline whitespace-nowrap shrink-0"
        >
          <span>Full 100-Article &amp; Backlink Hub</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 text-xs">
        {/* Column 1: Blog Guides */}
        <div className="space-y-3">
          <h3 className="flex items-center gap-2 font-heading font-bold text-sm text-[#0f172a] dark:text-[#f8fafc]">
            <BookOpen className="w-4 h-4 text-[#8c6d1f] dark:text-[#e2c06d]" />
            <span>Executive Blog Briefings</span>
          </h3>
          <ul className="divide-y divide-[#e2e8f0] dark:divide-[#1e293b] border border-[#e2e8f0] dark:border-[#1e293b] rounded-xl bg-[#f8fafc] dark:bg-[#0b1220]">
            {visibleGuides.map(item => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  className="flex items-center justify-between gap-3 px-3.5 py-2.5 hover:bg-white dark:hover:bg-[#0f172a] transition-colors group"
                >
                  <div className="min-w-0">
                    <span className="font-semibold text-[#0f172a] dark:text-[#f8fafc] group-hover:text-[#8c6d1f] dark:group-hover:text-[#e2c06d] block truncate">
                      {item.label}
                    </span>
                    <span className="text-[11px] text-[#475569] dark:text-[#cbd5e1]">{item.meta}</span>
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 text-[#8c6d1f] dark:text-[#e2c06d] shrink-0" />
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 2: Internal Services & Hubs */}
        <div className="space-y-3">
          <h3 className="flex items-center gap-2 font-heading font-bold text-sm text-[#0f172a] dark:text-[#f8fafc]">
            <Compass className="w-4 h-4 text-[#8c6d1f] dark:text-[#e2c06d]" />
            <span>Services &amp; Advisory Sections</span>
          </h3>
          <ul className="divide-y divide-[#e2e8f0] dark:divide-[#1e293b] border border-[#e2e8f0] dark:border-[#1e293b] rounded-xl bg-[#f8fafc] dark:bg-[#0b1220]">
            {visibleHubs.map(item => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  className="flex items-center justify-between gap-3 px-3.5 py-2.5 hover:bg-white dark:hover:bg-[#0f172a] transition-colors group"
                >
                  <div className="min-w-0">
                    <span className="font-semibold text-[#0f172a] dark:text-[#f8fafc] group-hover:text-[#8c6d1f] dark:group-hover:text-[#e2c06d] block truncate">
                      {item.label}
                    </span>
                    <span className="text-[11px] text-[#475569] dark:text-[#cbd5e1]">{item.meta}</span>
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 text-[#8c6d1f] dark:text-[#e2c06d] shrink-0" />
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 3: Verified External Portals */}
        <div className="space-y-3">
          <h3 className="flex items-center gap-2 font-heading font-bold text-sm text-[#0f172a] dark:text-[#f8fafc]">
            <ExternalLink className="w-4 h-4 text-[#8c6d1f] dark:text-[#e2c06d]" />
            <span>Official Statutory &amp; Tech Sources</span>
          </h3>
          <ul className="divide-y divide-[#e2e8f0] dark:divide-[#1e293b] border border-[#e2e8f0] dark:border-[#1e293b] rounded-xl bg-[#f8fafc] dark:bg-[#0b1220]">
            {visibleExternal.map(item => (
              <li key={item.url}>
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-3 px-3.5 py-2.5 hover:bg-white dark:hover:bg-[#0f172a] transition-colors group"
                >
                  <div className="min-w-0">
                    <span className="font-semibold text-[#0f172a] dark:text-[#f8fafc] group-hover:text-[#8c6d1f] dark:group-hover:text-[#e2c06d] block truncate">
                      {item.label}
                    </span>
                    <span className="text-[11px] text-[#475569] dark:text-[#cbd5e1]">{item.authority}</span>
                  </div>
                  <ExternalLink className="w-3.5 h-3.5 text-[#8c6d1f] dark:text-[#e2c06d] shrink-0" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
