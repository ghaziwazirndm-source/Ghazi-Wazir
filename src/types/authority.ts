export type AuthorityCompany =
  | 'Bab Al Khaleej Business Consultancy'
  | 'Back for Brand LLC';

export type SearchIntentType =
  | 'Informational'
  | 'Commercial Investigation'
  | 'Transactional'
  | 'Local / Commercial';

export type FunnelStageType = 'TOFU' | 'MOFU' | 'BOFU';

export type ArticlePriorityType =
  | 'P1 — Core Commercial'
  | 'P2 — High-Intent Pillar'
  | 'P3 — Authority Builder';

export type ArticleRoleType =
  | 'Commercial Support'
  | 'Informational Pillar';

export interface TopicClusterMeta {
  id: string;
  company: AuthorityCompany;
  number: number;
  name: string;
  description: string;
  pillarSlug: string;
  serviceRoute: string;
  articleRange: [number, number];
}

export interface ArticleInternalLinkSpec {
  anchorText: string;
  url: string;
  status: 'existing' | 'recommended_page';
  targetType: 'Commercial Service' | 'Pillar Guide' | 'Authority Hub' | 'Conversion Page';
}

export interface ArticleExternalCitationSpec {
  authorityName: string;
  url: string;
  purpose: string;
}

export interface VisualAssetSpec {
  slot: 'Hero' | 'Supporting 1' | 'Supporting 2' | 'Supporting 3' | 'Infographic 1' | 'Infographic 2' | 'Chart';
  fileNameSlug: string;
  dimensions: string;
  placementSection: string;
  altText: string;
  caption: string;
  generationPrompt: string;
  searchOptimizationNote: string;
}

export interface AuthorityArticlePlan {
  articleNumber: number;
  company: AuthorityCompany;
  clusterId: string;
  clusterName: string;
  articleRole: ArticleRoleType;
  seoTitle: string;
  proposedH1: string;
  urlSlug: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  informationalKeywords: string[];
  commercialKeywords: string[];
  transactionalKeywords: string[];
  localKeywords: string[];
  semanticNlpTerms: string[];
  longTailKeywords: string[];
  questionKeywords: string[];
  relatedEntities: string[];
  searchIntent: SearchIntentType;
  targetAudience: string;
  targetMarket: string;
  estimatedWordCount: number;
  funnelStage: FunnelStageType;
  priority: ArticlePriorityType;
  internalLinks: ArticleInternalLinkSpec[];
  externalSources: ArticleExternalCitationSpec[];
  recommendedCta: string;
  backlinkAcquisitionAngles: string[];
  visualAssetCount: number;
  visualBriefSummary: string[];
  keywordMetricsNote: string;
}

export type BacklinkCategoryId = 'A' | 'B' | 'C' | 'D' | 'E' | 'F' | 'G' | 'H' | 'I' | 'J';

export type BacklinkStatus = 'prospect' | 'contacted' | 'accepted' | 'live';

export interface BacklinkOpportunity {
  id: string;
  index: number;
  category: BacklinkCategoryId;
  categoryName: string;
  websiteName: string;
  verifiedUrl: string;
  relevance: string;
  geoRelevance: string;
  proposedDestinationUrl: string;
  suggestedAnchorText: string;
  acquisitionMethod: string;
  submissionPageUrl: string;
  defaultStatus: BacklinkStatus;
}

export interface BacklinkStatusOverride {
  status: BacklinkStatus;
  verificationDate?: string;
  notes?: string;
  updatedBy?: string;
  updatedAt: number;
}

export interface ArticleSectionBlock {
  headingH2: string;
  paragraphs: string[];
  subsectionsH3?: Array<{
    headingH3: string;
    paragraphs: string[];
    subpointsH4?: Array<{
      headingH4: string;
      text: string;
    }>;
  }>;
  bulletPoints?: string[];
}

export interface ArticleComparisonTable {
  title: string;
  headers: string[];
  rows: string[][];
}

export interface EditorialScoreItem {
  criterion: string;
  maxScore: number;
  awardedScore: number;
  notes: string;
}

export interface FullGeneratedArticle {
  articleNumber: number;
  company: AuthorityCompany;
  clusterName: string;
  status: 'draft' | 'published';
  generatedBy: 'Flagship Pre-Authored' | 'Gemini 4 Hydrogen';
  generatedAt: number;
  updatedAt: number;
  seoTitle: string;
  metaDescription: string;
  urlSlug: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  searchIntent: string;
  targetAudience: string;
  targetMarket: string;
  keywordResearchSummary: {
    disclaimer: string;
    primary: string;
    secondary: string[];
    informational: string[];
    commercial: string[];
    transactional: string[];
    local: string[];
    semanticNlp: string[];
    longTail: string[];
    questions: string[];
    entities: string[];
  };
  h1Title: string;
  quickAnswerBlock: string;
  introductionParagraphs: string[];
  sections: ArticleSectionBlock[];
  stepByStepInstructions: Array<{
    stepNumber: number;
    title: string;
    detail: string;
  }>;
  comparisonTables: ArticleComparisonTable[];
  practicalExample: {
    title: string;
    scenario: string;
    breakdown: string[];
  };
  commonMistakes: Array<{
    mistake: string;
    impact: string;
    correction: string;
  }>;
  expertRecommendations: string[];
  faqs: Array<{
    question: string;
    answer: string;
  }>;
  companyHelpSection: {
    heading: string;
    companyName: AuthorityCompany;
    summary: string;
    deliverables: string[];
  };
  ctaBlock: {
    headline: string;
    body: string;
    primaryButtonLabel: string;
    primaryRoute: string;
  };
  authorBio: {
    name: string;
    role: string;
    companies: string;
    positioning: string;
    coreMessage: string;
  };
  internalLinks: ArticleInternalLinkSpec[];
  externalSources: ArticleExternalCitationSpec[];
  visualBriefs: VisualAssetSpec[];
  visualAssetsCompleted: number;
  jsonLdBlogPosting: Record<string, any>;
  jsonLdFaqPage: Record<string, any>;
  editorialScorecard: {
    totalScore: number;
    maxScore: number;
    breakdown: EditorialScoreItem[];
    publishingChecklist: Array<{
      item: string;
      passed: boolean;
    }>;
  };
}
