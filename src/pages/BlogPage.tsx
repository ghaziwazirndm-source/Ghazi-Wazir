import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { SEOHead } from '../components/SEOHead';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { api } from '../services/api';
import {
  AUTHORITY_GUIDES,
  KEYWORD_PILLARS,
  OFFICIAL_EXTERNAL_SOURCES,
  TOP_100_AUTHORITY_KEYWORDS,
  type KeywordPillarId,
} from '../data/bahrainAuthorityBlog';
import {
  AUTHORITY_CLUSTERS,
  MASTER_100_ARTICLES,
} from '../data/authorityArticles100';
import {
  BACKLINK_CATEGORIES,
  MASTER_200_BACKLINKS,
} from '../data/authorityBacklinks200';
import { FLAGSHIP_ARTICLE_1 } from '../data/flagshipArticle1';
import type { AuthorityCompany, BacklinkCategoryId, FullGeneratedArticle } from '../types/authority';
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
  FileText,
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
  const [publishedAuthority, setPublishedAuthority] = useState<FullGeneratedArticle[]>([FLAGSHIP_ARTICLE_1]);
  const [companyFilter, setCompanyFilter] = useState<'ALL' | AuthorityCompany>('ALL');
  const [selectedClusterId, setSelectedClusterId] = useState<string>('ALL');
  const [planSearch, setPlanSearch] = useState('');
  const [backlinkCat, setBacklinkCat] = useState<'ALL' | BacklinkCategoryId>('ALL');
  const [backlinkSearch, setBacklinkSearch] = useState('');

  useEffect(() => {
    let active = true;
    api
      .getPublicAuthorityArticles()
      .then(res => {
        if (!active || !Array.isArray(res?.articles)) return;
        const byNumber = new Map<number, FullGeneratedArticle>();
        byNumber.set(FLAGSHIP_ARTICLE_1.articleNumber, FLAGSHIP_ARTICLE_1);
        res.articles.forEach(art => {
          if (art && art.status === 'published') {
            byNumber.set(art.articleNumber, art);
          }
        });
        setPublishedAuthority(
          Array.from(byNumber.values()).sort((a, b) => a.articleNumber - b.articleNumber)
        );
      })
      .catch(() => {
        // Keep Flagship #1 fallback silently if offline
      });
    return () => {
      active = false;
    };
  }, []);

  const publishedSlugSet = useMemo(
    () => new Set(publishedAuthority.map(a => a.urlSlug)),
    [publishedAuthority]
  );

  const visibleClusters = useMemo(() => {
    if (companyFilter === 'ALL') return AUTHORITY_CLUSTERS;
    return AUTHORITY_CLUSTERS.filter(c => c.company === companyFilter);
  }, [companyFilter]);

  const filteredMaster100 = useMemo(() => {
    const q = planSearch.trim().toLowerCase();
    return MASTER_100_ARTICLES.filter(art => {
      if (companyFilter !== 'ALL' && art.company !== companyFilter) return false;
      if (selectedClusterId !== 'ALL' && art.clusterId !== selectedClusterId) return false;
      if (!q) return true;
      return (
        art.proposedH1.toLowerCase().includes(q) ||
        art.primaryKeyword.toLowerCase().includes(q) ||
        art.clusterName.toLowerCase().includes(q) ||
        art.urlSlug.toLowerCase().includes(q)
      );
    });
  }, [companyFilter, selectedClusterId, planSearch]);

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

  const filteredBacklinks = useMemo(() => {
    const q = backlinkSearch.trim().toLowerCase();
    return MASTER_200_BACKLINKS.filter(item => {
      if (backlinkCat !== 'ALL' && item.category !== backlinkCat) return false;
      if (!q) return true;
      return (
        item.websiteName.toLowerCase().includes(q) ||
        item.relevance.toLowerCase().includes(q) ||
        item.geoRelevance.toLowerCase().includes(q) ||
        item.suggestedAnchorText.toLowerCase().includes(q) ||
        item.proposedDestinationUrl.toLowerCase().includes(q)
      );
    });
  }, [backlinkCat, backlinkSearch]);

  const blogSchema = useMemo(
    () => ({
      '@type': 'Blog',
      '@id': 'https://ghazi-wazir.vercel.app/blog#blog',
      name: 'Ghazi Ur Rehman — Bahrain Business & Technology Consultant Blog',
      description:
        'Authoritative executive guides on Bahrain company formation, Sijilat CR, investor visas, enterprise AI systems, technical SEO, AEO, GEO, and Core Web Vitals speed engineering.',
      url: 'https://ghazi-wazir.vercel.app/blog',
      author: { '@id': 'https://ghazi-wazir.vercel.app/#person' },
      publisher: { '@id': 'https://ghazi-wazir.vercel.app/#person' },
      keywords: TOP_100_AUTHORITY_KEYWORDS.map(k => k.keyword).join(', '),
      blogPost: [
        ...publishedAuthority.map(art => ({
          '@type': 'BlogPosting',
          headline: art.h1Title,
          description: art.metaDescription,
          url: `https://ghazi-wazir.vercel.app${art.urlSlug}`,
          datePublished: new Date(art.generatedAt).toISOString().slice(0, 10),
          dateModified: new Date(art.updatedAt).toISOString().slice(0, 10),
          author: { '@id': 'https://ghazi-wazir.vercel.app/#person' },
          citation: art.externalSources.map(s => s.url),
        })),
        ...AUTHORITY_GUIDES.map(guide => ({
          '@type': 'BlogPosting',
          headline: guide.title,
          description: guide.desc,
          url: `https://ghazi-wazir.vercel.app/blog/${guide.slug}`,
          datePublished: guide.publishedDate,
          dateModified: guide.updatedDate,
          author: { '@id': 'https://ghazi-wazir.vercel.app/#person' },
          citation: guide.sources.map(s => s.url),
        })),
      ],
    }),
    [publishedAuthority]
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
              <a
                href="#ecosystem-backlinks"
                className="px-4 py-2.5 rounded-xl border border-[#cbd5e1] dark:border-[#334155] text-xs font-semibold text-[#0f172a] dark:text-[#f8fafc] hover:border-[#b48a32]"
              >
                200 Backlinks &amp; Authorities &darr;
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

        {/* Published Authority Flagship & 10-Cluster 100-Article Master Architecture */}
        <section id="master-100-articles" aria-labelledby="master-100-heading" className="space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-1.5">
              <p className="text-xs font-bold uppercase tracking-wider text-[#8c6d1f] dark:text-[#e2c06d]">
                BUILD. ESTABLISH. GROW. AUTOMATE. &middot; Ghazi Ur Rehman
              </p>
              <h2
                id="master-100-heading"
                className="font-heading font-bold text-2xl sm:text-3xl text-[#0f172a] dark:text-[#f8fafc]"
              >
                Flagship Authority Briefings &amp; 100-Article Dual-Company Roadmap
              </h2>
              <p className="text-xs sm:text-sm text-[#475569] dark:text-[#cbd5e1] max-w-3xl">
                Publish-ready AEO &amp; GEO architecture spanning{' '}
                <strong className="text-[#0f172a] dark:text-[#f8fafc]">Bab Al Khaleej Business Consultancy</strong>{' '}
                (Articles #1&ndash;50) and{' '}
                <strong className="text-[#0f172a] dark:text-[#f8fafc]">Back for Brand LLC</strong>{' '}
                (Articles #51&ndash;100) across 10 non-cannibalizing topical clusters.
              </p>
            </div>
            <div className="text-xs text-[#475569] dark:text-[#cbd5e1] tabular-nums shrink-0">
              <strong className="text-[#0f172a] dark:text-[#f8fafc]">{publishedAuthority.length}</strong> Published &middot;{' '}
              <strong className="text-[#0f172a] dark:text-[#f8fafc]">100</strong> Mapped Topics
            </div>
          </div>

          {/* Live Published Authority Articles */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {publishedAuthority.map(art => (
              <article
                key={art.articleNumber}
                className="card-luxury p-6 sm:p-7 flex flex-col justify-between gap-5 border-[#b48a32]/40 dark:border-[#e2c06d]/40 hover:border-[#b48a32] transition-colors"
              >
                <div className="space-y-3">
                  <div className="text-[11px] font-semibold text-[#8c6d1f] dark:text-[#e2c06d] tabular-nums">
                    Article #{String(art.articleNumber).padStart(2, '0')} &middot; {art.company} &middot; {art.clusterName}
                  </div>
                  <Link to={art.urlSlug} className="block group space-y-2">
                    <h3 className="font-heading font-bold text-xl text-[#0f172a] dark:text-[#f8fafc] group-hover:text-[#8c6d1f] dark:group-hover:text-[#e2c06d] leading-snug transition-colors">
                      {art.h1Title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#475569] dark:text-[#cbd5e1] leading-relaxed">
                      {art.quickAnswerBlock}
                    </p>
                  </Link>
                </div>
                <div className="pt-4 border-t border-[#e2e8f0] dark:border-[#1e293b] flex flex-wrap items-center justify-between gap-3 text-xs">
                  <span className="text-[#475569] dark:text-[#cbd5e1]">
                    Primary focus: <strong className="text-[#0f172a] dark:text-[#f8fafc]">{art.primaryKeyword}</strong>
                  </span>
                  <Link
                    to={art.urlSlug}
                    className="inline-flex items-center gap-1.5 font-bold text-[#8c6d1f] dark:text-[#e2c06d] hover:underline"
                  >
                    <span>Read Full Article</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          {/* 10-Cluster 100-Article Explorer */}
          <div className="card-luxury p-6 sm:p-8 space-y-6">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-[#e2e8f0] dark:border-[#1e293b] pb-5">
              <div>
                <h3 className="font-heading font-bold text-lg sm:text-xl text-[#0f172a] dark:text-[#f8fafc] flex items-center gap-2">
                  <FileText className="w-5 h-5 text-[#8c6d1f] dark:text-[#e2c06d]" />
                  <span>100-Article Master Architecture Explorer (Zero Keyword Cannibalization)</span>
                </h3>
                <p className="text-xs text-[#475569] dark:text-[#cbd5e1] mt-1">
                  Inspect how every URL across both companies builds non-overlapping SEO, AEO, and GEO authority.
                </p>
              </div>
              <div className="relative w-full lg:w-72">
                <Search className="w-4 h-4 text-[#475569] dark:text-[#cbd5e1] absolute left-3 top-2.5" />
                <input
                  type="search"
                  value={planSearch}
                  onChange={e => setPlanSearch(e.target.value)}
                  placeholder="Search 100 article titles or slugs..."
                  className="w-full pl-9 pr-3 py-2 rounded-xl bg-[#f8fafc] dark:bg-[#0b1220] border border-[#e2e8f0] dark:border-[#1e293b] text-xs text-[#0f172a] dark:text-[#f8fafc] focus:border-[#b48a32] focus:outline-none"
                />
              </div>
            </div>

            {/* Company + Cluster Filters */}
            <div className="space-y-3">
              <div className="flex flex-wrap gap-2">
                {(
                  [
                    { id: 'ALL', label: 'All 100 Articles' },
                    { id: 'Bab Al Khaleej Business Consultancy', label: 'Bab Al Khaleej (#1–50)' },
                    { id: 'Back for Brand LLC', label: 'Back for Brand LLC (#51–100)' },
                  ] as const
                ).map(item => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setCompanyFilter(item.id);
                      setSelectedClusterId('ALL');
                    }}
                    className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition-colors ${
                      companyFilter === item.id
                        ? 'bg-[#0f172a] dark:bg-[#e2c06d] text-white dark:text-[#07110b] border-[#0f172a] dark:border-[#e2c06d]'
                        : 'bg-[#f8fafc] dark:bg-[#0b1220] text-[#475569] dark:text-[#cbd5e1] border-[#e2e8f0] dark:border-[#1e293b] hover:border-[#b48a32]'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => setSelectedClusterId('ALL')}
                  className={`px-2.5 py-1.5 rounded-lg text-[11px] font-semibold border transition-colors ${
                    selectedClusterId === 'ALL'
                      ? 'border-[#b48a32] text-[#8c6d1f] dark:text-[#e2c06d] bg-white dark:bg-[#0f172a]'
                      : 'border-[#e2e8f0] dark:border-[#1e293b] text-[#475569] dark:text-[#cbd5e1]'
                  }`}
                >
                  All Clusters ({visibleClusters.length})
                </button>
                {visibleClusters.map(cluster => (
                  <button
                    key={cluster.id}
                    type="button"
                    onClick={() => setSelectedClusterId(cluster.id)}
                    className={`px-2.5 py-1.5 rounded-lg text-[11px] font-semibold border transition-colors text-left ${
                      selectedClusterId === cluster.id
                        ? 'border-[#b48a32] text-[#8c6d1f] dark:text-[#e2c06d] bg-white dark:bg-[#0f172a]'
                        : 'border-[#e2e8f0] dark:border-[#1e293b] text-[#475569] dark:text-[#cbd5e1]'
                    }`}
                  >
                    #{cluster.number} {cluster.name.split('&')[0].trim()}
                  </button>
                ))}
              </div>
            </div>

            {/* Responsive 100-Article List */}
            <div className="overflow-x-auto border border-[#e2e8f0] dark:border-[#1e293b] rounded-xl max-h-[420px] overflow-y-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead className="sticky top-0 bg-[#f8fafc] dark:bg-[#0b1220] border-b border-[#e2e8f0] dark:border-[#1e293b] text-[#475569] dark:text-[#cbd5e1]">
                  <tr>
                    <th className="py-2.5 px-3 font-bold">#</th>
                    <th className="py-2.5 px-3 font-bold">Proposed H1, Target URL &amp; Cross-Links</th>
                    <th className="py-2.5 px-3 font-bold hidden md:table-cell">Primary Keyword &amp; Sources</th>
                    <th className="py-2.5 px-3 font-bold hidden lg:table-cell">Intent &middot; Stage</th>
                    <th className="py-2.5 px-3 font-bold text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#e2e8f0] dark:divide-[#1e293b]">
                  {filteredMaster100.map(art => {
                    const isPublished = publishedSlugSet.has(art.urlSlug);
                    const clickableInternal = art.internalLinks.filter(
                      l => l.status === 'existing' || publishedSlugSet.has(l.url)
                    );
                    return (
                      <tr
                        key={art.articleNumber}
                        className="hover:bg-[#f8fafc]/70 dark:hover:bg-[#0b1220]/60 transition-colors"
                      >
                        <td className="py-3 px-3 font-mono font-bold text-[#8c6d1f] dark:text-[#e2c06d] tabular-nums align-top">
                          {String(art.articleNumber).padStart(2, '0')}
                        </td>
                        <td className="py-3 px-3 align-top space-y-1.5">
                          {isPublished ? (
                            <Link
                              to={art.urlSlug}
                              className="font-bold text-[#0f172a] dark:text-[#f8fafc] hover:text-[#8c6d1f] dark:hover:text-[#e2c06d] hover:underline block"
                            >
                              {art.proposedH1}
                            </Link>
                          ) : (
                            <span className="font-semibold text-[#0f172a] dark:text-[#f8fafc] block">
                              {art.proposedH1}
                            </span>
                          )}
                          <span className="text-[11px] font-mono text-[#475569] dark:text-[#cbd5e1] block">
                            {art.urlSlug} &middot; {art.company}
                          </span>
                          {clickableInternal.length > 0 && (
                            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] pt-0.5">
                              <span className="text-[#475569] dark:text-[#94a3b8] font-semibold">Internal:</span>
                              {clickableInternal.slice(0, 3).map(link => (
                                <Link
                                  key={link.url}
                                  to={link.url}
                                  className="text-[#8c6d1f] dark:text-[#e2c06d] hover:underline font-medium"
                                >
                                  {link.anchorText}
                                </Link>
                              ))}
                            </div>
                          )}
                        </td>
                        <td className="py-3 px-3 text-[#475569] dark:text-[#cbd5e1] hidden md:table-cell align-top space-y-1.5">
                          <span className="block text-[#0f172a] dark:text-[#f8fafc] font-medium">
                            {art.primaryKeyword}
                          </span>
                          {art.externalSources.length > 0 && (
                            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px]">
                              {art.externalSources.slice(0, 3).map(src => (
                                <a
                                  key={src.url}
                                  href={src.url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-0.5 text-[#8c6d1f] dark:text-[#e2c06d] hover:underline"
                                >
                                  <span>{src.authorityName}</span>
                                  <ExternalLink className="w-2.5 h-2.5" />
                                </a>
                              ))}
                            </div>
                          )}
                        </td>
                        <td className="py-3 px-3 text-[#475569] dark:text-[#cbd5e1] hidden lg:table-cell align-top">
                          {art.searchIntent} &middot; {art.funnelStage}
                        </td>
                        <td className="py-3 px-3 text-right align-top whitespace-nowrap">
                          {isPublished ? (
                            <Link
                              to={art.urlSlug}
                              className="inline-flex items-center gap-1 font-bold text-emerald-700 dark:text-emerald-400 hover:underline"
                            >
                              <span>Published</span>
                              <ArrowRight className="w-3 h-3" />
                            </Link>
                          ) : (
                            <span className="text-[#475569] dark:text-[#cbd5e1]">
                              {art.priority.split('—')[0].trim()} &middot; Planned
                            </span>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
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

          <div className="pt-4 flex flex-wrap items-center justify-between gap-3 text-xs border-t border-[#e2e8f0] dark:border-[#1e293b]">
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
              <Link to="/packages" className="font-semibold text-[#8c6d1f] dark:text-[#e2c06d] hover:underline">
                Corporate Packages &rarr;
              </Link>
              <Link to="/companies" className="font-semibold text-[#8c6d1f] dark:text-[#e2c06d] hover:underline">
                Companies Overview &rarr;
              </Link>
              <Link to="/about" className="font-semibold text-[#8c6d1f] dark:text-[#e2c06d] hover:underline">
                About CEO Ghazi Wazir &rarr;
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

        {/* 200 Ecosystem Backlinks, Directories, Chambers & External Authority Directory (#ecosystem-backlinks) */}
        <section id="ecosystem-backlinks" aria-labelledby="ecosystem-backlinks-heading" className="card-luxury p-6 sm:p-8 space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-[#e2e8f0] dark:border-[#1e293b] pb-5">
            <div className="space-y-1.5">
              <span className="text-xs font-bold uppercase tracking-wider text-[#8c6d1f] dark:text-[#e2c06d]">
                Bahrain Chambers, Directories, Media &amp; Web Ecosystem
              </span>
              <h2 id="ecosystem-backlinks-heading" className="font-heading font-bold text-2xl sm:text-3xl text-[#0f172a] dark:text-[#f8fafc]">
                200 Curated Ecosystem Citations &amp; External Authority Links
              </h2>
              <p className="text-xs sm:text-sm text-[#475569] dark:text-[#cbd5e1] max-w-3xl">
                Browse all 200 verified regional and global business directories, Bahrain chambers, publications, technical partners, and research portals paired with their corresponding internal landing pages.
              </p>
            </div>

            <div className="relative w-full lg:w-72 shrink-0">
              <Search className="w-4 h-4 text-[#475569] dark:text-[#cbd5e1] absolute left-3 top-3" />
              <input
                type="search"
                value={backlinkSearch}
                onChange={e => setBacklinkSearch(e.target.value)}
                placeholder="Search 200 portals or topics..."
                className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-[#f8fafc] dark:bg-[#0b1220] border border-[#e2e8f0] dark:border-[#1e293b] text-xs text-[#0f172a] dark:text-[#f8fafc] focus:border-[#b48a32] focus:outline-none"
              />
            </div>
          </div>

          {/* Category Filter Tabs */}
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => setBacklinkCat('ALL')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                backlinkCat === 'ALL'
                  ? 'bg-[#0f172a] dark:bg-[#e2c06d] text-white dark:text-[#07110b] border-[#0f172a] dark:border-[#e2c06d]'
                  : 'bg-[#f8fafc] dark:bg-[#0b1220] text-[#475569] dark:text-[#cbd5e1] border-[#e2e8f0] dark:border-[#1e293b] hover:border-[#b48a32]'
              }`}
            >
              All ({MASTER_200_BACKLINKS.length})
            </button>
            {BACKLINK_CATEGORIES.map(cat => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setBacklinkCat(cat.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                  backlinkCat === cat.id
                    ? 'bg-[#0f172a] dark:bg-[#e2c06d] text-white dark:text-[#07110b] border-[#0f172a] dark:border-[#e2c06d]'
                    : 'bg-[#f8fafc] dark:bg-[#0b1220] text-[#475569] dark:text-[#cbd5e1] border-[#e2e8f0] dark:border-[#1e293b] hover:border-[#b48a32]'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          <div className="overflow-x-auto border border-[#e2e8f0] dark:border-[#1e293b] rounded-xl max-h-[460px] overflow-y-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead className="sticky top-0 bg-[#f8fafc] dark:bg-[#0b1220] border-b border-[#e2e8f0] dark:border-[#1e293b] text-[#475569] dark:text-[#cbd5e1]">
                <tr>
                  <th className="py-2.5 px-3 font-bold">#</th>
                  <th className="py-2.5 px-3 font-bold">External Authority / Directory</th>
                  <th className="py-2.5 px-3 font-bold hidden md:table-cell">Scope &amp; Market</th>
                  <th className="py-2.5 px-3 font-bold">Internal Destination Page</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e2e8f0] dark:divide-[#1e293b]">
                {filteredBacklinks.map(item => {
                  const destUrl = item.proposedDestinationUrl;
                  const isKnownRoute =
                    destUrl === '/' ||
                    destUrl.startsWith('/services/') ||
                    destUrl === '/companies' ||
                    destUrl === '/about' ||
                    destUrl === '/contact' ||
                    destUrl === '/start' ||
                    destUrl === '/formation' ||
                    destUrl === '/top-20-problems' ||
                    destUrl === '/packages' ||
                    destUrl === '/social' ||
                    destUrl === '/ar' ||
                    destUrl === '/blog' ||
                    publishedSlugSet.has(destUrl) ||
                    AUTHORITY_GUIDES.some(g => `/blog/${g.slug}` === destUrl);

                  const resolvedInternalUrl = isKnownRoute
                    ? destUrl
                    : destUrl.startsWith('/blog/')
                    ? '/blog#master-100-articles'
                    : '/blog';

                  return (
                    <tr
                      key={item.id}
                      className="hover:bg-[#f8fafc]/70 dark:hover:bg-[#0b1220]/60 transition-colors"
                    >
                      <td className="py-3 px-3 font-mono font-bold text-[#8c6d1f] dark:text-[#e2c06d] tabular-nums align-top">
                        {String(item.index).padStart(3, '0')}
                      </td>
                      <td className="py-3 px-3 align-top space-y-0.5">
                        <a
                          href={item.verifiedUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-bold text-[#0f172a] dark:text-[#f8fafc] hover:text-[#8c6d1f] dark:hover:text-[#e2c06d] hover:underline inline-flex items-center gap-1"
                        >
                          <span>{item.websiteName}</span>
                          <ExternalLink className="w-3 h-3 shrink-0 text-[#8c6d1f] dark:text-[#e2c06d]" />
                        </a>
                        <span className="text-[11px] text-[#475569] dark:text-[#cbd5e1] block">
                          {item.categoryName}
                        </span>
                      </td>
                      <td className="py-3 px-3 text-[#475569] dark:text-[#cbd5e1] hidden md:table-cell align-top">
                        <span className="text-[#0f172a] dark:text-[#f8fafc] font-medium block">{item.relevance}</span>
                        <span className="text-[11px]">{item.geoRelevance}</span>
                      </td>
                      <td className="py-3 px-3 align-top">
                        <Link
                          to={resolvedInternalUrl}
                          className="font-semibold text-[#8c6d1f] dark:text-[#e2c06d] hover:underline inline-flex items-center gap-1"
                        >
                          <span>{item.suggestedAnchorText}</span>
                          <ArrowRight className="w-3 h-3 shrink-0" />
                        </Link>
                        <span className="text-[11px] font-mono text-[#475569] dark:text-[#cbd5e1] block">
                          {destUrl}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {filteredBacklinks.length === 0 && (
            <p className="text-center text-xs text-[#475569] dark:text-[#cbd5e1] py-4">
              No matching portal found for &ldquo;{backlinkSearch}&rdquo;. Clear search to view all 200 citations.
            </p>
          )}
        </section>
      </div>
    </>
  );
}
