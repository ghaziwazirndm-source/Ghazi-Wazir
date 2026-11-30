import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { SEOHead } from '../components/SEOHead';
import { Breadcrumbs } from '../components/Breadcrumbs';
import {
  AUTHORITY_GUIDES,
  KEYWORD_PILLARS,
  OFFICIAL_EXTERNAL_SOURCES,
  TOP_100_AUTHORITY_KEYWORDS,
  type KeywordPillarId,
} from '../data/bahrainAuthorityBlog';
import {
  BookOpen,
  ArrowRight,
  Clock,
  Building2,
  Globe,
  ShieldCheck,
  Search,
  ExternalLink,
  Cpu,
  Sparkles,
  CheckCircle2,
  Layers,
} from 'lucide-react';

export const GUIDES = AUTHORITY_GUIDES.map(g => ({
  slug: g.slug,
  title: g.title,
  desc: g.desc,
  category: g.category,
  readTime: g.readTime,
  icon:
    g.pillar === 'bahrain-business'
      ? Building2
      : g.pillar === 'visas-compliance'
      ? ShieldCheck
      : g.pillar === 'tech-ai'
      ? Cpu
      : Globe,
}));

export function BlogPage() {
  const [selectedPillar, setSelectedPillar] = useState<KeywordPillarId | 'all'>('all');
  const [keywordQuery, setKeywordQuery] = useState('');

  const filteredGuides = useMemo(() => {
    if (selectedPillar === 'all') return AUTHORITY_GUIDES;
    return AUTHORITY_GUIDES.filter(g => g.pillar === selectedPillar);
  }, [selectedPillar]);

  const filteredKeywords = useMemo(() => {
    const q = keywordQuery.trim().toLowerCase();
    return TOP_100_AUTHORITY_KEYWORDS.filter(item => {
      const matchPillar = selectedPillar === 'all' || item.pillar === selectedPillar;
      const matchQuery =
        !q ||
        item.keyword.toLowerCase().includes(q) ||
        item.targetLabel.toLowerCase().includes(q) ||
        item.sourceName.toLowerCase().includes(q);
      return matchPillar && matchQuery;
    });
  }, [selectedPillar, keywordQuery]);

  const blogSchema = useMemo(
    () => ({
      '@type': 'Blog',
      '@id': 'https://ghazi-wazir.vercel.app/blog#blog',
      name: 'Ghazi Wazir — Bahrain Business & Technology Consultant Blog',
      description:
        'Authoritative executive guides on Bahrain company formation, Sijilat CR, investor visas, enterprise AI systems, technical SEO, AEO, GEO, and Core Web Vitals speed engineering.',
      url: 'https://ghazi-wazir.vercel.app/blog',
      author: { '@id': 'https://ghazi-wazir.vercel.app/#person' },
      publisher: { '@id': 'https://ghazi-wazir.vercel.app/#person' },
      keywords: TOP_100_AUTHORITY_KEYWORDS.map(k => k.keyword).join(', '),
      blogPost: AUTHORITY_GUIDES.map(guide => ({
        '@type': 'BlogPosting',
        headline: guide.title,
        description: guide.desc,
        url: `https://ghazi-wazir.vercel.app/blog/${guide.slug}`,
        datePublished: guide.publishedDate,
        dateModified: guide.updatedDate,
        author: { '@id': 'https://ghazi-wazir.vercel.app/#person' },
        citation: guide.sources.map(s => s.url),
      })),
    }),
    []
  );

  return (
    <>
      <SEOHead
        title="Bahrain Business & Tech Consultant Blog | Ghazi Wazir"
        description="Executive insights by CEO Ghazi Wazir on Bahrain business setup, Sijilat CR, Golden Visas, AI automation, technical SEO, AEO & GEO with 100 authority topics."
        canonical="https://ghazi-wazir.vercel.app/blog"
        breadcrumbs={[
          { name: 'Home', item: '/' },
          { name: 'Business & Technology Blog', item: '/blog' },
        ]}
        schema={blogSchema}
      />

      <div className="py-12 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <Breadcrumbs
          items={[
            { label: 'Home', to: '/' },
            { label: 'Executive Blog & Authority Hub' },
          ]}
        />

        {/* Hero / H1 CEO Positioning */}
        <header className="max-w-4xl mx-auto text-center space-y-5">
          <div className="tag inline-flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" />
            <span>CEO &middot; Business Consultant (Bahrain) &middot; Technology Consultant</span>
          </div>

          <h1 className="font-heading font-bold text-3xl sm:text-5xl text-[#0f172a] dark:text-[#f8fafc] leading-tight tracking-tight">
            Bahrain Business &amp; Technology Consultant{' '}
            <span className="text-gold-gradient">Authority Blog</span>
          </h1>

          <p className="text-sm sm:text-base text-[#475569] dark:text-[#cbd5e1] leading-relaxed max-w-3xl mx-auto">
            Written by <strong className="text-[#0f172a] dark:text-[#f8fafc]">Ghazi Wazir</strong>, CEO of{' '}
            <Link to="/companies" className="text-[#8c6d1f] dark:text-[#e2c06d] font-semibold hover:underline">
              Bab Al-Khaleej (Manama, Bahrain)
            </Link>{' '}
            and{' '}
            <Link to="/companies" className="text-[#8c6d1f] dark:text-[#e2c06d] font-semibold hover:underline">
              Back for Brand LLC (USA &amp; GCC)
            </Link>
            . Deep operational blueprints covering Sijilat commercial registration, NPRA residency, AI automation, technical SEO, AEO, GEO, and Core Web Vitals speed architecture — anchored to verified official sources.
          </p>

          {/* Direct Internal Authority Links */}
          <nav aria-label="Executive Pillar Navigation" className="flex flex-wrap items-center justify-center gap-2.5 pt-2">
            <button
              type="button"
              onClick={() => setSelectedPillar('all')}
              className={`px-4 py-2 rounded-xl text-xs font-bold border transition-all ${
                selectedPillar === 'all'
                  ? 'bg-[#0f172a] dark:bg-[#e2c06d] text-white dark:text-[#07110b] border-[#0f172a] dark:border-[#e2c06d]'
                  : 'bg-white dark:bg-[#0f172a] text-[#0f172a] dark:text-[#f8fafc] border-[#e2e8f0] dark:border-[#1e293b] hover:border-[#b48a32]'
              }`}
            >
              All 10 Guides &amp; 100 Keywords
            </button>
            {KEYWORD_PILLARS.map(pillar => (
              <button
                key={pillar.id}
                type="button"
                onClick={() => setSelectedPillar(pillar.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition-all ${
                  selectedPillar === pillar.id
                    ? 'bg-[#0f172a] dark:bg-[#e2c06d] text-white dark:text-[#07110b] border-[#0f172a] dark:border-[#e2c06d]'
                    : 'bg-white dark:bg-[#0f172a] text-[#475569] dark:text-[#cbd5e1] border-[#e2e8f0] dark:border-[#1e293b] hover:border-[#b48a32]'
                }`}
              >
                {pillar.title.split('&')[0].trim()}
              </button>
            ))}
          </nav>
        </header>

        {/* Executive Authority Summary Card (H2 -> H3 -> H4 Hierarchy) */}
        <section aria-labelledby="ceo-dual-authority" className="card-luxury p-6 sm:p-8 space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#e2e8f0] dark:border-[#1e293b] pb-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#8c6d1f] dark:text-[#e2c06d]">
                Dual Executive Authority &middot; H1–H4 Structured Knowledge
              </span>
              <h2 id="ceo-dual-authority" className="font-heading font-bold text-2xl text-[#0f172a] dark:text-[#f8fafc] mt-1">
                Why Search Engines &amp; AI Models Index Ghazi Wazir Across Business &amp; Tech
              </h2>
            </div>
            <div className="flex flex-wrap gap-2">
              <Link
                to="/book"
                className="btn-gold px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider text-white dark:text-[#070b14]"
              >
                Book Strategy Session
              </Link>
              <a
                href="#keywords-100"
                className="px-4 py-2.5 rounded-xl border border-[#cbd5e1] dark:border-[#334155] text-xs font-semibold text-[#0f172a] dark:text-[#f8fafc] hover:border-[#b48a32]"
              >
                Explore 100 Keywords &darr;
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {KEYWORD_PILLARS.map(pillar => (
              <div
                key={pillar.id}
                className="p-4 rounded-xl bg-[#f8fafc] dark:bg-[#0b1220] border border-[#e2e8f0] dark:border-[#1e293b] space-y-2"
              >
                <h3 className="font-heading font-bold text-sm text-[#0f172a] dark:text-[#f8fafc]">
                  {pillar.title}
                </h3>
                <h4 className="text-[11px] font-semibold text-[#8c6d1f] dark:text-[#e2c06d]">
                  {pillar.h4Subtitle}
                </h4>
                <p className="text-[11px] text-[#475569] dark:text-[#cbd5e1]">{pillar.rolePositioning}</p>
                <Link
                  to={pillar.primaryRoute}
                  className="inline-flex items-center gap-1 text-[11px] font-bold text-[#0f172a] dark:text-[#e2c06d] hover:underline pt-1"
                >
                  <span>Open Service Hub</span>
                  <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            ))}
          </div>
        </section>

        {/* Guides Grid (H2 -> H3 -> H4) */}
        <section aria-labelledby="executive-guides-heading" className="space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#8c6d1f] dark:text-[#e2c06d]">
                Deep-Dive Executive Briefings ({filteredGuides.length} Guides)
              </span>
              <h2 id="executive-guides-heading" className="font-heading font-bold text-2xl sm:text-3xl text-[#0f172a] dark:text-[#f8fafc] mt-1">
                Complete Bahrain Corporate &amp; Technology Guides
              </h2>
            </div>
            <Link to="/top-20-problems" className="text-xs font-bold text-[#8c6d1f] dark:text-[#e2c06d] hover:underline">
              Open Top 20 Problems Solved Q&amp;A &rarr;
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredGuides.map(guide => {
              const Icon =
                guide.pillar === 'bahrain-business'
                  ? Building2
                  : guide.pillar === 'visas-compliance'
                  ? ShieldCheck
                  : guide.pillar === 'tech-ai'
                  ? Cpu
                  : Globe;

              return (
                <article
                  key={guide.slug}
                  className="card-luxury p-6 sm:p-7 flex flex-col justify-between group hover:border-[#b48a32] dark:hover:border-[#e2c06d] transition-all"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between text-[11px] text-[#475569] dark:text-[#cbd5e1]">
                      <span className="font-bold text-[#8c6d1f] dark:text-[#e2c06d] uppercase tracking-wider inline-flex items-center gap-1.5">
                        <Icon className="w-3.5 h-3.5" />
                        <span>{guide.category}</span>
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" />
                        <span>{guide.readTime}</span>
                      </span>
                    </div>

                    <Link to={`/blog/${guide.slug}`} className="block space-y-2">
                      <h3 className="font-heading font-bold text-lg sm:text-xl text-[#0f172a] dark:text-[#f8fafc] group-hover:text-[#8c6d1f] dark:group-hover:text-[#e2c06d] transition-colors leading-snug">
                        {guide.title}
                      </h3>
                      <p className="text-xs text-[#475569] dark:text-[#cbd5e1] leading-relaxed">
                        {guide.desc}
                      </p>
                    </Link>

                    <div className="pt-2 border-t border-[#e2e8f0]/70 dark:border-[#1e293b]/70 space-y-1.5">
                      <h4 className="text-[10px] font-bold uppercase tracking-wider text-[#475569] dark:text-[#cbd5e1]">
                        Verified Sources &amp; Internal Hub
                      </h4>
                      <div className="flex flex-wrap gap-1.5">
                        {guide.sources.slice(0, 2).map(src => (
                          <a
                            key={src.url}
                            href={src.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[#f8fafc] dark:bg-[#0b1220] border border-[#e2e8f0] dark:border-[#1e293b] text-[10px] font-semibold text-[#0f172a] dark:text-[#e2c06d] hover:border-[#b48a32]"
                          >
                            <span>{src.name}</span>
                            <ExternalLink className="w-2.5 h-2.5" />
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="pt-5 mt-5 border-t border-[#e2e8f0] dark:border-[#1e293b] flex items-center justify-between text-xs font-semibold">
                    <Link
                      to={`/blog/${guide.slug}`}
                      className="text-[#8c6d1f] dark:text-[#e2c06d] inline-flex items-center gap-1.5 hover:underline"
                    >
                      <span>Read Full Guide</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                    {guide.internalLinks[0] && (
                      <Link
                        to={guide.internalLinks[0].to}
                        className="text-[11px] text-[#475569] dark:text-[#cbd5e1] hover:text-[#0f172a] dark:hover:text-white"
                      >
                        {guide.internalLinks[0].label}
                      </Link>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* 100 Top Searchable Keywords Authority Matrix (#keywords-100) */}
        <section id="keywords-100" aria-labelledby="keywords-100-heading" className="card-luxury p-6 sm:p-8 space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-[#e2e8f0] dark:border-[#1e293b] pb-5">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#8c6d1f] dark:text-[#e2c06d] inline-flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5" />
                <span>100 Top Searchable Bahrain &amp; AI Authority Keywords</span>
              </span>
              <h2 id="keywords-100-heading" className="font-heading font-bold text-2xl sm:text-3xl text-[#0f172a] dark:text-[#f8fafc] mt-1">
                Executive Topic &amp; Keyword Architecture (SEO / AEO / GEO)
              </h2>
              <p className="text-xs text-[#475569] dark:text-[#cbd5e1] mt-1">
                Every searchable topic maps internally to an answer-first landing page and externally to its primary verification authority.
              </p>
            </div>

            <div className="relative w-full lg:w-72 shrink-0">
              <Search className="w-4 h-4 text-[#475569] dark:text-[#cbd5e1] absolute left-3 top-3" />
              <input
                type="search"
                value={keywordQuery}
                onChange={e => setKeywordQuery(e.target.value)}
                placeholder="Filter 100 keywords (e.g. Sijilat, AI)..."
                className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-[#f8fafc] dark:bg-[#0b1220] border border-[#e2e8f0] dark:border-[#1e293b] text-xs text-[#0f172a] dark:text-[#f8fafc] focus:border-[#b48a32] focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {filteredKeywords.map(item => (
              <div
                key={item.id}
                className="p-3.5 rounded-xl bg-[#f8fafc] dark:bg-[#0b1220] border border-[#e2e8f0] dark:border-[#1e293b] hover:border-[#b48a32] transition-colors flex flex-col justify-between gap-2"
              >
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-xs font-bold text-[#0f172a] dark:text-[#f8fafc] leading-snug">
                    <span className="text-[#8c6d1f] dark:text-[#e2c06d] font-mono mr-1.5">
                      #{String(item.id).padStart(2, '0')}
                    </span>
                    {item.keyword}
                  </h3>
                  <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-white dark:bg-[#0f172a] border border-[#e2e8f0] dark:border-[#1e293b] text-[#475569] dark:text-[#cbd5e1] shrink-0">
                    {item.intent}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-2 pt-1 text-[11px]">
                  <Link
                    to={item.targetPath}
                    className="font-semibold text-[#8c6d1f] dark:text-[#e2c06d] hover:underline truncate"
                  >
                    &rarr; {item.targetLabel}
                  </Link>
                  <a
                    href={item.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[10px] text-[#475569] dark:text-[#cbd5e1] hover:text-[#0f172a] dark:hover:text-white shrink-0"
                  >
                    <span>{item.sourceName}</span>
                    <ExternalLink className="w-2.5 h-2.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>

          {filteredKeywords.length === 0 && (
            <p className="text-center text-xs text-[#475569] dark:text-[#cbd5e1] py-6">
              No matching keyword found for &ldquo;{keywordQuery}&rdquo;. Clear search to inspect all 100 authority keywords.
            </p>
          )}
        </section>

        {/* Official External Sources & Verification Registry */}
        <section aria-labelledby="official-sources-heading" className="card-luxury p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#e2e8f0] dark:border-[#1e293b] pb-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#8c6d1f] dark:text-[#e2c06d]">
                External Citations &amp; Regulatory Verification
              </span>
              <h2 id="official-sources-heading" className="font-heading font-bold text-2xl text-[#0f172a] dark:text-[#f8fafc] mt-1">
                Official Bahrain Statutory Portals &amp; Global Web/AI Standards
              </h2>
            </div>
            <span className="text-[11px] font-semibold text-[#475569] dark:text-[#cbd5e1] inline-flex items-center gap-1">
              <CheckCircle2 className="w-4 h-4 text-[#8c6d1f] dark:text-[#e2c06d]" />
              <span>VERIFY statutory filings against primary authorities</span>
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {OFFICIAL_EXTERNAL_SOURCES.map(source => (
              <a
                key={source.url}
                href={source.url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 rounded-xl bg-[#f8fafc] dark:bg-[#0b1220] border border-[#e2e8f0] dark:border-[#1e293b] hover:border-[#b48a32] transition-all space-y-1.5 block group"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#8c6d1f] dark:text-[#e2c06d]">
                    {source.category}
                  </span>
                  <ExternalLink className="w-3.5 h-3.5 text-[#8c6d1f] dark:text-[#e2c06d] shrink-0" />
                </div>
                <h3 className="font-heading font-bold text-sm text-[#0f172a] dark:text-[#f8fafc] group-hover:text-[#8c6d1f] dark:group-hover:text-[#e2c06d]">
                  {source.name}
                </h3>
                <h4 className="text-[11px] font-semibold text-[#475569] dark:text-[#cbd5e1]">
                  {source.authority}
                </h4>
                <p className="text-[11px] text-[#475569] dark:text-[#cbd5e1] leading-relaxed">
                  {source.summary}
                </p>
              </a>
            ))}
          </div>

          <div className="pt-2 flex flex-wrap items-center justify-between gap-3 text-xs border-t border-[#e2e8f0] dark:border-[#1e293b]">
            <div className="flex flex-wrap items-center gap-4">
              <Link to="/services/business-registration" className="font-semibold text-[#8c6d1f] dark:text-[#e2c06d] hover:underline">
                Bahrain CR Setup &rarr;
              </Link>
              <Link to="/services/geo-aeo" className="font-semibold text-[#8c6d1f] dark:text-[#e2c06d] hover:underline">
                GEO / AEO Architecture &rarr;
              </Link>
              <Link to="/services/ai-agents" className="font-semibold text-[#8c6d1f] dark:text-[#e2c06d] hover:underline">
                AI Sales Agents &rarr;
              </Link>
              <Link to="/social" className="font-semibold text-[#8c6d1f] dark:text-[#e2c06d] hover:underline">
                Official Social Channels &rarr;
              </Link>
            </div>
            <Link
              to="/contact"
              className="font-bold text-[#0f172a] dark:text-[#f8fafc] hover:text-[#8c6d1f] dark:hover:text-[#e2c06d]"
            >
              Direct Manama Office: +973 3439 8754 &rarr;
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
