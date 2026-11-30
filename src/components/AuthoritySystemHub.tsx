import { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../services/api';
import {
  AUTHORITY_CLUSTERS,
  MASTER_100_ARTICLES,
} from '../data/authorityArticles100';
import {
  BACKLINK_CATEGORIES,
  MASTER_200_BACKLINKS,
} from '../data/authorityBacklinks200';
import { FLAGSHIP_ARTICLE_1 } from '../data/flagshipArticle1';
import type {
  AuthorityArticlePlan,
  AuthorityCompany,
  BacklinkCategoryId,
  BacklinkStatus,
  BacklinkStatusOverride,
  FullGeneratedArticle,
} from '../types/authority';
import {
  Search,
  Sparkles,
  FileText,
  ExternalLink,
  CheckCircle2,
  Download,
  Copy,
  RefreshCw,
  ChevronRight,
  ChevronDown,
  Link2,
  Image as ImageIcon,
  Globe,
  ShieldCheck,
  AlertCircle,
  BookOpen,
} from 'lucide-react';

interface AuthoritySystemHubProps {
  onNotify?: (msg: string, type?: 'success' | 'error' | 'info') => void;
}

type HubTab = 'master_100' | 'article_studio' | 'backlinks_200';

export function AuthoritySystemHub({ onNotify }: AuthoritySystemHubProps) {
  const [activeTab, setActiveTab] = useState<HubTab>('master_100');
  const [loading, setLoading] = useState(true);
  const [geminiConfigured, setGeminiConfigured] = useState(false);
  const [articles, setArticles] = useState<FullGeneratedArticle[]>([FLAGSHIP_ARTICLE_1]);
  const [backlinkOverrides, setBacklinkOverrides] = useState<Record<string, BacklinkStatusOverride>>({});

  // Master 100 Filters
  const [companyFilter, setCompanyFilter] = useState<'ALL' | AuthorityCompany>('ALL');
  const [clusterFilter, setClusterFilter] = useState<string>('ALL');
  const [priorityFilter, setPriorityFilter] = useState<string>('ALL');
  const [planSearch, setPlanSearch] = useState('');
  const [selectedPlan, setSelectedPlan] = useState<AuthorityArticlePlan | null>(MASTER_100_ARTICLES[0]);

  // Article Studio State
  const [studioArticleNumber, setStudioArticleNumber] = useState<number>(1);
  const [generatingNum, setGeneratingNum] = useState<number | null>(null);
  const [generationError, setGenerationError] = useState<string>('');
  const [publishingNum, setPublishingNum] = useState<number | null>(null);
  const [studioSubView, setStudioSubView] = useState<'article' | 'keywords_schema' | 'visual_brief' | 'scorecard'>('article');

  // Backlinks 200 State
  const [backlinkCategoryFilter, setBacklinkCategoryFilter] = useState<'ALL' | BacklinkCategoryId>('ALL');
  const [backlinkStatusFilter, setBacklinkStatusFilter] = useState<'ALL' | BacklinkStatus>('ALL');
  const [backlinkSearch, setBacklinkSearch] = useState('');
  const [updatingBacklinkId, setUpdatingBacklinkId] = useState<string | null>(null);

  const notify = (msg: string, type: 'success' | 'error' | 'info' = 'info') => {
    if (onNotify) onNotify(msg, type);
  };

  const loadState = async () => {
    setLoading(true);
    try {
      const data = await api.getAuthorityState();
      if (Array.isArray(data.articles) && data.articles.length > 0) {
        setArticles(data.articles);
      }
      if (data.backlinkOverrides) {
        setBacklinkOverrides(data.backlinkOverrides);
      }
      setGeminiConfigured(Boolean(data.geminiConfigured));
    } catch (err: any) {
      notify(err?.message || 'Unable to sync authority state from server.', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadState();
  }, []);

  const articleMapByNumber = useMemo(() => {
    const map = new Map<number, FullGeneratedArticle>();
    for (const art of articles) {
      map.set(art.articleNumber, art);
    }
    return map;
  }, [articles]);

  const stats = useMemo(() => {
    const publishedCount = articles.filter(a => a.status === 'published').length;
    const completedVisuals = articles.reduce((sum, a) => sum + (Number(a.visualAssetsCompleted) || 0), 0);
    const liveLinks = Object.values(backlinkOverrides).filter(o => o.status === 'live').length;
    const activeOutreach = Object.values(backlinkOverrides).filter(
      o => o.status === 'contacted' || o.status === 'accepted'
    ).length;
    return {
      totalPlanned: MASTER_100_ARTICLES.length,
      authoredCount: articles.length,
      publishedCount,
      completedVisuals,
      totalVisualTarget: MASTER_100_ARTICLES.length * 6,
      totalBacklinks: MASTER_200_BACKLINKS.length,
      liveLinks,
      activeOutreach,
    };
  }, [articles, backlinkOverrides]);

  const filteredPlans = useMemo(() => {
    const q = planSearch.trim().toLowerCase();
    return MASTER_100_ARTICLES.filter(plan => {
      if (companyFilter !== 'ALL' && plan.company !== companyFilter) return false;
      if (clusterFilter !== 'ALL' && plan.clusterId !== clusterFilter) return false;
      if (priorityFilter !== 'ALL' && plan.priority !== priorityFilter) return false;
      if (!q) return true;
      return (
        plan.seoTitle.toLowerCase().includes(q) ||
        plan.primaryKeyword.toLowerCase().includes(q) ||
        plan.urlSlug.toLowerCase().includes(q) ||
        plan.clusterName.toLowerCase().includes(q) ||
        plan.secondaryKeywords.some(k => k.toLowerCase().includes(q)) ||
        String(plan.articleNumber) === q
      );
    });
  }, [companyFilter, clusterFilter, priorityFilter, planSearch]);

  const filteredBacklinks = useMemo(() => {
    const q = backlinkSearch.trim().toLowerCase();
    return MASTER_200_BACKLINKS.filter(b => {
      if (backlinkCategoryFilter !== 'ALL' && b.category !== backlinkCategoryFilter) return false;
      const effectiveStatus = backlinkOverrides[b.id]?.status || b.defaultStatus;
      if (backlinkStatusFilter !== 'ALL' && effectiveStatus !== backlinkStatusFilter) return false;
      if (!q) return true;
      return (
        b.websiteName.toLowerCase().includes(q) ||
        b.id.toLowerCase().includes(q) ||
        b.relevance.toLowerCase().includes(q) ||
        b.geoRelevance.toLowerCase().includes(q) ||
        b.suggestedAnchorText.toLowerCase().includes(q)
      );
    });
  }, [backlinkCategoryFilter, backlinkStatusFilter, backlinkSearch, backlinkOverrides]);

  const activeStudioPlan = useMemo(
    () => MASTER_100_ARTICLES.find(p => p.articleNumber === studioArticleNumber) || MASTER_100_ARTICLES[0],
    [studioArticleNumber]
  );

  const activeStudioArticle = articleMapByNumber.get(studioArticleNumber) || null;

  const handleGenerateArticle = async (num: number) => {
    setGeneratingNum(num);
    setGenerationError('');
    try {
      const res = await api.generateAuthorityArticle(num);
      setArticles(prev => {
        const filtered = prev.filter(a => a.articleNumber !== num);
        return [res.article, ...filtered].sort((a, b) => a.articleNumber - b.articleNumber);
      });
      setStudioArticleNumber(num);
      setActiveTab('article_studio');
      setStudioSubView('article');
      notify(`Article #${num} authored cleanly in draft mode.`, 'success');
    } catch (err: any) {
      const msg = err?.message || `Failed to generate Article #${num}`;
      setGenerationError(msg);
      notify(msg, 'error');
    } finally {
      setGeneratingNum(null);
    }
  };

  const handlePublishToggle = async (art: FullGeneratedArticle) => {
    setPublishingNum(art.articleNumber);
    const nextStatus = art.status === 'published' ? 'draft' : 'published';
    try {
      const res = await api.publishAuthorityArticle({
        articleNumber: art.articleNumber,
        status: nextStatus,
      });
      setArticles(prev => prev.map(a => (a.articleNumber === art.articleNumber ? res.article : a)));
      notify(
        nextStatus === 'published'
          ? `Article #${art.articleNumber} is now LIVE on ${art.urlSlug}`
          : `Article #${art.articleNumber} moved back to Draft.`,
        'success'
      );
    } catch (err: any) {
      notify(err?.message || 'Failed to update publish status', 'error');
    } finally {
      setPublishingNum(null);
    }
  };

  const handleVisualCountUpdate = async (art: FullGeneratedArticle, count: number) => {
    try {
      const res = await api.publishAuthorityArticle({
        articleNumber: art.articleNumber,
        visualAssetsCompleted: count,
      });
      setArticles(prev => prev.map(a => (a.articleNumber === art.articleNumber ? res.article : a)));
      notify(`Visual assets updated (${res.article.visualAssetsCompleted}/6 completed).`, 'success');
    } catch (err: any) {
      notify(err?.message || 'Failed to update visual counter', 'error');
    }
  };

  const handleBacklinkStatusChange = async (id: string, status: BacklinkStatus) => {
    setUpdatingBacklinkId(id);
    try {
      const verificationDate = status === 'live' ? new Date().toISOString().slice(0, 10) : undefined;
      const res = await api.updateAuthorityBacklinkStatus({ id, status, verificationDate });
      setBacklinkOverrides(prev => ({ ...prev, [id]: res.override }));
      notify(`${id} updated to "${status}".`, 'success');
    } catch (err: any) {
      notify(err?.message || 'Unable to update backlink status', 'error');
    } finally {
      setUpdatingBacklinkId(null);
    }
  };

  const handleCopyText = async (text: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text);
      notify(`${label} copied to clipboard.`, 'success');
    } catch {
      notify(`Copy blocked by browser for ${label}.`, 'error');
    }
  };

  const handleExport100CSV = () => {
    const headers = [
      'Article #',
      'Company',
      'Cluster',
      'Role',
      'SEO Title',
      'Proposed H1',
      'URL Slug',
      'Primary Keyword',
      'Secondary Keywords',
      'Intent',
      'Funnel',
      'Priority',
      'Target Market',
      'Est. Words',
      'CTA',
    ];
    const escapeCell = (v: string | number) => `"${String(v).replace(/"/g, '""')}"`;
    const rows = MASTER_100_ARTICLES.map(a =>
      [
        a.articleNumber,
        a.company,
        a.clusterName,
        a.articleRole,
        a.seoTitle,
        a.proposedH1,
        a.urlSlug,
        a.primaryKeyword,
        a.secondaryKeywords.join(' | '),
        a.searchIntent,
        a.funnelStage,
        a.priority,
        a.targetMarket,
        a.estimatedWordCount,
        a.recommendedCta,
      ]
        .map(escapeCell)
        .join(',')
    );
    const blob = new Blob([[headers.join(','), ...rows].join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'ghazi-ur-rehman-100-article-master-plan.csv';
    link.click();
    URL.revokeObjectURL(url);
    notify('Exported complete 100-Article Master Plan CSV.', 'success');
  };

  const handleExport200BacklinksCSV = () => {
    const headers = [
      'ID',
      'Category',
      'Website / Publication',
      'Verified URL',
      'Relevance',
      'Geo',
      'Destination URL',
      'Suggested Anchor',
      'Method',
      'Submission Page',
      'Status',
      'Verification Date',
    ];
    const escapeCell = (v: string | number) => `"${String(v || '').replace(/"/g, '""')}"`;
    const rows = MASTER_200_BACKLINKS.map(b => {
      const ov = backlinkOverrides[b.id];
      return [
        b.id,
        b.categoryName,
        b.websiteName,
        b.verifiedUrl,
        b.relevance,
        b.geoRelevance,
        b.proposedDestinationUrl,
        b.suggestedAnchorText,
        b.acquisitionMethod,
        b.submissionPageUrl,
        ov?.status || b.defaultStatus,
        ov?.verificationDate || '',
      ]
        .map(escapeCell)
        .join(',');
    });
    const blob = new Blob([[headers.join(','), ...rows].join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'ghazi-ur-rehman-200-backlink-plan.csv';
    link.click();
    URL.revokeObjectURL(url);
    notify('Exported complete 200-Backlink Acquisition Plan CSV.', 'success');
  };

  const handleDownloadArticleMarkdown = (art: FullGeneratedArticle) => {
    const mdLines: string[] = [
      `# ${art.h1Title}`,
      '',
      `**SEO Title:** ${art.seoTitle}`,
      `**Meta Description:** ${art.metaDescription}`,
      `**URL Slug:** ${art.urlSlug}`,
      `**Primary Keyword:** ${art.primaryKeyword}`,
      `**Company:** ${art.company}`,
      `**Author:** ${art.authorBio.name} (${art.authorBio.coreMessage})`,
      '',
      '## Quick Answer',
      art.quickAnswerBlock,
      '',
      '## Introduction',
      ...art.introductionParagraphs.flatMap(p => [p, '']),
      ...art.sections.flatMap(sec => [
        `## ${sec.headingH2}`,
        ...sec.paragraphs.flatMap(p => [p, '']),
        ...(sec.subsectionsH3 || []).flatMap(sub => [
          `### ${sub.headingH3}`,
          ...sub.paragraphs.flatMap(p => [p, '']),
          ...(sub.subpointsH4 || []).flatMap(pt => [`#### ${pt.headingH4}`, pt.text, '']),
        ]),
        ...(sec.bulletPoints || []).map(b => `- ${b}`),
        '',
      ]),
      '## Step-by-Step Instructions',
      ...art.stepByStepInstructions.map(s => `${s.stepNumber}. **${s.title}**: ${s.detail}`),
      '',
      '## Frequently Asked Questions',
      ...art.faqs.flatMap(f => [`### ${f.question}`, f.answer, '']),
      '## Official External References',
      ...art.externalSources.map(s => `- [${s.authorityName}](${s.url}) — ${s.purpose}`),
    ];
    const blob = new Blob([mdLines.join('\n')], { type: 'text/markdown;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `article-${String(art.articleNumber).padStart(3, '0')}-${art.urlSlug.replace('/blog/', '')}.md`;
    link.click();
    URL.revokeObjectURL(url);
    notify(`Downloaded Article #${art.articleNumber} Markdown.`, 'success');
  };

  return (
    <div className="space-y-6 max-w-7xl">
      {/* Top Executive Authority Summary Strip */}
      <div className="bg-white dark:bg-[#0f172a] border border-[#e2e8f0] dark:border-[#1e293b] rounded-2xl p-6 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-[#e2e8f0] dark:border-[#1e293b] pb-5">
          <div className="space-y-1">
            <div className="text-[11px] font-bold uppercase tracking-wider text-[#8c6d1f] dark:text-[#e2c06d]">
              Ghazi Ur Rehman &middot; BUILD. ESTABLISH. GROW. AUTOMATE.
            </div>
            <h2 className="font-heading font-bold text-xl sm:text-2xl text-[#0f172a] dark:text-[#f8fafc] tracking-tight">
              100-Article SEO, AEO, GEO &amp; 200-Backlink Authority System
            </h2>
            <p className="text-xs text-[#475569] dark:text-[#cbd5e1] max-w-3xl">
              Zero-cannibalization architecture spanning 50 Bahrain business setup articles (Bab Al Khaleej Business Consultancy) and 50 digital growth, AI &amp; software articles (Back for Brand LLC).
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={loadState}
              disabled={loading}
              className="px-3.5 py-2 rounded-xl border border-[#e2e8f0] dark:border-[#334155] text-xs font-semibold text-[#0f172a] dark:text-[#f8fafc] hover:border-[#8c6d1f] flex items-center gap-1.5"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
              <span>Sync State</span>
            </button>
            <Link
              to="/blog"
              target="_blank"
              className="px-3.5 py-2 rounded-xl border border-[#e2e8f0] dark:border-[#334155] text-xs font-semibold text-[#0f172a] dark:text-[#f8fafc] hover:border-[#8c6d1f] flex items-center gap-1.5"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Public Blog Hub</span>
            </Link>
          </div>
        </div>

        {/* Metrics Grid — Clean tabular numerals */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="p-4 rounded-xl bg-[#f8fafc] dark:bg-[#0b1220] border border-[#e2e8f0] dark:border-[#1e293b]">
            <div className="text-[11px] font-medium text-[#475569] dark:text-[#cbd5e1]">Master Content Map</div>
            <div className="font-heading font-bold text-2xl text-[#0f172a] dark:text-[#f8fafc] tabular-nums mt-1">
              {stats.totalPlanned} Articles
            </div>
            <div className="text-[11px] text-[#475569] dark:text-[#94a3b8] tabular-nums mt-0.5">
              50 Bab Al Khaleej &middot; 50 Back for Brand
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[#f8fafc] dark:bg-[#0b1220] border border-[#e2e8f0] dark:border-[#1e293b]">
            <div className="text-[11px] font-medium text-[#475569] dark:text-[#cbd5e1]">Authored &amp; Live</div>
            <div className="font-heading font-bold text-2xl text-[#0f172a] dark:text-[#f8fafc] tabular-nums mt-1">
              {stats.publishedCount} / {stats.authoredCount} Authored
            </div>
            <div className="text-[11px] text-[#475569] dark:text-[#94a3b8] mt-0.5">
              Article #1 Flagship Live + Gemini Writer
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[#f8fafc] dark:bg-[#0b1220] border border-[#e2e8f0] dark:border-[#1e293b]">
            <div className="text-[11px] font-medium text-[#475569] dark:text-[#cbd5e1]">Visual Production (600 Target)</div>
            <div className="font-heading font-bold text-2xl text-[#0f172a] dark:text-[#f8fafc] tabular-nums mt-1">
              {stats.completedVisuals} / {stats.totalVisualTarget}
            </div>
            <div className="text-[11px] text-[#475569] dark:text-[#94a3b8] mt-0.5">
              1 Hero + 3 Support + 2 Infographics / Post
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[#f8fafc] dark:bg-[#0b1220] border border-[#e2e8f0] dark:border-[#1e293b]">
            <div className="text-[11px] font-medium text-[#475569] dark:text-[#cbd5e1]">200-Backlink Prospects</div>
            <div className="font-heading font-bold text-2xl text-[#0f172a] dark:text-[#f8fafc] tabular-nums mt-1">
              {stats.liveLinks} Live &middot; {stats.activeOutreach} Active
            </div>
            <div className="text-[11px] text-[#475569] dark:text-[#94a3b8] tabular-nums mt-0.5">
              {stats.totalBacklinks} Vetted Opportunities (Cat. A&ndash;J)
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap gap-2 pt-1">
          {[
            { id: 'master_100' as HubTab, label: '01. 100-Article Master Strategy & Keyword Map' },
            { id: 'article_studio' as HubTab, label: '02. Article Studio (Article #1 + Gemini 4 Writer)' },
            { id: 'backlinks_200' as HubTab, label: '03. 200-Backlink Ethical Acquisition CRM' },
          ].map(tab => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold border transition-colors ${
                activeTab === tab.id
                  ? 'bg-[#0f172a] dark:bg-[#e2c06d] text-white dark:text-[#070b14] border-[#0f172a] dark:border-[#e2c06d]'
                  : 'bg-[#f8fafc] dark:bg-[#0b1220] text-[#475569] dark:text-[#cbd5e1] border-[#e2e8f0] dark:border-[#1e293b] hover:border-[#8c6d1f]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* ================================================================= */}
      {/* VIEW 1: 100-ARTICLE MASTER PLAN & KEYWORD-TO-URL MAP              */}
      {/* ================================================================= */}
      {activeTab === 'master_100' && (
        <div className="space-y-5">
          {/* Controls & Honest Telemetry Disclaimer */}
          <div className="bg-white dark:bg-[#0f172a] border border-[#e2e8f0] dark:border-[#1e293b] rounded-2xl p-5 space-y-4">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
              <div className="flex flex-wrap gap-2">
                {(
                  [
                    ['ALL', 'All 100 Articles'],
                    ['Bab Al Khaleej Business Consultancy', 'Bab Al Khaleej (1–50)'],
                    ['Back for Brand LLC', 'Back for Brand LLC (51–100)'],
                  ] as const
                ).map(([val, label]) => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => {
                      setCompanyFilter(val);
                      setClusterFilter('ALL');
                    }}
                    className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition-colors ${
                      companyFilter === val
                        ? 'bg-[#0f172a] dark:bg-[#e2c06d] text-white dark:text-[#070b14] border-[#0f172a] dark:border-[#e2c06d]'
                        : 'bg-[#f8fafc] dark:bg-[#0b1220] text-[#475569] dark:text-[#cbd5e1] border-[#e2e8f0] dark:border-[#1e293b]'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={handleExport100CSV}
                className="px-3.5 py-2 rounded-xl border border-[#e2e8f0] dark:border-[#334155] text-xs font-bold text-[#0f172a] dark:text-[#f8fafc] hover:border-[#8c6d1f] flex items-center gap-1.5 self-start md:self-auto"
              >
                <Download className="w-3.5 h-3.5 text-[#8c6d1f] dark:text-[#e2c06d]" />
                <span>Export 100-Article CSV</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div className="relative">
                <Search className="w-4 h-4 text-[#475569] dark:text-[#94a3b8] absolute left-3 top-2.5" />
                <input
                  type="text"
                  value={planSearch}
                  onChange={e => setPlanSearch(e.target.value)}
                  placeholder="Search keyword, H1, slug, or #..."
                  className="w-full pl-9 pr-3 py-2 rounded-xl border border-[#e2e8f0] dark:border-[#1e293b] bg-[#f8fafc] dark:bg-[#0b1220] text-xs text-[#0f172a] dark:text-[#f8fafc] focus:outline-none focus:border-[#8c6d1f]"
                />
              </div>

              <select
                value={clusterFilter}
                onChange={e => setClusterFilter(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-[#e2e8f0] dark:border-[#1e293b] bg-[#f8fafc] dark:bg-[#0b1220] text-xs text-[#0f172a] dark:text-[#f8fafc] focus:outline-none"
              >
                <option value="ALL">All 10 Topical Clusters</option>
                {AUTHORITY_CLUSTERS.filter(
                  c => companyFilter === 'ALL' || c.company === companyFilter
                ).map(c => (
                  <option key={c.id} value={c.id}>
                    Cluster {c.number}: {c.name} (#{c.articleRange[0]}–{c.articleRange[1]})
                  </option>
                ))}
              </select>

              <select
                value={priorityFilter}
                onChange={e => setPriorityFilter(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-[#e2e8f0] dark:border-[#1e293b] bg-[#f8fafc] dark:bg-[#0b1220] text-xs text-[#0f172a] dark:text-[#f8fafc] focus:outline-none"
              >
                <option value="ALL">All Priorities</option>
                <option value="P1 — Core Commercial">P1 — Core Commercial</option>
                <option value="P2 — High-Intent Pillar">P2 — High-Intent Pillar</option>
                <option value="P3 — Authority Builder">P3 — Authority Builder</option>
              </select>
            </div>

            <div className="text-[11px] text-[#475569] dark:text-[#94a3b8] bg-[#f8fafc] dark:bg-[#0b1220] px-3.5 py-2 rounded-lg border border-[#e2e8f0] dark:border-[#1e293b]">
              Methodology Note: Live search volume, KD, and CPC metrics are intentionally excluded where live keyword telemetry is not connected; topics are prioritized strictly by Bahrain/GCC commercial relevance, service fit, and distinct zero-cannibalization intent.
            </div>
          </div>

          {/* Table + Selected Inspector Split */}
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
            <div className="xl:col-span-7 bg-white dark:bg-[#0f172a] border border-[#e2e8f0] dark:border-[#1e293b] rounded-2xl overflow-hidden">
              <div className="px-4 py-3 border-b border-[#e2e8f0] dark:border-[#1e293b] flex items-center justify-between text-xs">
                <strong className="text-[#0f172a] dark:text-[#f8fafc]">
                  Showing {filteredPlans.length} of 100 Planned Articles
                </strong>
                <span className="text-[11px] text-[#475569] dark:text-[#94a3b8]">
                  Click any row to inspect 20+ keywords &amp; links
                </span>
              </div>

              <div className="overflow-x-auto max-h-[680px] overflow-y-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead className="sticky top-0 bg-[#f8fafc] dark:bg-[#0b1220] border-b border-[#e2e8f0] dark:border-[#1e293b] text-[11px] text-[#475569] dark:text-[#94a3b8] uppercase tracking-wider">
                    <tr>
                      <th className="p-3 w-12">#</th>
                      <th className="p-3">Topic / Primary Keyword / URL</th>
                      <th className="p-3">Intent &amp; Funnel</th>
                      <th className="p-3 text-right">Status / Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#e2e8f0] dark:divide-[#1e293b]">
                    {filteredPlans.map(plan => {
                      const generated = articleMapByNumber.get(plan.articleNumber);
                      const isSelected = selectedPlan?.articleNumber === plan.articleNumber;
                      return (
                        <tr
                          key={plan.articleNumber}
                          onClick={() => setSelectedPlan(plan)}
                          className={`cursor-pointer transition-colors ${
                            isSelected
                              ? 'bg-[#fefce8]/70 dark:bg-[#1e293b]/70'
                              : 'hover:bg-[#f8fafc] dark:hover:bg-[#0b1220]/70'
                          }`}
                        >
                          <td className="p-3 font-mono font-bold text-[#8c6d1f] dark:text-[#e2c06d] tabular-nums align-top">
                            {String(plan.articleNumber).padStart(2, '0')}
                          </td>
                          <td className="p-3 space-y-1 align-top">
                            <div className="font-semibold text-[#0f172a] dark:text-[#f8fafc] leading-snug">
                              {plan.seoTitle}
                            </div>
                            <div className="text-[11px] text-[#475569] dark:text-[#cbd5e1]">
                              PK: <span className="font-medium text-[#0f172a] dark:text-[#f8fafc]">{plan.primaryKeyword}</span>
                            </div>
                            <div className="text-[10px] font-mono text-[#64748b] dark:text-[#94a3b8]">
                              {plan.company === 'Bab Al Khaleej Business Consultancy' ? 'Bab Al Khaleej' : 'Back for Brand LLC'} &middot; {plan.urlSlug}
                            </div>
                          </td>
                          <td className="p-3 text-[11px] text-[#475569] dark:text-[#cbd5e1] align-top whitespace-nowrap">
                            <div className="font-semibold text-[#0f172a] dark:text-[#f8fafc]">{plan.searchIntent}</div>
                            <div className="tabular-nums">
                              {plan.funnelStage} &middot; {plan.estimatedWordCount}w
                            </div>
                          </td>
                          <td className="p-3 text-right align-top whitespace-nowrap">
                            {generated ? (
                              <button
                                type="button"
                                onClick={e => {
                                  e.stopPropagation();
                                  setStudioArticleNumber(plan.articleNumber);
                                  setActiveTab('article_studio');
                                  setStudioSubView('article');
                                }}
                                className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border ${
                                  generated.status === 'published'
                                    ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800'
                                    : 'bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-800'
                                }`}
                              >
                                {generated.status === 'published' ? 'Live Article' : 'Open Draft'}
                              </button>
                            ) : (
                              <button
                                type="button"
                                disabled={generatingNum === plan.articleNumber}
                                onClick={e => {
                                  e.stopPropagation();
                                  handleGenerateArticle(plan.articleNumber);
                                }}
                                className="px-2.5 py-1 rounded-lg text-[11px] font-bold bg-[#0f172a] dark:bg-[#e2c06d] text-white dark:text-[#070b14] hover:opacity-90 disabled:opacity-50"
                              >
                                {generatingNum === plan.articleNumber ? 'Writing...' : 'Write Article'}
                              </button>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Right Blueprint Inspector */}
            {selectedPlan && (
              <div className="xl:col-span-5 bg-white dark:bg-[#0f172a] border border-[#e2e8f0] dark:border-[#1e293b] rounded-2xl p-5 space-y-4">
                <div className="flex items-start justify-between gap-3 border-b border-[#e2e8f0] dark:border-[#1e293b] pb-3.5">
                  <div className="space-y-1">
                    <div className="text-[11px] font-bold text-[#8c6d1f] dark:text-[#e2c06d] tabular-nums">
                      Article #{selectedPlan.articleNumber} &middot; {selectedPlan.company} &middot; {selectedPlan.articleRole}
                    </div>
                    <h3 className="font-heading font-bold text-base text-[#0f172a] dark:text-[#f8fafc] leading-snug">
                      {selectedPlan.proposedH1}
                    </h3>
                    <div className="text-[11px] font-mono text-[#475569] dark:text-[#94a3b8]">
                      {selectedPlan.urlSlug} &middot; {selectedPlan.priority}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 text-xs bg-[#f8fafc] dark:bg-[#0b1220] p-3.5 rounded-xl border border-[#e2e8f0] dark:border-[#1e293b]">
                  <div>
                    <span className="text-[10px] uppercase tracking-wider text-[#64748b] block">Target Audience</span>
                    <span className="font-medium text-[#0f172a] dark:text-[#f8fafc]">{selectedPlan.targetAudience}</span>
                  </div>
                  <div>
                    <span className="text-[10px] uppercase tracking-wider text-[#64748b] block">Target Market</span>
                    <span className="font-medium text-[#0f172a] dark:text-[#f8fafc]">{selectedPlan.targetMarket}</span>
                  </div>
                </div>

                {/* Keyword Breakdown */}
                <div className="space-y-2.5 text-xs">
                  <div>
                    <strong className="text-[11px] uppercase tracking-wider text-[#8c6d1f] dark:text-[#e2c06d] block mb-1">
                      Secondary Keywords ({selectedPlan.secondaryKeywords.length})
                    </strong>
                    <p className="text-[#475569] dark:text-[#cbd5e1] leading-relaxed">
                      {selectedPlan.secondaryKeywords.join(' · ')}
                    </p>
                  </div>

                  <div>
                    <strong className="text-[11px] uppercase tracking-wider text-[#8c6d1f] dark:text-[#e2c06d] block mb-1">
                      Semantic &amp; NLP Terms ({selectedPlan.semanticNlpTerms.length})
                    </strong>
                    <p className="text-[#475569] dark:text-[#cbd5e1] leading-relaxed">
                      {selectedPlan.semanticNlpTerms.join(' · ')}
                    </p>
                  </div>

                  <div>
                    <strong className="text-[11px] uppercase tracking-wider text-[#8c6d1f] dark:text-[#e2c06d] block mb-1">
                      Long-Tail &amp; People Also Ask Questions
                    </strong>
                    <ul className="space-y-1 text-[11px] text-[#475569] dark:text-[#cbd5e1]">
                      {selectedPlan.questionKeywords.slice(0, 4).map((q, i) => (
                        <li key={i}>&bull; {q}</li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <strong className="text-[11px] uppercase tracking-wider text-[#8c6d1f] dark:text-[#e2c06d] block mb-1">
                      Internal Link Map (Existing vs Recommended)
                    </strong>
                    <ul className="space-y-1 text-[11px]">
                      {selectedPlan.internalLinks.map((lnk, idx) => (
                        <li key={idx} className="flex items-center justify-between gap-2 text-[#475569] dark:text-[#cbd5e1]">
                          <span className="truncate">{lnk.anchorText} &rarr; <code className="font-mono">{lnk.url}</code></span>
                          <span className="shrink-0 text-[10px] font-mono uppercase">
                            {lnk.status === 'existing' ? 'Existing' : 'Rec. Page'}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <strong className="text-[11px] uppercase tracking-wider text-[#8c6d1f] dark:text-[#e2c06d] block mb-1">
                      Verified External Sources
                    </strong>
                    <ul className="space-y-1 text-[11px]">
                      {selectedPlan.externalSources.map((src, idx) => (
                        <li key={idx}>
                          <a
                            href={src.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[#8c6d1f] dark:text-[#e2c06d] hover:underline font-medium"
                          >
                            {src.authorityName} &nearr;
                          </a>{' '}
                          <span className="text-[#64748b]">— {src.purpose}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <strong className="text-[11px] uppercase tracking-wider text-[#8c6d1f] dark:text-[#e2c06d] block mb-1">
                      Visual Asset Production Target (6 Assets)
                    </strong>
                    <ul className="space-y-0.5 text-[11px] text-[#475569] dark:text-[#cbd5e1]">
                      {selectedPlan.visualBriefSummary.map((v, idx) => (
                        <li key={idx}>&bull; {v}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-2 border-t border-[#e2e8f0] dark:border-[#1e293b] flex flex-wrap gap-2">
                  {articleMapByNumber.get(selectedPlan.articleNumber) ? (
                    <button
                      type="button"
                      onClick={() => {
                        setStudioArticleNumber(selectedPlan.articleNumber);
                        setActiveTab('article_studio');
                        setStudioSubView('article');
                      }}
                      className="btn-gold flex-1 py-2.5 px-4 rounded-xl text-xs font-bold uppercase tracking-wider text-white dark:text-[#070b14] text-center"
                    >
                      Open in Article Studio &rarr;
                    </button>
                  ) : (
                    <button
                      type="button"
                      disabled={generatingNum === selectedPlan.articleNumber}
                      onClick={() => handleGenerateArticle(selectedPlan.articleNumber)}
                      className="btn-gold flex-1 py-2.5 px-4 rounded-xl text-xs font-bold uppercase tracking-wider text-white dark:text-[#070b14] flex items-center justify-center gap-2 disabled:opacity-50"
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>
                        {generatingNum === selectedPlan.articleNumber
                          ? 'Authoring via Gemini 4...'
                          : `Generate Full 2,500w Article #${selectedPlan.articleNumber}`}
                      </span>
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ================================================================= */}
      {/* VIEW 2: ARTICLE STUDIO & 20-PART WRITER (ARTICLE #1 + GEMINI 4)   */}
      {/* ================================================================= */}
      {activeTab === 'article_studio' && (
        <div className="space-y-5">
          {/* Article Selector & Controls Bar */}
          <div className="bg-white dark:bg-[#0f172a] border border-[#e2e8f0] dark:border-[#1e293b] rounded-2xl p-5 space-y-4">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
              <div className="flex-1 space-y-1">
                <label className="text-[11px] font-bold uppercase tracking-wider text-[#8c6d1f] dark:text-[#e2c06d] block">
                  Select Any Topic (#1–#100) to Read or Author Full Article
                </label>
                <div className="flex flex-col sm:flex-row gap-2">
                  <select
                    value={studioArticleNumber}
                    onChange={e => {
                      setStudioArticleNumber(Number(e.target.value));
                      setGenerationError('');
                    }}
                    className="flex-1 px-3 py-2.5 rounded-xl border border-[#e2e8f0] dark:border-[#1e293b] bg-[#f8fafc] dark:bg-[#0b1220] text-xs font-medium text-[#0f172a] dark:text-[#f8fafc] focus:outline-none"
                  >
                    {MASTER_100_ARTICLES.map(p => {
                      const state = articleMapByNumber.get(p.articleNumber);
                      const tag = state
                        ? state.status === 'published'
                          ? '[LIVE]'
                          : '[DRAFT]'
                        : '[PLANNED]';
                      return (
                        <option key={p.articleNumber} value={p.articleNumber}>
                          #{String(p.articleNumber).padStart(2, '0')} {tag} {p.seoTitle} ({p.company})
                        </option>
                      );
                    })}
                  </select>

                  <button
                    type="button"
                    disabled={generatingNum === studioArticleNumber}
                    onClick={() => handleGenerateArticle(studioArticleNumber)}
                    className="px-4 py-2.5 rounded-xl bg-[#0f172a] dark:bg-[#e2c06d] text-white dark:text-[#070b14] text-xs font-bold flex items-center justify-center gap-1.5 whitespace-nowrap disabled:opacity-50"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>
                      {generatingNum === studioArticleNumber
                        ? 'Writing via Gemini 4...'
                        : activeStudioArticle
                        ? 'Regenerate with Gemini 4'
                        : 'Generate Full Article (Gemini 4)'}
                    </span>
                  </button>
                </div>
              </div>

              {activeStudioArticle && (
                <div className="flex flex-wrap items-center gap-2 pt-4 lg:pt-5">
                  <button
                    type="button"
                    disabled={publishingNum === activeStudioArticle.articleNumber}
                    onClick={() => handlePublishToggle(activeStudioArticle)}
                    className={`px-4 py-2.5 rounded-xl text-xs font-bold border transition-colors ${
                      activeStudioArticle.status === 'published'
                        ? 'bg-emerald-600 text-white border-emerald-600 hover:bg-emerald-700'
                        : 'bg-[#f8fafc] dark:bg-[#0b1220] text-[#0f172a] dark:text-[#f8fafc] border-[#8c6d1f]'
                    }`}
                  >
                    {activeStudioArticle.status === 'published'
                      ? 'Published Live on /blog (Click to Unpublish)'
                      : 'Publish Live to Public Blog'}
                  </button>

                  <button
                    type="button"
                    onClick={() => handleDownloadArticleMarkdown(activeStudioArticle)}
                    className="px-3.5 py-2.5 rounded-xl border border-[#e2e8f0] dark:border-[#334155] text-xs font-semibold text-[#0f172a] dark:text-[#f8fafc] hover:border-[#8c6d1f] flex items-center gap-1.5"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Export .MD</span>
                  </button>

                  {activeStudioArticle.status === 'published' && (
                    <Link
                      to={activeStudioArticle.urlSlug}
                      target="_blank"
                      className="px-3.5 py-2.5 rounded-xl border border-[#e2e8f0] dark:border-[#334155] text-xs font-semibold text-[#8c6d1f] dark:text-[#e2c06d] hover:underline flex items-center gap-1"
                    >
                      <span>View Live URL</span>
                      <ExternalLink className="w-3 h-3" />
                    </Link>
                  )}
                </div>
              )}
            </div>

            {generationError && (
              <div className="p-3.5 rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900 text-xs text-red-700 dark:text-red-300 flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{generationError}</span>
              </div>
            )}

            {!geminiConfigured && (
              <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900 text-xs text-amber-800 dark:text-amber-300">
                Note: <code>GEMINI_API_KEY</code> is currently unset on the backend. Flagship Article #1 is complete and ready to read, export, or inspect; set <code>GEMINI_API_KEY</code> in environment variables to run live Gemini 4 Hydrogen generation for Articles #2&ndash;#100.
              </div>
            )}
          </div>

          {!activeStudioArticle ? (
            <div className="bg-white dark:bg-[#0f172a] border border-[#e2e8f0] dark:border-[#1e293b] rounded-2xl p-8 text-center space-y-4">
              <FileText className="w-8 h-8 mx-auto text-[#8c6d1f] dark:text-[#e2c06d]" />
              <div className="space-y-1 max-w-xl mx-auto">
                <h3 className="font-heading font-bold text-lg text-[#0f172a] dark:text-[#f8fafc]">
                  Article #{activeStudioPlan.articleNumber} Planned &amp; Ready for Drafting
                </h3>
                <p className="text-xs text-[#475569] dark:text-[#cbd5e1]">
                  {activeStudioPlan.proposedH1}
                </p>
              </div>
              <div className="flex justify-center gap-3">
                <button
                  type="button"
                  disabled={generatingNum === studioArticleNumber}
                  onClick={() => handleGenerateArticle(studioArticleNumber)}
                  className="btn-gold px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider text-white dark:text-[#070b14]"
                >
                  {generatingNum === studioArticleNumber
                    ? 'Writing Complete Article...'
                    : `Write Article #${activeStudioPlan.articleNumber} Now`}
                </button>
                <button
                  type="button"
                  onClick={() => setStudioArticleNumber(1)}
                  className="px-4 py-2.5 rounded-xl border border-[#e2e8f0] dark:border-[#334155] text-xs font-semibold text-[#0f172a] dark:text-[#f8fafc]"
                >
                  View Flagship Article #1
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-5">
              {/* Sub-navigation for the 20-Part Article Deliverable */}
              <div className="flex flex-wrap gap-2">
                {[
                  { id: 'article', label: 'Publish-Ready Article Body & FAQs' },
                  { id: 'keywords_schema', label: 'Keyword Table, Links & JSON-LD Schema' },
                  { id: 'visual_brief', label: `Visual Assets (${activeStudioArticle.visualAssetsCompleted}/6 Completed)` },
                  { id: 'scorecard', label: `Editorial Quality Audit (${activeStudioArticle.editorialScorecard.totalScore}/100)` },
                ].map(tab => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setStudioSubView(tab.id as any)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition-colors ${
                      studioSubView === tab.id
                        ? 'bg-[#0f172a] dark:bg-[#e2c06d] text-white dark:text-[#070b14] border-[#0f172a] dark:border-[#e2c06d]'
                        : 'bg-white dark:bg-[#0f172a] text-[#475569] dark:text-[#cbd5e1] border-[#e2e8f0] dark:border-[#1e293b]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* SUBVIEW A: Full Human-Readable Article Preview */}
              {studioSubView === 'article' && (
                <div className="bg-white dark:bg-[#0f172a] border border-[#e2e8f0] dark:border-[#1e293b] rounded-2xl p-6 sm:p-8 space-y-8">
                  <div className="space-y-3 border-b border-[#e2e8f0] dark:border-[#1e293b] pb-6">
                    <div className="text-xs text-[#8c6d1f] dark:text-[#e2c06d] font-bold">
                      Article #{activeStudioArticle.articleNumber} &middot; {activeStudioArticle.company} &middot; {activeStudioArticle.clusterName}
                    </div>
                    <h1 className="font-heading font-bold text-2xl sm:text-3xl text-[#0f172a] dark:text-[#f8fafc] leading-tight">
                      {activeStudioArticle.h1Title}
                    </h1>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs bg-[#f8fafc] dark:bg-[#0b1220] p-4 rounded-xl border border-[#e2e8f0] dark:border-[#1e293b] tabular-nums">
                      <div>
                        <strong className="text-[#0f172a] dark:text-[#f8fafc]">SEO Title ({activeStudioArticle.seoTitle.length} chars):</strong>{' '}
                        <span className="text-[#475569] dark:text-[#cbd5e1]">{activeStudioArticle.seoTitle}</span>
                      </div>
                      <div>
                        <strong className="text-[#0f172a] dark:text-[#f8fafc]">Slug:</strong>{' '}
                        <code className="font-mono text-[#8c6d1f] dark:text-[#e2c06d]">{activeStudioArticle.urlSlug}</code>
                      </div>
                      <div className="md:col-span-2">
                        <strong className="text-[#0f172a] dark:text-[#f8fafc]">Meta Description ({activeStudioArticle.metaDescription.length} chars):</strong>{' '}
                        <span className="text-[#475569] dark:text-[#cbd5e1]">{activeStudioArticle.metaDescription}</span>
                      </div>
                    </div>
                  </div>

                  {/* Quick Answer Block (AEO) */}
                  <div className="p-5 rounded-xl bg-[#f8fafc] dark:bg-[#0b1220] border border-[#e2e8f0] dark:border-[#1e293b] space-y-2">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-[#8c6d1f] dark:text-[#e2c06d]">
                      Quick Answer Block (First 80 Words &middot; AEO/GEO Direct Extract)
                    </div>
                    <p className="text-sm text-[#0f172a] dark:text-[#f8fafc] leading-relaxed font-medium">
                      {activeStudioArticle.quickAnswerBlock}
                    </p>
                  </div>

                  {/* Intro */}
                  <div className="space-y-3 text-sm text-[#334155] dark:text-[#cbd5e1] leading-relaxed">
                    {activeStudioArticle.introductionParagraphs.map((p, i) => (
                      <p key={i}>{p}</p>
                    ))}
                  </div>

                  {/* Body Sections (H2 / H3 / H4) */}
                  <div className="space-y-8">
                    {activeStudioArticle.sections.map((sec, idx) => (
                      <section key={idx} className="space-y-3">
                        <h2 className="font-heading font-bold text-xl text-[#0f172a] dark:text-[#f8fafc]">
                          {sec.headingH2}
                        </h2>
                        {sec.paragraphs.map((p, pi) => (
                          <p key={pi} className="text-sm text-[#334155] dark:text-[#cbd5e1] leading-relaxed">
                            {p}
                          </p>
                        ))}
                        {sec.subsectionsH3?.map((sub, si) => (
                          <div key={si} className="pl-4 border-l border-[#cbd5e1] dark:border-[#334155] space-y-2 pt-1">
                            <h3 className="font-heading font-bold text-base text-[#0f172a] dark:text-[#f8fafc]">
                              {sub.headingH3}
                            </h3>
                            {sub.paragraphs.map((p, pi) => (
                              <p key={pi} className="text-sm text-[#475569] dark:text-[#cbd5e1] leading-relaxed">
                                {p}
                              </p>
                            ))}
                            {sub.subpointsH4?.map((pt, pti) => (
                              <div key={pti} className="space-y-0.5 pt-1">
                                <h4 className="text-xs font-bold text-[#8c6d1f] dark:text-[#e2c06d]">
                                  {pt.headingH4}
                                </h4>
                                <p className="text-xs text-[#475569] dark:text-[#cbd5e1] leading-relaxed">{pt.text}</p>
                              </div>
                            ))}
                          </div>
                        ))}
                        {sec.bulletPoints && sec.bulletPoints.length > 0 && (
                          <ul className="space-y-1.5 text-sm text-[#334155] dark:text-[#cbd5e1] pt-1">
                            {sec.bulletPoints.map((b, bi) => (
                              <li key={bi} className="flex items-start gap-2">
                                <CheckCircle2 className="w-4 h-4 text-[#8c6d1f] dark:text-[#e2c06d] shrink-0 mt-0.5" />
                                <span>{b}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </section>
                    ))}
                  </div>

                  {/* Step-by-Step Instructions */}
                  {activeStudioArticle.stepByStepInstructions.length > 0 && (
                    <section className="space-y-3 pt-2">
                      <h2 className="font-heading font-bold text-xl text-[#0f172a] dark:text-[#f8fafc]">
                        Step-by-Step Execution Process
                      </h2>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {activeStudioArticle.stepByStepInstructions.map(step => (
                          <div
                            key={step.stepNumber}
                            className="p-4 rounded-xl bg-[#f8fafc] dark:bg-[#0b1220] border border-[#e2e8f0] dark:border-[#1e293b] space-y-1"
                          >
                            <div className="text-xs font-bold text-[#8c6d1f] dark:text-[#e2c06d] tabular-nums">
                              Step {String(step.stepNumber).padStart(2, '0')} &middot; {step.title}
                            </div>
                            <p className="text-xs text-[#475569] dark:text-[#cbd5e1] leading-relaxed">{step.detail}</p>
                          </div>
                        ))}
                      </div>
                    </section>
                  )}

                  {/* Comparison Tables */}
                  {activeStudioArticle.comparisonTables.map((tbl, ti) => (
                    <section key={ti} className="space-y-3">
                      <h3 className="font-heading font-bold text-base text-[#0f172a] dark:text-[#f8fafc]">
                        {tbl.title}
                      </h3>
                      <div className="overflow-x-auto border border-[#e2e8f0] dark:border-[#1e293b] rounded-xl">
                        <table className="w-full text-left text-xs border-collapse">
                          <thead className="bg-[#f8fafc] dark:bg-[#0b1220] border-b border-[#e2e8f0] dark:border-[#1e293b]">
                            <tr>
                              {tbl.headers.map((h, hi) => (
                                <th key={hi} className="p-3 font-bold text-[#0f172a] dark:text-[#f8fafc]">
                                  {h}
                                </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-[#e2e8f0] dark:divide-[#1e293b]">
                            {tbl.rows.map((row, ri) => (
                              <tr key={ri}>
                                {row.map((cell, ci) => (
                                  <td key={ci} className="p-3 text-[#475569] dark:text-[#cbd5e1]">
                                    {cell}
                                  </td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </section>
                  ))}

                  {/* Practical Example & Common Mistakes */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                    <div className="p-5 rounded-xl bg-[#f8fafc] dark:bg-[#0b1220] border border-[#e2e8f0] dark:border-[#1e293b] space-y-2.5">
                      <h3 className="font-heading font-bold text-base text-[#0f172a] dark:text-[#f8fafc]">
                        {activeStudioArticle.practicalExample.title}
                      </h3>
                      <p className="text-xs text-[#475569] dark:text-[#cbd5e1] leading-relaxed">
                        {activeStudioArticle.practicalExample.scenario}
                      </p>
                      <ul className="space-y-1.5 text-xs text-[#334155] dark:text-[#cbd5e1]">
                        {activeStudioArticle.practicalExample.breakdown.map((b, i) => (
                          <li key={i}>&bull; {b}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="p-5 rounded-xl bg-[#f8fafc] dark:bg-[#0b1220] border border-[#e2e8f0] dark:border-[#1e293b] space-y-2.5">
                      <h3 className="font-heading font-bold text-base text-[#0f172a] dark:text-[#f8fafc]">
                        Common Mistakes &amp; Prevention
                      </h3>
                      <div className="space-y-2.5">
                        {activeStudioArticle.commonMistakes.map((m, i) => (
                          <div key={i} className="text-xs space-y-0.5 border-b last:border-b-0 border-[#e2e8f0] dark:border-[#1e293b] pb-2 last:pb-0">
                            <div className="font-bold text-red-700 dark:text-red-300">{m.mistake}</div>
                            <div className="text-[#475569] dark:text-[#cbd5e1]">Fix: {m.correction}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* FAQs */}
                  <section className="space-y-3">
                    <h2 className="font-heading font-bold text-xl text-[#0f172a] dark:text-[#f8fafc]">
                      Frequently Asked Questions (6 Verified AEO Answers)
                    </h2>
                    <div className="space-y-2.5">
                      {activeStudioArticle.faqs.map((f, i) => (
                        <div
                          key={i}
                          className="p-4 rounded-xl bg-[#f8fafc] dark:bg-[#0b1220] border border-[#e2e8f0] dark:border-[#1e293b] space-y-1"
                        >
                          <h3 className="text-sm font-bold text-[#0f172a] dark:text-[#f8fafc]">{f.question}</h3>
                          <p className="text-xs text-[#475569] dark:text-[#cbd5e1] leading-relaxed">{f.answer}</p>
                        </div>
                      ))}
                    </div>
                  </section>

                  {/* Author Bio (Strict Master Brand Alignment) */}
                  <section className="p-5 rounded-xl border border-[#cbd5e1] dark:border-[#334155] bg-[#f8fafc] dark:bg-[#0b1220] space-y-2">
                    <div className="text-xs font-bold uppercase tracking-wider text-[#8c6d1f] dark:text-[#e2c06d]">
                      Author Biography &middot; {activeStudioArticle.authorBio.coreMessage}
                    </div>
                    <div className="font-heading font-bold text-base text-[#0f172a] dark:text-[#f8fafc]">
                      {activeStudioArticle.authorBio.name} — {activeStudioArticle.authorBio.role}
                    </div>
                    <div className="text-xs font-medium text-[#0f172a] dark:text-[#e2c06d]">
                      {activeStudioArticle.authorBio.companies}
                    </div>
                    <p className="text-xs text-[#475569] dark:text-[#cbd5e1] leading-relaxed">
                      {activeStudioArticle.authorBio.positioning}
                    </p>
                  </section>
                </div>
              )}

              {/* SUBVIEW B: Keywords, Internal Links, External Sources & JSON-LD */}
              {studioSubView === 'keywords_schema' && (
                <div className="space-y-5">
                  <div className="bg-white dark:bg-[#0f172a] border border-[#e2e8f0] dark:border-[#1e293b] rounded-2xl p-6 space-y-4">
                    <h3 className="font-heading font-bold text-base text-[#0f172a] dark:text-[#f8fafc]">
                      Keyword Discovery &amp; Intent Classification Matrix
                    </h3>
                    <p className="text-xs text-[#475569] dark:text-[#94a3b8]">
                      {activeStudioArticle.keywordResearchSummary.disclaimer}
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                      <div>
                        <strong className="text-[#8c6d1f] dark:text-[#e2c06d] block mb-1">Primary &amp; Secondary Keywords</strong>
                        <p className="text-[#0f172a] dark:text-[#f8fafc] font-semibold">
                          Primary: {activeStudioArticle.keywordResearchSummary.primary}
                        </p>
                        <p className="text-[#475569] dark:text-[#cbd5e1] mt-1">
                          {activeStudioArticle.keywordResearchSummary.secondary.join(' · ')}
                        </p>
                      </div>
                      <div>
                        <strong className="text-[#8c6d1f] dark:text-[#e2c06d] block mb-1">Semantic &amp; NLP Concepts</strong>
                        <p className="text-[#475569] dark:text-[#cbd5e1]">
                          {activeStudioArticle.keywordResearchSummary.semanticNlp.join(' · ')}
                        </p>
                      </div>
                      <div>
                        <strong className="text-[#8c6d1f] dark:text-[#e2c06d] block mb-1">Long-Tail Queries</strong>
                        <ul className="space-y-0.5 text-[#475569] dark:text-[#cbd5e1]">
                          {activeStudioArticle.keywordResearchSummary.longTail.map((lt, i) => (
                            <li key={i}>&bull; {lt}</li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <strong className="text-[#8c6d1f] dark:text-[#e2c06d] block mb-1">Verified Entities</strong>
                        <p className="text-[#475569] dark:text-[#cbd5e1]">
                          {activeStudioArticle.keywordResearchSummary.entities.join(' · ')}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* JSON-LD Schemas */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                    <div className="bg-white dark:bg-[#0f172a] border border-[#e2e8f0] dark:border-[#1e293b] rounded-2xl p-5 space-y-3">
                      <div className="flex items-center justify-between">
                        <h3 className="font-heading font-bold text-sm text-[#0f172a] dark:text-[#f8fafc]">
                          BlogPosting / Article JSON-LD
                        </h3>
                        <button
                          type="button"
                          onClick={() =>
                            handleCopyText(
                              JSON.stringify(activeStudioArticle.jsonLdBlogPosting, null, 2),
                              'BlogPosting JSON-LD'
                            )
                          }
                          className="text-xs font-bold text-[#8c6d1f] dark:text-[#e2c06d] flex items-center gap-1 hover:underline"
                        >
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy JSON-LD</span>
                        </button>
                      </div>
                      <pre className="p-3 rounded-xl bg-[#f8fafc] dark:bg-[#0b1220] border border-[#e2e8f0] dark:border-[#1e293b] text-[11px] font-mono overflow-x-auto max-h-72 text-[#334155] dark:text-[#cbd5e1]">
                        {JSON.stringify(activeStudioArticle.jsonLdBlogPosting, null, 2)}
                      </pre>
                    </div>

                    <div className="bg-white dark:bg-[#0f172a] border border-[#e2e8f0] dark:border-[#1e293b] rounded-2xl p-5 space-y-3">
                      <div className="flex items-center justify-between">
                        <h3 className="font-heading font-bold text-sm text-[#0f172a] dark:text-[#f8fafc]">
                          FAQPage JSON-LD (Synced 1:1 with Visible FAQs)
                        </h3>
                        <button
                          type="button"
                          onClick={() =>
                            handleCopyText(
                              JSON.stringify(activeStudioArticle.jsonLdFaqPage, null, 2),
                              'FAQPage JSON-LD'
                            )
                          }
                          className="text-xs font-bold text-[#8c6d1f] dark:text-[#e2c06d] flex items-center gap-1 hover:underline"
                        >
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy JSON-LD</span>
                        </button>
                      </div>
                      <pre className="p-3 rounded-xl bg-[#f8fafc] dark:bg-[#0b1220] border border-[#e2e8f0] dark:border-[#1e293b] text-[11px] font-mono overflow-x-auto max-h-72 text-[#334155] dark:text-[#cbd5e1]">
                        {JSON.stringify(activeStudioArticle.jsonLdFaqPage, null, 2)}
                      </pre>
                    </div>
                  </div>
                </div>
              )}

              {/* SUBVIEW C: 6+1 Visual Asset Production Brief */}
              {studioSubView === 'visual_brief' && (
                <div className="bg-white dark:bg-[#0f172a] border border-[#e2e8f0] dark:border-[#1e293b] rounded-2xl p-6 space-y-5">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#e2e8f0] dark:border-[#1e293b] pb-4">
                    <div>
                      <h3 className="font-heading font-bold text-base text-[#0f172a] dark:text-[#f8fafc]">
                        Visual Production &amp; Image SEO Brief (Article #{activeStudioArticle.articleNumber})
                      </h3>
                      <p className="text-xs text-[#475569] dark:text-[#cbd5e1]">
                        Minimum 6 structured assets per article (1 Hero + 3 Supporting + 2 Infographics + optional Comparison Chart).
                      </p>
                    </div>
                    <div className="flex items-center gap-2 text-xs">
                      <span className="font-semibold text-[#475569] dark:text-[#cbd5e1]">Assets Completed:</span>
                      {[0, 1, 2, 3, 4, 5, 6, 7].map(n => (
                        <button
                          key={n}
                          type="button"
                          onClick={() => handleVisualCountUpdate(activeStudioArticle, n)}
                          className={`w-7 h-7 rounded-lg font-mono text-xs font-bold border ${
                            activeStudioArticle.visualAssetsCompleted === n
                              ? 'bg-[#0f172a] dark:bg-[#e2c06d] text-white dark:text-[#070b14] border-[#0f172a] dark:border-[#e2c06d]'
                              : 'bg-[#f8fafc] dark:bg-[#0b1220] text-[#475569] dark:text-[#cbd5e1] border-[#e2e8f0] dark:border-[#1e293b]'
                          }`}
                        >
                          {n}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {activeStudioArticle.visualBriefs.map((vb, idx) => (
                      <div
                        key={idx}
                        className="p-4 rounded-xl bg-[#f8fafc] dark:bg-[#0b1220] border border-[#e2e8f0] dark:border-[#1e293b] space-y-2 text-xs"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <strong className="text-[#8c6d1f] dark:text-[#e2c06d]">{vb.slot}</strong>
                          <span className="font-mono text-[11px] text-[#64748b]">{vb.dimensions}</span>
                        </div>
                        <div className="font-mono text-[11px] text-[#0f172a] dark:text-[#f8fafc]">
                          {vb.fileNameSlug}
                        </div>
                        <div>
                          <span className="font-semibold text-[#0f172a] dark:text-[#f8fafc]">Placement:</span>{' '}
                          <span className="text-[#475569] dark:text-[#cbd5e1]">{vb.placementSection}</span>
                        </div>
                        <div>
                          <span className="font-semibold text-[#0f172a] dark:text-[#f8fafc]">Alt Text:</span>{' '}
                          <span className="text-[#475569] dark:text-[#cbd5e1]">{vb.altText}</span>
                        </div>
                        <div>
                          <span className="font-semibold text-[#0f172a] dark:text-[#f8fafc]">Prompt / Direction:</span>{' '}
                          <span className="text-[#475569] dark:text-[#cbd5e1]">{vb.generationPrompt}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* SUBVIEW D: Part 14 Explicit Editorial Quality Audit (Only inside explicit evaluation panel) */}
              {studioSubView === 'scorecard' && (
                <div className="bg-white dark:bg-[#0f172a] border border-[#e2e8f0] dark:border-[#1e293b] rounded-2xl p-6 space-y-6">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#e2e8f0] dark:border-[#1e293b] pb-4">
                    <div>
                      <h3 className="font-heading font-bold text-lg text-[#0f172a] dark:text-[#f8fafc]">
                        100-Point Editorial &amp; Search Quality Audit (Part 14)
                      </h3>
                      <p className="text-xs text-[#475569] dark:text-[#cbd5e1]">
                        Internal pre-publish quality rubric checking intent fit, source verification, and anti-fabrication rules.
                      </p>
                    </div>
                    <div className="font-heading font-bold text-2xl text-[#0f172a] dark:text-[#e2c06d] tabular-nums">
                      {activeStudioArticle.editorialScorecard.totalScore} / {activeStudioArticle.editorialScorecard.maxScore}
                    </div>
                  </div>

                  <div className="overflow-x-auto border border-[#e2e8f0] dark:border-[#1e293b] rounded-xl">
                    <table className="w-full text-left text-xs border-collapse">
                      <thead className="bg-[#f8fafc] dark:bg-[#0b1220] border-b border-[#e2e8f0] dark:border-[#1e293b]">
                        <tr>
                          <th className="p-3">Evaluation Criterion</th>
                          <th className="p-3 text-right">Score</th>
                          <th className="p-3">Editorial Notes</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#e2e8f0] dark:divide-[#1e293b]">
                        {activeStudioArticle.editorialScorecard.breakdown.map((row, idx) => (
                          <tr key={idx}>
                            <td className="p-3 font-medium text-[#0f172a] dark:text-[#f8fafc]">{row.criterion}</td>
                            <td className="p-3 text-right font-mono font-bold text-[#8c6d1f] dark:text-[#e2c06d] tabular-nums">
                              {row.awardedScore} / {row.maxScore}
                            </td>
                            <td className="p-3 text-[#475569] dark:text-[#cbd5e1]">{row.notes}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  <div className="space-y-2">
                    <h4 className="font-heading font-bold text-sm text-[#0f172a] dark:text-[#f8fafc]">
                      Final Pre-Publishing Checklist
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-xs">
                      {activeStudioArticle.editorialScorecard.publishingChecklist.map((chk, i) => (
                        <div
                          key={i}
                          className="p-3 rounded-xl bg-[#f8fafc] dark:bg-[#0b1220] border border-[#e2e8f0] dark:border-[#1e293b] flex items-center gap-2"
                        >
                          <CheckCircle2
                            className={`w-4 h-4 shrink-0 ${
                              chk.passed ? 'text-emerald-600' : 'text-amber-500'
                            }`}
                          />
                          <span className="text-[#0f172a] dark:text-[#f8fafc]">{chk.item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* ================================================================= */}
      {/* VIEW 3: 200-BACKLINK ETHICAL ACQUISITION CRM                      */}
      {/* ================================================================= */}
      {activeTab === 'backlinks_200' && (
        <div className="space-y-5">
          <div className="bg-white dark:bg-[#0f172a] border border-[#e2e8f0] dark:border-[#1e293b] rounded-2xl p-5 space-y-4">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
              <div>
                <h3 className="font-heading font-bold text-base text-[#0f172a] dark:text-[#f8fafc]">
                  200-Backlink Ethical Authority Plan (Categories A&ndash;J)
                </h3>
                <p className="text-xs text-[#475569] dark:text-[#cbd5e1]">
                  All opportunities initialize honestly as <strong>prospect</strong>. Update status only after outreach, acceptance, or manual live link verification.
                </p>
              </div>
              <button
                type="button"
                onClick={handleExport200BacklinksCSV}
                className="px-3.5 py-2 rounded-xl border border-[#e2e8f0] dark:border-[#334155] text-xs font-bold text-[#0f172a] dark:text-[#f8fafc] hover:border-[#8c6d1f] flex items-center gap-1.5 self-start md:self-auto"
              >
                <Download className="w-3.5 h-3.5 text-[#8c6d1f] dark:text-[#e2c06d]" />
                <span>Export 200-Backlink CSV</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div className="relative">
                <Search className="w-4 h-4 text-[#475569] dark:text-[#94a3b8] absolute left-3 top-2.5" />
                <input
                  type="text"
                  value={backlinkSearch}
                  onChange={e => setBacklinkSearch(e.target.value)}
                  placeholder="Filter publication, geo, anchor, or BL-..."
                  className="w-full pl-9 pr-3 py-2 rounded-xl border border-[#e2e8f0] dark:border-[#1e293b] bg-[#f8fafc] dark:bg-[#0b1220] text-xs text-[#0f172a] dark:text-[#f8fafc] focus:outline-none"
                />
              </div>

              <select
                value={backlinkCategoryFilter}
                onChange={e => setBacklinkCategoryFilter(e.target.value as any)}
                className="w-full px-3 py-2 rounded-xl border border-[#e2e8f0] dark:border-[#1e293b] bg-[#f8fafc] dark:bg-[#0b1220] text-xs text-[#0f172a] dark:text-[#f8fafc] focus:outline-none"
              >
                <option value="ALL">All 10 Categories (200 Prospects)</option>
                {BACKLINK_CATEGORIES.map(c => (
                  <option key={c.id} value={c.id}>
                    {c.name} (20)
                  </option>
                ))}
              </select>

              <select
                value={backlinkStatusFilter}
                onChange={e => setBacklinkStatusFilter(e.target.value as any)}
                className="w-full px-3 py-2 rounded-xl border border-[#e2e8f0] dark:border-[#1e293b] bg-[#f8fafc] dark:bg-[#0b1220] text-xs text-[#0f172a] dark:text-[#f8fafc] focus:outline-none"
              >
                <option value="ALL">All Statuses</option>
                <option value="prospect">Prospect (Uncontacted)</option>
                <option value="contacted">Contacted / Pitched</option>
                <option value="accepted">Accepted / Approved</option>
                <option value="live">Verified Live</option>
              </select>
            </div>
          </div>

          <div className="bg-white dark:bg-[#0f172a] border border-[#e2e8f0] dark:border-[#1e293b] rounded-2xl overflow-hidden">
            <div className="overflow-x-auto max-h-[680px] overflow-y-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead className="sticky top-0 bg-[#f8fafc] dark:bg-[#0b1220] border-b border-[#e2e8f0] dark:border-[#1e293b] text-[11px] text-[#475569] dark:text-[#94a3b8] uppercase tracking-wider">
                  <tr>
                    <th className="p-3 w-20">ID</th>
                    <th className="p-3">Website / Category / Method</th>
                    <th className="p-3">Target Page &amp; Anchor</th>
                    <th className="p-3">Geo</th>
                    <th className="p-3 text-right">Workflow Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#e2e8f0] dark:divide-[#1e293b]">
                  {filteredBacklinks.map(b => {
                    const ov = backlinkOverrides[b.id];
                    const status: BacklinkStatus = ov?.status || b.defaultStatus;
                    return (
                      <tr key={b.id} className="hover:bg-[#f8fafc] dark:hover:bg-[#0b1220]/60">
                        <td className="p-3 font-mono font-bold text-[#8c6d1f] dark:text-[#e2c06d] align-top tabular-nums">
                          {b.id}
                        </td>
                        <td className="p-3 space-y-1 align-top">
                          <div className="flex items-center gap-1.5">
                            <a
                              href={b.verifiedUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="font-semibold text-[#0f172a] dark:text-[#f8fafc] hover:underline flex items-center gap-1"
                            >
                              <span>{b.websiteName}</span>
                              <ExternalLink className="w-3 h-3 text-[#8c6d1f] dark:text-[#e2c06d]" />
                            </a>
                          </div>
                          <div className="text-[11px] text-[#475569] dark:text-[#cbd5e1]">{b.relevance}</div>
                          <div className="text-[10px] text-[#64748b] dark:text-[#94a3b8]">
                            {b.categoryName} &middot; {b.acquisitionMethod}
                          </div>
                        </td>
                        <td className="p-3 space-y-1 align-top">
                          <div className="font-mono text-[11px] text-[#8c6d1f] dark:text-[#e2c06d]">
                            {b.proposedDestinationUrl}
                          </div>
                          <div className="text-[11px] text-[#475569] dark:text-[#cbd5e1]">
                            Anchor: &ldquo;{b.suggestedAnchorText}&rdquo;
                          </div>
                        </td>
                        <td className="p-3 text-[11px] text-[#475569] dark:text-[#cbd5e1] align-top whitespace-nowrap">
                          {b.geoRelevance}
                        </td>
                        <td className="p-3 text-right align-top whitespace-nowrap">
                          <select
                            value={status}
                            disabled={updatingBacklinkId === b.id}
                            onChange={e => handleBacklinkStatusChange(b.id, e.target.value as BacklinkStatus)}
                            className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border focus:outline-none ${
                              status === 'live'
                                ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800'
                                : status === 'accepted'
                                ? 'bg-sky-50 dark:bg-sky-950/40 text-sky-700 dark:text-sky-300 border-sky-200 dark:border-sky-800'
                                : status === 'contacted'
                                ? 'bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-800'
                                : 'bg-[#f8fafc] dark:bg-[#0b1220] text-[#475569] dark:text-[#cbd5e1] border-[#e2e8f0] dark:border-[#334155]'
                            }`}
                          >
                            <option value="prospect">Prospect</option>
                            <option value="contacted">Contacted</option>
                            <option value="accepted">Accepted</option>
                            <option value="live">Verified Live</option>
                          </select>
                          {ov?.verificationDate && status === 'live' && (
                            <div className="text-[10px] font-mono text-[#64748b] mt-1 tabular-nums">
                              {ov.verificationDate}
                            </div>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
