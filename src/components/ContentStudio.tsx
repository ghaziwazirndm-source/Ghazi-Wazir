import React, { useState, useEffect, useRef } from 'react';
import {
  Share2,
  Sparkles,
  Zap,
  Send,
  Calendar,
  Clock,
  CheckCircle2,
  AlertCircle,
  Copy,
  Trash2,
  RefreshCw,
  Globe,
  Sliders,
  Eye,
  FileText,
  Layers,
  TrendingUp,
  ExternalLink,
  ChevronRight,
  Bot,
  Hash,
  Image as ImageIcon,
  Download,
  Palette,
  Maximize2,
  Plus,
  Check,
  Video,
  Play,
  Pause,
  RotateCcw,
  Volume2,
  VolumeX,
  Smartphone,
  Film,
  Type,
  FileCode,
  Sparkle,
  Award,
  ShieldCheck,
  Layout,
  SlidersHorizontal,
  Flame,
  ArrowRight,
  Tv,
  Wand2,
  Activity,
  Camera,
  Layers2,
  Contrast,
  Sun,
  Music,
  Cpu,
  Radio,
  Terminal,
  Search
} from 'lucide-react';
import { api } from '../services/api';
import {
  MEDIA_PRESETS,
  MediaPreset,
  matchDomainDesignToTopic,
  playMotionSoundFX,
  ParticleSimulation,
  isVideoMediaUrl,
  toSafeCanvasMediaUrl
} from '../services/motionStudio';
import { speakStudioText } from '../utils/speechVoiceEngine';
import { renderAndExportVideo } from '../services/videoRenderEngine';
import {
  ContentStudioResponse,
  ContentPostItem,
  SocialPlatform,
  BrandTheme,
  GraphicAspectRatio,
  GraphicDesignConfig,
  GraphicTemplate,
  ShortsScene,
  ShortsStoryboard,
  GeneratedImageItem,
  FreeVideoClip,
  StockMediaItem
} from '../types';

function wrapEditorialLines(text: string, maxCharsPerLine: number, maxLines: number): string[] {
  const clean = (text || '').replace(/\s+/g, ' ').trim();
  if (!clean) return [];
  const words = clean.split(' ');
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (candidate.length > maxCharsPerLine && current) {
      lines.push(current);
      current = word;
      if (lines.length >= maxLines) break;
    } else {
      current = candidate;
    }
  }
  if (lines.length < maxLines && current) {
    lines.push(current);
  }
  if (lines.length === maxLines && words.join(' ').length > lines.join(' ').length + 3) {
    const last = lines[maxLines - 1];
    lines[maxLines - 1] = last.length > 3 ? `${last.slice(0, Math.max(3, maxCharsPerLine - 1))}…` : last;
  }
  return lines;
}

interface ContentStudioProps {
  onNotify?: (message: string, type: 'success' | 'error' | 'info') => void;
  standalone?: boolean;
}

// 14 Supported Platforms Configuration (Facebook, X, LinkedIn, Meta, etc.)
export const ALL_PLATFORM_CONFIG: Record<
  SocialPlatform,
  {
    name: string;
    icon: string;
    color: string;
    badgeColor: string;
    limit: number;
    category: 'Executive & B2B' | 'Social & Visual' | 'Video & Streaming' | 'Knowledge & Search';
    guidance: string;
  }
> = {
  facebook: {
    name: 'Facebook',
    icon: '📘',
    color: '#1877f2',
    badgeColor: 'bg-[#1877f2]/15 text-[#1e293b] dark:text-[#e2e8f0] border-[#1877f2]/40',
    limit: 10000,
    category: 'Social & Visual',
    guidance: 'Long-form Facebook post for Pages & Communities with emotional hook, bulleted takeaways, relatable entrepreneur storytelling, and link CTA.'
  },
  x: {
    name: 'X (formerly Twitter)',
    icon: '𝕏',
    color: '#ffffff',
    badgeColor: 'bg-white/10 dark:bg-[#0f172a]/10 text-[#0f172a] dark:text-[#f8fafc] border-white/30',
    limit: 280,
    category: 'Social & Visual',
    guidance: 'High-engagement viral contrarian hook on line 1, followed by a 4-part value thread (🧵 1/4, 2/4...) and conversion CTA.'
  },
  linkedin: {
    name: 'LinkedIn',
    icon: '💼',
    color: '#0a66c2',
    badgeColor: 'bg-[#0a66c2]/15 text-[#0f172a] dark:text-[#f8fafc] border-[#0a66c2]/40',
    limit: 3000,
    category: 'Executive & B2B',
    guidance: 'High-authority B2B thought leadership with line breaks, bulleted statutory/growth points, and 3-5 tags.'
  },
  meta: {
    name: 'Meta Ads & Groups',
    icon: '👥',
    color: '#1877f2',
    badgeColor: 'bg-[#1877f2]/15 text-[#1e293b] dark:text-[#e2e8f0] border-[#1877f2]/40',
    limit: 5000,
    category: 'Executive & B2B',
    guidance: 'High-converting storytelling format for Facebook Pages & Groups with value checklist and link CTA.'
  },
  twitter: {
    name: 'Twitter (Legacy)',
    icon: '🐦',
    color: '#1da1f2',
    badgeColor: 'bg-[#1da1f2]/15 text-[#0f172a] dark:text-[#f8fafc] border-[#1da1f2]/40',
    limit: 280,
    category: 'Social & Visual',
    guidance: 'Ultra-punchy 280-char hook, bold contrast statement, funnel link, and 2 tags.'
  },
  instagram: {
    name: 'Instagram & Threads',
    icon: '📸',
    color: '#e1306c',
    badgeColor: 'bg-[#e1306c]/15 text-[#f43f5e] border-[#e1306c]/40',
    limit: 2200,
    category: 'Social & Visual',
    guidance: 'Engaging caption with opening hook, carousel slide breakdown hints [Slide 1-4], and 8-12 tags.'
  },
  youtube: {
    name: 'YouTube Long & Shorts',
    icon: '▶️',
    color: '#ff0000',
    badgeColor: 'bg-[#ff0000]/15 text-[#f87171] border-[#ff0000]/40',
    limit: 5000,
    category: 'Video & Streaming',
    guidance: 'Video Title, Description with chapter timestamps (00:00, 02:15), tags, and funnel link.'
  },
  tiktok: {
    name: 'TikTok & Reels',
    icon: '🎵',
    color: '#00f2fe',
    badgeColor: 'bg-[#0f172a]/15 text-[#0f172a] dark:text-[#f8fafc] border-[#cbd5e1]/40 dark:border-[#334155]/40',
    limit: 2200,
    category: 'Video & Streaming',
    guidance: 'Timed vertical video script: [Hook 0-3s], [Problem 3-15s], [Solution 15-30s], [CTA 30-45s].'
  },
  snapchat: {
    name: 'Snapchat Spotlight',
    icon: '👻',
    color: '#fffc00',
    badgeColor: 'bg-[#fffc00]/15 text-[#fef08a] border-[#fffc00]/40',
    limit: 1000,
    category: 'Video & Streaming',
    guidance: 'Vertical Spotlight / Story fast hook, 10s value punch, and [Swipe Up CTA] card.'
  },
  quora: {
    name: 'Quora Authority Q&A',
    icon: '💡',
    color: '#b92b27',
    badgeColor: 'bg-[#b92b27]/15 text-[#f87171] border-[#b92b27]/40',
    limit: 4000,
    category: 'Knowledge & Search',
    guidance: 'Authoritative Q&A answer by Ghazi Wazir with statutory facts, numbered insights, and reference links.'
  },
  dailymotion: {
    name: 'Dailymotion Video',
    icon: '🎬',
    color: '#0066dc',
    badgeColor: 'bg-[#0066dc]/15 text-[#1e293b] dark:text-[#e2e8f0] border-[#0066dc]/40',
    limit: 3000,
    category: 'Video & Streaming',
    guidance: 'Video title, synopsis, chapters, and keywords optimized for European & global syndication.'
  },
  wikipedia: {
    name: 'Wikipedia Reference',
    icon: '🌐',
    color: '#8b5cf6',
    badgeColor: 'bg-[#8b5cf6]/15 text-[#7e22ce] border-[#8b5cf6]/40',
    limit: 4000,
    category: 'Knowledge & Search',
    guidance: 'Neutral point of view summary formatted in Wikitext (== Sections ==, bulleted milestones, <ref> citations).'
  },
  google_business: {
    name: 'Google Business Profile',
    icon: '📍',
    color: '#34a853',
    badgeColor: 'bg-[#34a853]/15 text-[#0f172a] dark:text-[#f8fafc] border-[#34a853]/40',
    limit: 1500,
    category: 'Knowledge & Search',
    guidance: 'Local update for Manama, Bahrain office or USA branch with Map Pack keywords and Book Appointment CTA.'
  },
  blog: {
    name: 'GEO / AEO Blog Guides',
    icon: '📝',
    color: '#eab308',
    badgeColor: 'bg-[#8c6d1f]/15 text-[#8c6d1f] dark:text-[#e2c06d] border-[#cbd5e1]/40 dark:border-[#334155]/40',
    limit: 8000,
    category: 'Knowledge & Search',
    guidance: 'Executive Markdown guide with H2/H3 headers structured for Perplexity & Gemini citations.'
  }
};

const SUGGESTED_TOPICS = [
  '100% Foreign Ownership in Bahrain: Sijilat Commercial Registration (CR)',
  'Generative Engine Optimization (GEO) vs Traditional SEO in 2026',
  'Bahrain Investor Visa & 10-Year Golden Residency Rules',
  'Autonomous AI Sales Agents in 3 Languages (Urdu, Arabic, English)',
  'Bahrain 10% VAT Thresholds, 15% DMTT Rules & MOIC Compliance',
  'Cross-Border Corporate Structuring: Bahrain W.L.L. vs GCC Entities'
];

const CURATED_HASHTAG_BANKS = {
  'Bahrain & GCC Business': [
    '#BahrainBusiness',
    '#BabAlKhaleej',
    '#SijilatCR',
    '#GoldenVisaBahrain',
    '#ManamaBusiness',
    '#BahrainExpats',
    '#GCCInvestors',
    '#BahrainBusinessSetup',
    '#ForeignOwnership',
    '#BahrainSMEs'
  ],
  'AI & Autonomous Tech': [
    '#AIAgents',
    '#AutonomousAI',
    '#GenerativeEngineOptimization',
    '#GEO',
    '#AEO',
    '#BackForBrand',
    '#AIAutomation',
    '#PerplexityCitation',
    '#ConversationalAI',
    '#LLMSearch'
  ],
  'Executive Leadership': [
    '#GhaziWazir',
    '#CEOLeadership',
    '#B2BGrowth',
    '#InternationalExpansion',
    '#DirectResponse',
    '#ScaleUp',
    '#ExecutiveStrategy',
    '#TwoCompaniesOneStandard'
  ],
  'High-Converting Funnels': [
    '#SalesFunnels',
    '#RussellBrunson',
    '#VSLMarketing',
    '#LeadGeneration',
    '#ConversionOptimization',
    '#DirectMarketing',
    '#OmniFunnel'
  ],
  'Video & Virality': [
    '#Shorts',
    '#TikTokBusiness',
    '#YouTubeMarketing',
    '#SnapchatSpotlight',
    '#DailymotionCreator',
    '#ReelsGrowth'
  ]
};

const DEFAULT_STORYBOARD: ShortsStoryboard = {
  title: '100% Foreign Ownership in Bahrain (35s Viral Short)',
  totalDurationSec: 35,
  targetPlatform: 'YouTube Shorts',
  soundtrackMood: 'Energetic Executive Synthwave / B2B Pulse',
  bRollSuggestions: [
    'Manama skyline with Bahrain World Trade Center dusk time-lapse',
    'Electronic Sijilat portal on modern laptop screen with green checkmarks',
    'Passport and CR Commercial Registration certificate close-up',
    'Ghazi Wazir speaking to international founders in executive conference room',
    'Smartphone screen tapping direct WhatsApp link'
  ],
  scenes: [
    {
      id: 'scene-1',
      title: '1. The Contrarian Hook',
      timing: '0:00 - 0:03',
      durationSec: 3,
      voiceover: 'Stop giving away 51% of your company to a silent local sponsor in the Gulf!',
      visualCue: 'Fast push-in zoom on Ghazi Wazir with red warning sticker and dynamic shake',
      captionHighlight: 'STOP GIVING 51%!'
    },
    {
      id: 'scene-2',
      title: '2. The Costly Trap',
      timing: '0:03 - 0:10',
      durationSec: 7,
      voiceover: 'Many international founders lose months to rejected Sijilat applications when ISIC codes, leases, or attestations are incomplete.',
      visualCue: 'Montage of Sijilat application checklists and document verification steps',
      captionHighlight: 'AVOID CR REJECTIONS'
    },
    {
      id: 'scene-3',
      title: '3. The Statutory Reality',
      timing: '0:10 - 0:20',
      durationSec: 10,
      voiceover: 'Here is the statutory framework: under Bahrain Commercial Law, foreign nationals can own 100% equity across most ISIC 4 commercial and consulting activities.',
      visualCue: 'Screen transitions to green glow with 100% Foreign Ownership badge and electronic Sijilat portal',
      captionHighlight: '100% FOREIGN OWNERSHIP'
    },
    {
      id: 'scene-4',
      title: '4. The Structured Filing',
      timing: '0:20 - 0:28',
      durationSec: 8,
      voiceover: 'At Bab Al-Khaleej, our private consultancy coordinates your Sijilat filing, attested documents, and investor residency steps transparently.',
      visualCue: 'Verified CR certificate reveal with Manama office backdrop',
      captionHighlight: 'COMPLIANT CR FILING'
    },
    {
      id: 'scene-5',
      title: '5. The High-Converting CTA',
      timing: '0:28 - 0:35',
      durationSec: 7,
      voiceover: 'Tap the link in bio right now to review our 7-step formation blueprint or book a private executive scoping session.',
      visualCue: 'Arrow pointing down to profile link and URL overlay: ghazi-wazir.vercel.app',
      captionHighlight: 'TAP LINK IN BIO'
    }
  ],
  voiceoverFull: 'Stop giving away 51% of your company to a silent local sponsor in the Gulf! Many international founders lose months to rejected Sijilat applications when ISIC codes, leases, or attestations are incomplete. Here is the statutory framework: under Bahrain Commercial Law, foreign nationals can own 100% equity across most ISIC 4 commercial and consulting activities. At Bab Al-Khaleej, our private consultancy coordinates your Sijilat filing, attested documents, and investor residency steps transparently. Tap the link in bio right now to review our 7-step formation blueprint or book a private executive scoping session.'
};

export function ContentStudio({ onNotify, standalone = false }: ContentStudioProps) {
  const [data, setData] = useState<ContentStudioResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [activeTab, setActiveTab] = useState<'create' | 'shorts' | 'youtube' | 'graphics' | 'hashtags' | 'queue' | 'autopilot'>('create');
  const [runningAutopilot, setRunningAutopilot] = useState(false);

  // Generator State
  const [topic, setTopic] = useState('');
  const [entity, setEntity] = useState<'Bab Al-Khaleej' | 'Back for Brand LLC' | 'Both'>('Bab Al-Khaleej');
  const [language, setLanguage] = useState<'en' | 'ar' | 'ur'>('en');
  const [tone, setTone] = useState('Executive Authority & High Conversion');
  const [funnelTarget, setFunnelTarget] = useState('/formation');
  const [generating, setGenerating] = useState(false);

  // Multi-Platform Preview Editor State
  const [selectedPreviewPlatform, setSelectedPreviewPlatform] = useState<SocialPlatform>('facebook');
  const [generatedDrafts, setGeneratedDrafts] = useState<Record<SocialPlatform, string>>({
    facebook: '',
    x: '',
    linkedin: '',
    meta: '',
    twitter: '',
    instagram: '',
    youtube: '',
    tiktok: '',
    snapchat: '',
    quora: '',
    dailymotion: '',
    wikipedia: '',
    google_business: '',
    blog: ''
  });

  const [selectedPlatforms, setSelectedPlatforms] = useState<SocialPlatform[]>([
    'facebook',
    'x',
    'linkedin',
    'meta',
    'twitter',
    'instagram',
    'youtube',
    'tiktok',
    'snapchat',
    'quora',
    'dailymotion',
    'wikipedia',
    'google_business',
    'blog'
  ]);
  const [savingPost, setSavingPost] = useState(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  // Hashtag Engine State
  const [selectedHashtags, setSelectedHashtags] = useState<string[]>([
    '#BahrainBusiness',
    '#BabAlKhaleej',
    '#GhaziWazir',
    '#GEO',
    '#AEO',
    '#AIAgents'
  ]);
  const [customTagInput, setCustomTagInput] = useState('');

  // Brand Graphic & Image Studio State (Upgraded with photographic backdrops, blur & color grading)
  const [graphicConfig, setGraphicConfig] = useState<GraphicDesignConfig>({
    headline: '100% FOREIGN OWNERSHIP IN BAHRAIN',
    subheadline: 'Official Sijilat Commercial Registration Blueprint | Documented Compliance',
    badge: 'BAB AL-KHALEEJ · MANAMA',
    ctaText: 'Book Formation Scoping',
    theme: 'gold_luxury',
    aspectRatio: '1:1',
    template: 'executive_spotlight',
    showPhoto: true,
    showWatermark: true,
    backgroundStyle: 'photo',
    authorTag: 'Ghazi Wazir | CEO Bab Al-Khaleej',
    stickerText: '100% FOREIGN OWNERSHIP',
    backgroundImage: '/images/bahrain_sijilat_documents.jpg',
    backgroundBlur: 0,
    backgroundOverlay: 0.56,
    colorGrading: 'gold_monolith',
    showLetterbox: false
  });
  const [aiImagePrompt, setAiImagePrompt] = useState('');

  // AI Shorts Video Studio State (Upgraded 9:16 simulator & After Effects motion engine)
  const [storyboard, setStoryboard] = useState<ShortsStoryboard>(DEFAULT_STORYBOARD);
  const [activeSceneIndex, setActiveSceneIndex] = useState<number>(0);
  const [isPlayingVideo, setIsPlayingVideo] = useState(false);
  const [videoPlaybackSec, setVideoPlaybackSec] = useState(0);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [showTeleprompter, setShowTeleprompter] = useState(false);
  const [teleprompterSpeed, setTeleprompterSpeed] = useState(1);
  const [teleprompterFontSize, setTeleprompterFontSize] = useState<'text-xl' | 'text-3xl' | 'text-5xl'>('text-3xl');

  // After Effects Motion Graphics & Video Backdrop Settings
  const [videoPresetId, setVideoPresetId] = useState<string>('bahrain_harbour');
  const [customBackdropUrl, setCustomBackdropUrl] = useState<string>('');
  const [videoOverlayOpacity, setVideoOverlayOpacity] = useState<number>(0.45);
  const [videoBackdropBlur, setVideoBackdropBlur] = useState<number>(0);
  const [videoColorGrading, setVideoColorGrading] = useState<'natural' | 'gold_monolith' | 'cyber_matrix' | 'high_contrast' | 'noir'>('gold_monolith');
  const [captionStyle, setCaptionStyle] = useState<'hormozi_bold' | 'cyber_neon' | 'beast_yellow' | 'executive_minimal'>('hormozi_bold');
  const [motionIntensity, setMotionIntensity] = useState<'cinematic_push' | 'dynamic_shake' | 'glitch_pulse' | 'smooth_drift'>('cinematic_push');
  const [showCinematicLetterbox, setShowCinematicLetterbox] = useState<boolean>(true);
  const [soundFXEnabled, setSoundFXEnabled] = useState<boolean>(true);
  const [particleEngineEnabled, setParticleEngineEnabled] = useState<boolean>(true);
  const [waveformVisualizerEnabled, setWaveformVisualizerEnabled] = useState<boolean>(true);
  const [chromaticGlitchEnabled, setChromaticGlitchEnabled] = useState<boolean>(true);
  const [sceneTransitionFlash, setSceneTransitionFlash] = useState<boolean>(false);

  // Queue Filters
  const [queueFilterPlatform, setQueueFilterPlatform] = useState<string>('all');
  const [queueFilterStatus, setQueueFilterStatus] = useState<string>('all');

  const svgCanvasRef = useRef<SVGSVGElement | null>(null);
  const teleprompterScrollRef = useRef<HTMLDivElement | null>(null);
  const particleCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const particleSimRef = useRef<ParticleSimulation | null>(null);

  // Free AI Image Generation API State
  const [generatingAiImage, setGeneratingAiImage] = useState(false);
  const [aiImageStyle, setAiImageStyle] = useState<'executive_luxury' | 'cyber_matrix' | 'bahrain_corporate' | 'studio_minimal'>('executive_luxury');
  const [aiImageAspect, setAiImageAspect] = useState<'1:1' | '16:9' | '9:16' | '4:5'>('1:1');
  const [aiImageEngine, setAiImageEngine] = useState<'auto_studio' | 'studio_curated' | 'openverse' | 'wikimedia' | 'pollinations' | 'gemini-nano-banana-2.1' | 'gemini-3.1-flash-lite-image'>('auto_studio');
  const [lastGeneratedImage, setLastGeneratedImage] = useState<GeneratedImageItem | null>(null);
  const [generatedImagesHistory, setGeneratedImagesHistory] = useState<GeneratedImageItem[]>([]);
  const [showImageHistoryDrawer, setShowImageHistoryDrawer] = useState(false);

  // Free Multi-API Stock Photos & Videos Search State (Openverse + Wikimedia Commons)
  const [stockQuery, setStockQuery] = useState('Manama Bahrain skyline');
  const [stockMediaType, setStockMediaType] = useState<'all' | 'image' | 'video'>('all');
  const [stockResults, setStockResults] = useState<StockMediaItem[]>([]);
  const [searchingStock, setSearchingStock] = useState(false);
  const [stockSourcesUsed, setStockSourcesUsed] = useState<string[]>([]);

  // Free Video Clips API State
  const [freeVideos, setFreeVideos] = useState<FreeVideoClip[]>([]);
  const [videoCategoryFilter, setVideoCategoryFilter] = useState<string>('All');
  const [loadingFreeVideos, setLoadingFreeVideos] = useState(false);
  const [showFreeVideosDrawer, setShowFreeVideosDrawer] = useState(false);

  // Video Rendering & MP4/WebM Export State
  const [renderingVideo, setRenderingVideo] = useState(false);
  const [renderProgress, setRenderProgress] = useState(0);
  const [renderStatus, setRenderStatus] = useState('');
  const [videoRenderRatio, setVideoRenderRatio] = useState<'9:16' | '16:9'>('9:16');

  // YouTube Viral Suite State (1280x720 High-CTR Thumbnails, SEO Chapters & Tags)
  const [ytThumbnailTitle, setYtThumbnailTitle] = useState('100% BAHRAIN OWNERSHIP?');
  const [ytThumbnailSubtitle, setYtThumbnailSubtitle] = useState('SIJILAT CR, MOIC COMPLIANCE & INVESTOR VISA BLUEPRINT');
  const [ytBadgeText, setYtBadgeText] = useState('2026 GUIDE');
  const [ytTheme, setYtTheme] = useState<'beast_yellow' | 'luxury_gold' | 'neon_matrix' | 'warning_red'>('beast_yellow');
  const [ytBackdropUrl, setYtBackdropUrl] = useState('/images/bahrain_harbour_shorts_1793617591962.jpg');
  const [ytVideoLength, setYtVideoLength] = useState('14:28');
  const [ytTitleSuggestions, setYtTitleSuggestions] = useState<string[]>([
    'How Foreign Founders Structure 100% Ownership in Bahrain (2026 Sijilat Guide)',
    'Bahrain Company Setup Explained: ISIC 4 Codes, Leases & NBR Compliance',
    'Bahrain vs Regional GCC Jurisdictions: Legal, VAT & DMTT Comparison (2026)',
    'Phase 1 vs Phase 2 Bahrain CR Registration: Step-by-Step Compliance Roadmap',
    '5 Document Mistakes Expats Make When Incorporating in Bahrain'
  ]);
  const [ytChapters, setYtChapters] = useState<string>(
    `00:00 - Understanding Foreign Equity Under Bahrain Law\n01:35 - SME Structure, 10% NBR VAT & 15% DMTT Thresholds\n04:12 - Phase 1 CR vs Phase 2 Active Licence (Sijilat)\n07:45 - Document Attestation & Municipality Clearance with Ghazi Wazir\n10:30 - Investor Residency, Golden Visa & NPRA Verification\n13:10 - Next Steps & Executive Scoping Session`
  );
  const [ytPinnedComment, setYtPinnedComment] = useState<string>(
    `DOWNLOAD THE 2026 BAHRAIN FORMATION BLUEPRINT:\nhttps://ghazi-wazir.vercel.app/formation\n\nNeed private advisory from Ghazi Ur Rehman & the Bab Al-Khaleej team? Book your 1-on-1 scoping session at https://ghazi-wazir.vercel.app/contact.\n\nAlways verify current statutory rules directly on sijilat.bh, moic.gov.bh, nbr.gov.bh, and npra.gov.bh.`
  );
  const [ytTags, setYtTags] = useState<string>(
    'Bahrain company formation, 100% foreign ownership Bahrain, Sijilat CR registration, Bab Al Khaleej, Ghazi Ur Rehman, NBR VAT Bahrain, Bahrain business setup, GCC market entry 2026, foreign direct investment Bahrain'
  );
  const ytCanvasRef = useRef<HTMLCanvasElement | null>(null);

  const handleSearchStockMedia = async (customQuery?: string, typeOverride?: 'all' | 'image' | 'video') => {
    const q = (customQuery ?? stockQuery).trim() || 'Manama Bahrain skyline';
    const targetType = typeOverride ?? stockMediaType;
    setSearchingStock(true);
    if (customQuery !== undefined) setStockQuery(customQuery);
    try {
      const res = await api.searchFreeMedia({ query: q, type: targetType, source: 'all' });
      if (res.success && Array.isArray(res.items)) {
        setStockResults(res.items);
        setStockSourcesUsed(res.sourcesUsed || []);
      }
    } catch (err: any) {
      if (onNotify) onNotify(err.message || 'Stock search failed.', 'error');
    } finally {
      setSearchingStock(false);
    }
  };

  const loadFreeVideos = async () => {
    setLoadingFreeVideos(true);
    try {
      const res = await api.getFreeVideos();
      if (res.videos && res.videos.length > 0) {
        setFreeVideos(res.videos);
      }
    } catch {
      // fallback handled gracefully
    } finally {
      setLoadingFreeVideos(false);
    }
  };

  const loadGeneratedImages = async () => {
    try {
      const res = await api.getGeneratedImages();
      if (res.images && res.images.length > 0) {
        setGeneratedImagesHistory(res.images);
        if (!lastGeneratedImage) {
          setLastGeneratedImage(res.images[0]);
        }
      }
    } catch {}
  };

  const handleGenerateFreeImage = async (customPrompt?: string) => {
    const targetPrompt = customPrompt || aiImagePrompt || topic || 'Bahrain Commercial Registration & AI Growth';
    setGeneratingAiImage(true);
    if (onNotify) {
      onNotify('Generating & verifying HD Studio Visual via Free Media Pipeline...', 'info');
    }
    try {
      playMotionSoundFX('whoosh');
      const res = await api.generateImage({
        prompt: targetPrompt,
        style: aiImageStyle,
        aspectRatio: aiImageAspect,
        entity: entity === 'Both' ? 'Executive Hub' : entity,
        engine: aiImageEngine
      });

      if (res.success && res.image) {
        setLastGeneratedImage(res.image);
        setGeneratedImagesHistory(prev => [res.image, ...prev.filter(x => x.id !== res.image.id)].slice(0, 40));
        setGraphicConfig(prev => ({
          ...prev,
          backgroundImage: res.image.url,
          backgroundStyle: 'photo',
          aspectRatio: (aiImageAspect === '16:9' ? '16:9' : aiImageAspect === '9:16' ? '9:16' : aiImageAspect === '4:5' ? '4:5' : '1:1') as any
        }));
        playMotionSoundFX('shimmer');
        if (onNotify) {
          onNotify(`✨ HD Visual ready (${res.image.engine})${res.image.note ? ` • ${res.image.note}` : ''}`, 'success');
        }
      }
    } catch (err: any) {
      if (onNotify) {
        onNotify(err.message || 'Image generation failed. Please try again.', 'error');
      }
    } finally {
      setGeneratingAiImage(false);
    }
  };

  const handleApplyImageToGraphic = (url: string) => {
    const safeUrl = toSafeCanvasMediaUrl(url);
    setGraphicConfig(prev => ({
      ...prev,
      backgroundImage: safeUrl,
      backgroundStyle: 'photo'
    }));
    playMotionSoundFX('click');
    if (onNotify) {
      onNotify('HD Visual applied to Post Graphic!', 'success');
    }
  };

  const handleApplyImageToVideo = (url: string) => {
    const safeUrl = toSafeCanvasMediaUrl(url);
    setCustomBackdropUrl(safeUrl);
    setVideoPresetId('custom');
    setStoryboard(prev => ({
      ...prev,
      customBackgroundUrl: safeUrl,
      videoPreset: 'custom',
      scenes: prev.scenes.map((s, idx) => idx === activeSceneIndex ? { ...s, backgroundImage: safeUrl } : s)
    }));
    playMotionSoundFX('click');
    if (onNotify) {
      onNotify(`HD Backdrop applied to Scene ${activeSceneIndex + 1}!`, 'success');
    }
  };

  const handleApplyImageToYoutube = (url: string) => {
    const safeUrl = toSafeCanvasMediaUrl(url);
    setYtBackdropUrl(safeUrl);
    playMotionSoundFX('click');
    if (onNotify) {
      onNotify('HD Backdrop applied to YouTube Thumbnail!', 'success');
    }
  };

  const handleSelectFreeVideo = (clip: { id: string; title?: string; videoUrl?: string; name?: string; fallbackPoster?: string; url?: string }) => {
    setVideoPresetId(clip.id);
    const chosenUrl = toSafeCanvasMediaUrl(clip.videoUrl || clip.url || '');
    setCustomBackdropUrl(chosenUrl);
    setStoryboard(prev => ({
      ...prev,
      customBackgroundUrl: chosenUrl,
      videoPreset: 'custom',
      scenes: prev.scenes.map((s, idx) => idx === activeSceneIndex ? { ...s, backgroundImage: chosenUrl } : s)
    }));
    playMotionSoundFX('whoosh');
    if (onNotify) {
      onNotify(`HD backdrop loaded for Scene ${activeSceneIndex + 1}: ${clip.title || clip.name}`, 'success');
    }
  };

  const fetchStudioData = async (manual = false) => {
    if (manual) setRefreshing(true);
    try {
      const res = await api.getContentStudio();
      setData(res);
      if (manual && onNotify) {
        onNotify('Content Studio queue & metrics refreshed.', 'success');
      }
    } catch (err: any) {
      if (onNotify) {
        onNotify(err.message || 'Failed to load content studio data.', 'error');
      }
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchStudioData();
    loadFreeVideos();
    loadGeneratedImages();
  }, []);

  // Update AI image prompt dynamically when topic or brand changes (strictly photographic scene prompts, zero garbled AI text)
  useEffect(() => {
    const currentTopic = topic.trim() || 'Bahrain Corporate Formation & AI Growth';
    if (graphicConfig.theme === 'gold_luxury') {
      setAiImagePrompt(
        `Editorial Leica architectural photograph in Manama, Bahrain visualizing "${currentTopic}". Dark walnut executive environment, warm brushed brass and travertine accents, panoramic view of Bahrain Financial Harbour skyline at golden hour, crisp natural depth of field, zero text, zero letters, no watermark.`
      );
    } else if (graphicConfig.theme === 'cyber_azure') {
      setAiImagePrompt(
        `Clean architectural executive technology photograph representing "${currentTopic}". Minimalist dark anodized workspace overlooking evening financial towers, cool slate glass reflections and warm task light, ultra sharp editorial style, zero neon clutter, zero text, no watermark.`
      );
    } else {
      setAiImagePrompt(
        `Luxury GCC corporate advisory photography symbolizing "${currentTopic}". Tailor-made dark slate conference suite overlooking illuminated twin Manama waterfront towers at twilight, warm amber architectural rim lighting, documentary luxury realism, zero text, no watermark.`
      );
    }
  }, [topic, graphicConfig.theme, graphicConfig.aspectRatio, graphicConfig.template]);

  // Animated Shorts Video Playback Timer
  useEffect(() => {
    let interval: any = null;
    if (isPlayingVideo) {
      interval = setInterval(() => {
        setVideoPlaybackSec(prev => {
          const next = prev + 1;
          if (next >= storyboard.totalDurationSec) {
            setIsPlayingVideo(false);
            return 0;
          }

          // Compute active scene based on accumulated timing
          let runningTime = 0;
          for (let i = 0; i < storyboard.scenes.length; i++) {
            runningTime += storyboard.scenes[i].durationSec;
            if (next <= runningTime) {
              setActiveSceneIndex(i);
              break;
            }
          }
          return next;
        });
      }, 1000);
    } else {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isPlayingVideo, storyboard]);

  // Teleprompter Auto-Scroll Effect
  useEffect(() => {
    let scrollTimer: any = null;
    if (showTeleprompter && teleprompterScrollRef.current) {
      scrollTimer = setInterval(() => {
        if (teleprompterScrollRef.current) {
          teleprompterScrollRef.current.scrollTop += 1.5 * teleprompterSpeed;
        }
      }, 30);
    }
    return () => clearInterval(scrollTimer);
  }, [showTeleprompter, teleprompterSpeed]);

  // Particle Simulation Engine (Trapcode Particular effect)
  useEffect(() => {
    if (activeTab === 'shorts' && particleCanvasRef.current && particleEngineEnabled) {
      if (!particleSimRef.current) {
        particleSimRef.current = new ParticleSimulation(particleCanvasRef.current);
      }
      particleSimRef.current.resize(310, 580);
      particleSimRef.current.start();
    } else if (particleSimRef.current) {
      particleSimRef.current.stop();
    }
    return () => {
      if (particleSimRef.current) {
        particleSimRef.current.stop();
      }
    };
  }, [particleEngineEnabled, activeTab]);

  // Scene Transition VFX & Sound FX Trigger
  useEffect(() => {
    if (soundFXEnabled && isPlayingVideo) {
      if (activeSceneIndex === 0) {
        playMotionSoundFX('impact');
      } else {
        playMotionSoundFX('whoosh');
      }
    }
    setSceneTransitionFlash(true);
    const timer = setTimeout(() => setSceneTransitionFlash(false), 240);
    return () => clearTimeout(timer);
  }, [activeSceneIndex, soundFXEnabled, isPlayingVideo]);

  // Draw YouTube Thumbnail Canvas Preview (1280x720)
  useEffect(() => {
    if (activeTab !== 'youtube' || !ytCanvasRef.current) return;
    const canvas = ytCanvasRef.current;
    canvas.width = 1280;
    canvas.height = 720;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const render = (useFallbackBg: boolean) => {
      if (useFallbackBg) {
        const grad = ctx.createLinearGradient(0, 0, 1280, 720);
        grad.addColorStop(0, '#050811');
        grad.addColorStop(0.5, '#0d1527');
        grad.addColorStop(1, '#05070a');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, 1280, 720);
      }

      // Contrast scrim overlay (translucent so backdrop photo shines cleanly)
      const scrim = ctx.createLinearGradient(0, 0, 1280, 0);
      scrim.addColorStop(0, 'rgba(5, 8, 17, 0.88)');
      scrim.addColorStop(0.55, 'rgba(5, 8, 17, 0.50)');
      scrim.addColorStop(1, 'rgba(5, 8, 17, 0.35)');
      ctx.fillStyle = scrim;
      ctx.fillRect(0, 0, 1280, 720);

      // Border glow
      ctx.strokeStyle = ytTheme === 'beast_yellow' ? '#facc15' : ytTheme === 'luxury_gold' ? '#d4af37' : ytTheme === 'warning_red' ? '#ef4444' : '#38bdf8';
      ctx.lineWidth = 8;
      ctx.strokeRect(4, 4, 1280 - 8, 720 - 8);

      // Urgent Badge Pill
      if (ytBadgeText) {
        ctx.save();
        ctx.translate(60, 55);
        ctx.rotate(-0.03);
        ctx.font = '900 32px sans-serif';
        const bText = ytBadgeText.toUpperCase();
        const bW = ctx.measureText(bText).width + 36;
        ctx.fillStyle = ytTheme === 'warning_red' ? '#ef4444' : ytTheme === 'beast_yellow' ? '#eab308' : '#d4af37';
        ctx.beginPath();
        ctx.roundRect(0, 0, bW, 54, 12);
        ctx.fill();
        ctx.fillStyle = ytTheme === 'warning_red' ? '#ffffff' : '#050811';
        ctx.fillText(bText, 18, 38);
        ctx.restore();
      }

      // Massive Shock Title with 14px outer black stroke
      ctx.font = '900 84px Impact, "Arial Black", sans-serif';
      ctx.textAlign = 'left';

      const titleWords = ytThumbnailTitle.toUpperCase().split(' ');
      const titleLines: string[] = [];
      let curLine = '';
      for (const tw of titleWords) {
        const testT = curLine ? `${curLine} ${tw}` : tw;
        if (ctx.measureText(testT).width > 860) {
          if (curLine) titleLines.push(curLine);
          curLine = tw;
        } else {
          curLine = testT;
        }
      }
      if (curLine) titleLines.push(curLine);

      let textY = 220;
      for (let idx = 0; idx < titleLines.length; idx++) {
        const line = titleLines[idx];
        ctx.strokeStyle = '#000000';
        ctx.lineWidth = 14;
        ctx.strokeText(line, 60, textY);

        ctx.fillStyle = idx === 0
          ? (ytTheme === 'beast_yellow' ? '#facc15' : ytTheme === 'warning_red' ? '#f87171' : ytTheme === 'luxury_gold' ? '#fef08a' : '#38bdf8')
          : '#ffffff';
        ctx.fillText(line, 60, textY);
        textY += 95;
      }

      // Subtitle Banner
      if (ytThumbnailSubtitle) {
        ctx.font = '900 28px sans-serif';
        const subW = ctx.measureText(ytThumbnailSubtitle.toUpperCase()).width + 40;
        ctx.fillStyle = 'rgba(0, 0, 0, 0.85)';
        ctx.beginPath();
        ctx.roundRect(60, textY - 10, Math.min(1280 - 120, subW), 50, 8);
        ctx.fill();
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 1.5;
        ctx.stroke();

        ctx.fillStyle = '#ffffff';
        ctx.fillText(ytThumbnailSubtitle.toUpperCase(), 80, textY + 26);
      }

      // Watermark
      ctx.font = 'bold 24px sans-serif';
      ctx.fillStyle = '#e2e8f0';
      ctx.fillText('Ghazi Wazir • Bab Al-Khaleej / Back for Brand', 60, 720 - 50);

      // Duration Overlay Badge
      ctx.fillStyle = 'rgba(0, 0, 0, 0.85)';
      ctx.beginPath();
      ctx.roundRect(1280 - 140, 720 - 70, 95, 36, 6);
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 18px monospace';
      ctx.fillText(ytVideoLength || '14:28', 1280 - 125, 720 - 46);
    };

    if (ytBackdropUrl) {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => {
        const scale = Math.max(1280 / img.naturalWidth, 720 / img.naturalHeight);
        const dw = img.naturalWidth * scale;
        const dh = img.naturalHeight * scale;
        ctx.drawImage(img, (1280 - dw) / 2, (720 - dh) / 2, dw, dh);
        render(false);
      };
      img.onerror = () => {
        render(true);
      };
      img.src = toSafeCanvasMediaUrl(ytBackdropUrl);
    } else {
      render(true);
    }
  }, [activeTab, ytThumbnailTitle, ytThumbnailSubtitle, ytBadgeText, ytTheme, ytBackdropUrl, ytVideoLength]);

  const handleGenerateAutopilot = async (customTopic?: string) => {
    const promptTopic = (customTopic || topic).trim();
    if (!promptTopic) {
      if (onNotify) onNotify('Please enter a topic or select one of the suggested campaigns.', 'error');
      return;
    }

    if (customTopic) setTopic(customTopic);
    setGenerating(true);

    try {
      const res = await api.generateContentAutopilot({
        topic: promptTopic,
        entity,
        language,
        funnelSlug: funnelTarget,
        tone
      });

      if (res.success && res.content) {
        setGeneratedDrafts({
          facebook: res.content.facebook || res.content.meta || '',
          x: res.content.x || res.content.twitter || '',
          linkedin: res.content.linkedin || '',
          meta: res.content.meta || '',
          twitter: res.content.twitter || '',
          instagram: res.content.instagram || '',
          youtube: res.content.youtube || '',
          tiktok: res.content.tiktok || '',
          snapchat: res.content.snapchat || '',
          quora: res.content.quora || '',
          dailymotion: res.content.dailymotion || '',
          wikipedia: res.content.wikipedia || '',
          google_business: res.content.google_business || '',
          blog: res.content.blog || ''
        });

        if (res.hashtags && Array.isArray(res.hashtags)) {
          setSelectedHashtags(res.hashtags);
        }

        if (res.graphicPrompt) {
          setAiImagePrompt(res.graphicPrompt);
        }

        if (res.storyboard) {
          setStoryboard(res.storyboard);
        } else {
          // Re-generate local customized storyboard
          setStoryboard({
            ...DEFAULT_STORYBOARD,
            title: `${promptTopic} (35s Viral Short)`,
            scenes: [
              {
                id: 'scene-1',
                title: '1. The Contrarian Hook',
                timing: '0:00 - 0:03',
                durationSec: 3,
                voiceover: `Stop making this costly mistake with ${promptTopic.slice(0, 40)}!`,
                visualCue: 'Fast push-in zoom on Ghazi Wazir with high-impact alert text',
                captionHighlight: 'STOP THIS MISTAKE!'
              },
              {
                id: 'scene-2',
                title: '2. The Hidden Bottleneck',
                timing: '0:03 - 0:10',
                durationSec: 7,
                voiceover: `Most founders lose weeks to preventable filing returns when ISIC activities, leases, or attestations are incomplete.`,
                visualCue: 'Checklist of ministry filing readiness and document attestation checks',
                captionHighlight: 'FILING READINESS'
              },
              {
                id: 'scene-3',
                title: '3. The Statutory Reality',
                timing: '0:10 - 0:20',
                durationSec: 10,
                voiceover: `Under Bahrain commercial regulations, foreign investors can own 100% of qualifying entities while planning clearly for 10% NBR VAT thresholds and compliance.`,
                visualCue: 'Green glow transition with verified corporate seal and electronic certificate',
                captionHighlight: '100% EQUITY • COMPLIANT'
              },
              {
                id: 'scene-4',
                title: '4. The Coordinated Execution',
                timing: '0:20 - 0:28',
                durationSec: 8,
                voiceover: `At ${entity}, our private advisory team coordinates documentation, tracking, and operational workflows end-to-end.`,
                visualCue: 'Verified commercial registration and Manama skyline office reveal',
                captionHighlight: 'STRUCTURED FILING'
              },
              {
                id: 'scene-5',
                title: '5. The Action Call',
                timing: '0:28 - 0:35',
                durationSec: 7,
                voiceover: `Tap the link in bio to review our 2026 compliance blueprint or schedule an executive scoping consultation.`,
                visualCue: 'Animated arrow pointing down to link with website URL: ghazi-wazir.vercel.app',
                captionHighlight: 'TAP LINK IN BIO'
              }
            ]
          });
        }

        // Update graphic canvas, template, theme & verified topic-matched backdrop automatically
        const domainDesign = matchDomainDesignToTopic(promptTopic, entity === 'Both' ? undefined : entity);
        setGraphicConfig(prev => ({
          ...prev,
          headline: promptTopic.toUpperCase().slice(0, 72),
          subheadline: `${entity === 'Both' ? 'Bab Al-Khaleej & Back for Brand' : entity} · Compliant Bahrain & GCC Execution Blueprint`,
          badge: domainDesign.badge,
          stickerText: domainDesign.stickerText,
          ctaText: domainDesign.ctaText,
          theme: domainDesign.theme,
          template: domainDesign.template,
          authorTag: domainDesign.authorTag,
          backgroundImage: domainDesign.backdropUrl,
          backgroundStyle: 'photo'
        }));
        setYtBackdropUrl(domainDesign.backdropUrl);
        setCustomBackdropUrl(domainDesign.backdropUrl);

        if (onNotify) {
          onNotify(`AI Autopilot crafted copy, matched "${domainDesign.backdropLabel}", and configured design template (${res.mode})!`, 'success');
        }
      }
    } catch (err: any) {
      if (onNotify) onNotify(err.message || 'AI Generation failed.', 'error');
    } finally {
      setGenerating(false);
    }
  };

  const handleSaveToQueue = async (status: 'DRAFT' | 'SCHEDULED' | 'PUBLISHED') => {
    if (!topic.trim()) {
      if (onNotify) onNotify('Please provide a campaign topic.', 'error');
      return;
    }

    setSavingPost(true);
    try {
      const res = await api.createContentPost({
        topic,
        entity: entity === 'Both' ? 'Executive Hub' : entity,
        platforms: selectedPlatforms,
        content: generatedDrafts,
        status,
        funnelTarget,
        scheduledFor: Date.now() + 86400000
      });

      if (res.success) {
        if (onNotify) {
          onNotify(
            status === 'PUBLISHED'
              ? 'Post dispatched across all selected platforms!'
              : `Post successfully saved as ${status} in Autopilot queue.`,
            'success'
          );
        }
        await fetchStudioData();
        setActiveTab('queue');
      }
    } catch (err: any) {
      if (onNotify) onNotify(err.message || 'Failed to save post.', 'error');
    } finally {
      setSavingPost(false);
    }
  };

  const handlePublishNow = async (id: string) => {
    try {
      const res = await api.publishContentPost(id);
      if (res.success) {
        if (onNotify) onNotify(res.message, 'success');
        await fetchStudioData();
      }
    } catch (err: any) {
      if (onNotify) onNotify(err.message || 'Failed to publish post.', 'error');
    }
  };

  const handleDeletePost = async (id: string) => {
    try {
      const res = await api.deleteContentPost(id);
      if (res.success) {
        if (onNotify) onNotify('Post removed from queue.', 'info');
        await fetchStudioData();
      }
    } catch (err: any) {
      if (onNotify) onNotify(err.message || 'Failed to delete post.', 'error');
    }
  };

  const handleToggleAutopilot = async (enabled: boolean, frequency?: string, autoPublish?: boolean) => {
    try {
      const res = await api.toggleContentAutopilot({ enabled, frequency, autoPublish });
      if (res.success) {
        if (onNotify) {
          onNotify(
            enabled ? 'Autopilot 24/7 activated! Syndicating automatically.' : 'Autopilot paused.',
            enabled ? 'success' : 'info'
          );
        }
        await fetchStudioData();
      }
    } catch (err: any) {
      if (onNotify) onNotify(err.message || 'Failed to update autopilot.', 'error');
    }
  };

  const handleRunAutopilotCycle = async () => {
    setRunningAutopilot(true);
    playMotionSoundFX('whoosh');
    if (onNotify) onNotify('⚡ Executing AI Autopilot Cycle: Generating 1 Branded Graphic Post + 1 Video Shorts...', 'info');
    try {
      const res = await api.runAutopilotCycle(true);
      if (res.success) {
        playMotionSoundFX('shimmer');
        if (onNotify) {
          onNotify(res.message || '⚡ Autopilot cycle complete: 1 Graphic Post & 1 Video Shorts created and published!', 'success');
        }
        await fetchStudioData(true);
        setActiveTab('queue');
      }
    } catch (err: any) {
      if (onNotify) onNotify(err.message || 'Autopilot cycle failed.', 'error');
    } finally {
      setRunningAutopilot(false);
    }
  };

  const handleCopy = (text: string, key: string) => {
    if (!text) return;
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2500);
    if (onNotify) onNotify(`Copied to clipboard!`, 'success');
  };

  const togglePlatform = (p: SocialPlatform) => {
    setSelectedPlatforms(prev =>
      prev.includes(p) ? prev.filter(x => x !== p) : [...prev, p]
    );
  };

  // Hashtag Operations
  const toggleHashtag = (tag: string) => {
    setSelectedHashtags(prev =>
      prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]
    );
  };

  const addCustomTag = () => {
    if (!customTagInput.trim()) return;
    let formatted = customTagInput.trim();
    if (!formatted.startsWith('#')) formatted = '#' + formatted;
    formatted = formatted.replace(/\s+/g, '');
    if (!selectedHashtags.includes(formatted)) {
      setSelectedHashtags(prev => [...prev, formatted]);
    }
    setCustomTagInput('');
  };

  const insertTagsIntoCurrentDraft = () => {
    const tagsString = '\n\n' + selectedHashtags.join(' ');
    setGeneratedDrafts(prev => ({
      ...prev,
      [selectedPreviewPlatform]: (prev[selectedPreviewPlatform] || '') + tagsString
    }));
    if (onNotify) onNotify(`Appended ${selectedHashtags.length} hashtags to ${ALL_PLATFORM_CONFIG[selectedPreviewPlatform].name}!`, 'success');
  };

  // Graphic Download Handlers
  const downloadSVG = () => {
    if (!svgCanvasRef.current) return;
    const svgData = new XMLSerializer().serializeToString(svgCanvasRef.current);
    const blob = new Blob([svgData], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `brand-graphic-${graphicConfig.template}-${graphicConfig.aspectRatio.replace(':', 'x')}.svg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    if (onNotify) onNotify('Downloaded Vector SVG graphic file!', 'success');
  };

  const downloadPNG = () => {
    let w = 1080;
    let h = 1080;
    if (graphicConfig.aspectRatio === '9:16') {
      w = 1080;
      h = 1920;
    } else if (graphicConfig.aspectRatio === '16:9') {
      w = 1920;
      h = 1080;
    } else if (graphicConfig.aspectRatio === '1.91:1') {
      w = 1200;
      h = 628;
    }

    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const loadOptionalImage = (src?: string): Promise<HTMLImageElement | null> =>
      new Promise(resolve => {
        if (!src || src === 'canvas_loop') return resolve(null);
        const img = new Image();
        img.crossOrigin = 'anonymous';
        img.onload = () => resolve(img);
        img.onerror = () => resolve(null);
        img.src = toSafeCanvasMediaUrl(src);
      });

    Promise.all([
      loadOptionalImage(graphicConfig.backgroundImage),
      graphicConfig.showPhoto ? loadOptionalImage('/ghazi-wazir-photo.jpg') : Promise.resolve(null)
    ]).then(([bgImg, portraitImg]) => {
      const isCompactBanner = h < 700;
      const isAzure = graphicConfig.theme === 'cyber_azure';
      const isSovereign = graphicConfig.theme === 'executive_sovereign';
      const accentPrimary = isAzure ? '#38bdf8' : '#d4af37';
      const accentLight = isAzure ? '#e0f2fe' : '#fef08a';
      const tpl = graphicConfig.template;

      // 1. Background image OR editorial fallback gradient
      if (bgImg) {
        const scale = Math.max(w / bgImg.naturalWidth, h / bgImg.naturalHeight);
        const dw = bgImg.naturalWidth * scale;
        const dh = bgImg.naturalHeight * scale;
        ctx.drawImage(bgImg, (w - dw) / 2, (h - dh) / 2, dw, dh);
      } else {
        const grad = ctx.createLinearGradient(0, 0, w, h);
        grad.addColorStop(0, '#070b14');
        grad.addColorStop(0.55, isAzure ? '#0f172a' : '#141824');
        grad.addColorStop(1, '#04070d');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);
      }

      // 2. Template-Aware Scrim (preserves right-side / architectural depth while ensuring AAA text legibility)
      const overlayAlpha = graphicConfig.backgroundOverlay ?? 0.56;
      if (tpl === 'executive_spotlight' || tpl === 'carousel_slide') {
        const dirScrim = ctx.createLinearGradient(0, 0, w, 0);
        dirScrim.addColorStop(0, `rgba(7, 11, 20, ${Math.min(0.94, overlayAlpha + 0.34)})`);
        dirScrim.addColorStop(0.58, `rgba(7, 11, 20, ${Math.min(0.84, overlayAlpha + 0.14)})`);
        dirScrim.addColorStop(1, `rgba(7, 11, 20, ${Math.max(0.24, overlayAlpha - 0.18)})`);
        ctx.fillStyle = dirScrim;
        ctx.fillRect(0, 0, w, h);
      } else if (tpl === 'contrarian_quote') {
        const radScrim = ctx.createRadialGradient(w / 2, h * 0.45, w * 0.08, w / 2, h * 0.5, Math.max(w, h) * 0.72);
        radScrim.addColorStop(0, `rgba(7, 11, 20, ${Math.min(0.9, overlayAlpha + 0.28)})`);
        radScrim.addColorStop(1, `rgba(4, 7, 13, ${Math.min(0.95, overlayAlpha + 0.35)})`);
        ctx.fillStyle = radScrim;
        ctx.fillRect(0, 0, w, h);
      } else {
        const vScrim = ctx.createLinearGradient(0, 0, 0, h);
        vScrim.addColorStop(0, `rgba(7, 11, 20, ${Math.min(0.88, overlayAlpha + 0.22)})`);
        vScrim.addColorStop(0.5, `rgba(7, 11, 20, ${Math.max(0.42, overlayAlpha + 0.05)})`);
        vScrim.addColorStop(1, `rgba(4, 7, 13, ${Math.min(0.94, overlayAlpha + 0.32)})`);
        ctx.fillStyle = vScrim;
        ctx.fillRect(0, 0, w, h);
      }

      // 3. Structural Grid & Perimeter Frame
      if (tpl === 'data_matrix') {
        ctx.save();
        ctx.strokeStyle = isAzure ? 'rgba(56, 189, 248, 0.12)' : 'rgba(212, 175, 55, 0.11)';
        ctx.lineWidth = 1;
        for (let gx = 48; gx < w; gx += 64) {
          ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, h); ctx.stroke();
        }
        for (let gy = 48; gy < h; gy += 64) {
          ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(w, gy); ctx.stroke();
        }
        ctx.restore();
      }

      const pad = isCompactBanner ? 24 : 36;
      ctx.strokeStyle = isAzure ? 'rgba(56,189,248,0.45)' : isSovereign ? 'rgba(192,132,252,0.45)' : 'rgba(212,175,55,0.52)';
      ctx.lineWidth = tpl === 'statutory_gazette' ? 4 : 2;
      ctx.strokeRect(pad, pad, w - pad * 2, h - pad * 2);
      if (tpl === 'statutory_gazette') {
        ctx.lineWidth = 1.25;
        ctx.strokeStyle = 'rgba(212,175,55,0.32)';
        ctx.strokeRect(pad + 12, pad + 12, w - (pad + 12) * 2, h - (pad + 12) * 2);
      }

      // 4. Template-Specific Header & Content Layout
      const headlineSize = isCompactBanner ? 44 : h > 1300 ? 72 : w >= 1900 ? 74 : 58;
      const isCenteredTpl = tpl === 'statutory_gazette' || tpl === 'contrarian_quote';
      const leftX = pad + 44;

      // Top Header Badge / Slide Marker
      const badgeLabel = (graphicConfig.badge || 'BAB AL-KHALEEJ').toUpperCase();
      ctx.font = `700 ${isCompactBanner ? 16 : 20}px sans-serif`;
      const badgeW = Math.min(w - 160, ctx.measureText(badgeLabel).width + 48);

      if (isCenteredTpl) {
        const bx = w / 2 - badgeW / 2;
        const by = pad + (isCompactBanner ? 24 : 46);
        ctx.fillStyle = 'rgba(9, 13, 22, 0.85)';
        ctx.beginPath();
        ctx.roundRect(bx, by, badgeW, 42, 4);
        ctx.fill();
        ctx.strokeStyle = accentPrimary;
        ctx.lineWidth = 1.5;
        ctx.stroke();
        ctx.fillStyle = accentLight;
        ctx.textAlign = 'center';
        ctx.fillText(badgeLabel, w / 2, by + 28);
      } else {
        const by = pad + (isCompactBanner ? 24 : 42);
        if (tpl === 'carousel_slide') {
          ctx.fillStyle = accentPrimary;
          ctx.beginPath();
          ctx.roundRect(leftX, by, 148, 42, 6);
          ctx.fill();
          ctx.fillStyle = '#070b14';
          ctx.textAlign = 'center';
          ctx.font = '900 18px monospace';
          ctx.fillText('SLIDE 01/05', leftX + 74, by + 27);

          ctx.font = `700 ${isCompactBanner ? 15 : 18}px sans-serif`;
          ctx.fillStyle = '#e2e8f0';
          ctx.textAlign = 'right';
          ctx.fillText(badgeLabel, w - leftX, by + 27);
        } else {
          ctx.fillStyle = 'rgba(9, 13, 22, 0.82)';
          ctx.beginPath();
          ctx.roundRect(leftX, by, badgeW, 40, 6);
          ctx.fill();
          ctx.strokeStyle = accentPrimary;
          ctx.lineWidth = 1.5;
          ctx.stroke();
          ctx.fillStyle = accentLight;
          ctx.textAlign = 'left';
          ctx.fillText(badgeLabel, leftX + 20, by + 27);
        }
      }

      // Statutory dark inner plaque for extra crispness
      if (tpl === 'statutory_gazette' && !isCompactBanner) {
        ctx.fillStyle = 'rgba(7, 11, 20, 0.68)';
        ctx.beginPath();
        ctx.roundRect(pad + 56, h * 0.19, w - (pad + 56) * 2, h * 0.56, 8);
        ctx.fill();
        ctx.strokeStyle = 'rgba(212, 175, 55, 0.25)';
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      // Sticker Pill (positioned cleanly without overlapping text)
      if (graphicConfig.stickerText && !isCompactBanner && tpl !== 'contrarian_quote') {
        const sy = pad + 106;
        ctx.font = '800 17px sans-serif';
        const stText = graphicConfig.stickerText.toUpperCase();
        const stW = Math.min(w - 160, ctx.measureText(stText).width + 32);
        const sx = isCenteredTpl ? w / 2 - stW / 2 : leftX;
        ctx.fillStyle = isAzure ? 'rgba(56, 189, 248, 0.16)' : 'rgba(212, 175, 55, 0.16)';
        ctx.beginPath();
        ctx.roundRect(sx, sy, stW, 34, 6);
        ctx.fill();
        ctx.strokeStyle = accentPrimary;
        ctx.lineWidth = 1;
        ctx.stroke();
        ctx.fillStyle = accentLight;
        ctx.textAlign = 'center';
        ctx.fillText(stText, sx + stW / 2, sy + 23);
      }

      // Oversized Quote Mark for Contrarian Quote
      if (tpl === 'contrarian_quote') {
        ctx.font = `900 ${isCompactBanner ? 110 : 170}px Georgia, serif`;
        ctx.fillStyle = isAzure ? 'rgba(56,189,248,0.22)' : 'rgba(212,175,55,0.24)';
        ctx.textAlign = 'center';
        ctx.fillText('“', w / 2, h * 0.31);
      }

      // Headline Multi-Line Word Wrapping
      ctx.font = tpl === 'statutory_gazette' ? `700 ${headlineSize}px Georgia, serif` : `900 ${headlineSize}px sans-serif`;
      const maxTextW = isCenteredTpl ? w - 210 : (graphicConfig.showPhoto && w >= 1200 ? w - 420 : w - 180);
      const hWords = (graphicConfig.headline || 'CORPORATE ADVISORY').toUpperCase().split(/\s+/);
      const hLines: string[] = [];
      let hCurr = '';
      for (const word of hWords) {
        const test = hCurr ? `${hCurr} ${word}` : word;
        if (ctx.measureText(test).width > maxTextW && hCurr) {
          hLines.push(hCurr);
          hCurr = word;
          if (hLines.length >= 4) break;
        } else {
          hCurr = test;
        }
      }
      if (hLines.length < 4 && hCurr) hLines.push(hCurr);

      const lineH = headlineSize * 1.15;
      let cursorY = tpl === 'statutory_gazette' ? h * 0.34 : tpl === 'contrarian_quote' ? h * 0.40 : isCompactBanner ? h * 0.34 : h * 0.31;
      const textX = isCenteredTpl ? w / 2 : leftX;
      ctx.textAlign = isCenteredTpl ? 'center' : 'left';

      // Vertical editorial accent bar on Spotlight / Carousel
      if (!isCenteredTpl && (tpl === 'executive_spotlight' || tpl === 'carousel_slide')) {
        ctx.fillStyle = accentPrimary;
        ctx.fillRect(leftX - 18, cursorY - headlineSize * 0.85, 5, hLines.length * lineH + 14);
      }

      for (const line of hLines) {
        ctx.shadowColor = 'rgba(0, 0, 0, 0.72)';
        ctx.shadowBlur = 14;
        ctx.fillStyle = '#ffffff';
        ctx.fillText(line, textX, cursorY);
        ctx.shadowBlur = 0;
        cursorY += lineH;
      }

      // Gold / Azure Accent Rule beneath Headline
      if (tpl === 'statutory_gazette' || tpl === 'contrarian_quote') {
        ctx.fillStyle = accentPrimary;
        ctx.fillRect(w / 2 - 70, cursorY - headlineSize * 0.3, 140, 3);
        cursorY += 26;
      } else {
        cursorY += 12;
      }

      // Wrapped Subheadline
      if (graphicConfig.subheadline) {
        const subSize = isCompactBanner ? 20 : 27;
        ctx.font = `500 ${subSize}px sans-serif`;
        ctx.fillStyle = '#cbd5e1';
        const subWords = graphicConfig.subheadline.split(/\s+/);
        let subLine = '';
        let subLinesCount = 0;
        for (const sw of subWords) {
          const testSub = subLine ? `${subLine} ${sw}` : sw;
          if (ctx.measureText(testSub).width > maxTextW && subLine) {
            ctx.fillText(subLine, textX, cursorY);
            cursorY += subSize * 1.38;
            subLine = sw;
            subLinesCount++;
            if (subLinesCount >= 3) break;
          } else {
            subLine = testSub;
          }
        }
        if (subLinesCount < 3 && subLine) {
          ctx.fillText(subLine, textX, cursorY);
          cursorY += subSize * 1.4;
        }
      }

      // Data Matrix / Carousel Structured Insight Cards
      if (!isCompactBanner && (tpl === 'data_matrix' || tpl === 'carousel_slide') && cursorY < h - 250) {
        const cardY = Math.max(cursorY + 22, h * 0.57);
        const cardW = (w - leftX * 2 - 24) / 2;
        const cardH = tpl === 'carousel_slide' ? 116 : 108;
        const panels = tpl === 'data_matrix'
          ? [
              { k: 'JURISDICTION / MODEL', v: graphicConfig.theme === 'cyber_azure' ? 'GEO · AEO · AI Automation' : '100% Foreign Ownership' },
              { k: 'COMPLIANCE STANDARD', v: 'MOIC · Sijilat · NBR Ready' }
            ]
          : [
              { k: '01 · STATUTORY SCOPE', v: 'Verified Activity & Governance Check' },
              { k: '02 · EXECUTION SPEED', v: 'Coordinated Filing & Operations' }
            ];

        panels.forEach((panel, idx) => {
          const px = leftX + idx * (cardW + 24);
          ctx.fillStyle = 'rgba(15, 23, 42, 0.82)';
          ctx.beginPath();
          ctx.roundRect(px, cardY, cardW, cardH, 10);
          ctx.fill();
          ctx.strokeStyle = isAzure ? 'rgba(56,189,248,0.35)' : 'rgba(212,175,55,0.35)';
          ctx.lineWidth = 1.5;
          ctx.stroke();

          ctx.textAlign = 'left';
          ctx.font = '700 15px monospace';
          ctx.fillStyle = accentPrimary;
          ctx.fillText(panel.k, px + 22, cardY + 38);

          ctx.font = '700 22px sans-serif';
          ctx.fillStyle = '#f8fafc';
          ctx.fillText(panel.v, px + 22, cardY + 78);
        });
      }

      // 5. CEO Portrait Medallion (actually drawn on PNG export now!)
      const footerY = h - (isCompactBanner ? 74 : 118);
      if (portraitImg && graphicConfig.showPhoto && !isCompactBanner && !isCenteredTpl) {
        const pSize = 112;
        const px = w - pad - pSize - 38;
        const py = footerY - pSize - 18;
        ctx.save();
        ctx.beginPath();
        ctx.arc(px + pSize / 2, py + pSize / 2, pSize / 2, 0, Math.PI * 2);
        ctx.closePath();
        ctx.clip();
        ctx.drawImage(portraitImg, px, py, pSize, pSize);
        ctx.restore();

        ctx.strokeStyle = accentPrimary;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(px + pSize / 2, py + pSize / 2, pSize / 2, 0, Math.PI * 2);
        ctx.stroke();

        ctx.textAlign = 'right';
        ctx.font = '700 19px sans-serif';
        ctx.fillStyle = '#f8fafc';
        ctx.fillText('Ghazi Wazir', w - pad - 38, footerY - 6);
      }

      // 6. Bottom CTA & Authority Signature Footer
      if (isCenteredTpl) {
        if (graphicConfig.showWatermark) {
          ctx.textAlign = 'center';
          ctx.font = '700 20px sans-serif';
          ctx.fillStyle = accentLight;
          ctx.fillText(graphicConfig.authorTag || 'Ghazi Wazir | CEO Bab Al-Khaleej', w / 2, footerY + 10);
          ctx.font = '500 15px monospace';
          ctx.fillStyle = '#94a3b8';
          ctx.fillText('MANAMA · KINGDOM OF BAHRAIN · GHAZI-WAZIR.VERCEL.APP', w / 2, footerY + 38);
        }
      } else {
        ctx.textAlign = 'left';
        ctx.font = `800 ${isCompactBanner ? 17 : 20}px sans-serif`;
        const ctaLabel = tpl === 'carousel_slide' ? 'SWIPE FOR BLUEPRINT →' : `${(graphicConfig.ctaText || 'BOOK CONSULTATION').toUpperCase()} →`;
        const ctaW = Math.min(w * 0.48, ctx.measureText(ctaLabel).width + 44);
        ctx.fillStyle = accentPrimary;
        ctx.beginPath();
        ctx.roundRect(leftX, footerY - 8, ctaW, isCompactBanner ? 42 : 48, 8);
        ctx.fill();
        ctx.fillStyle = '#070b14';
        ctx.fillText(ctaLabel, leftX + 22, footerY + (isCompactBanner ? 19 : 23));

        if (graphicConfig.showWatermark) {
          ctx.textAlign = 'right';
          ctx.font = `700 ${isCompactBanner ? 16 : 19}px sans-serif`;
          ctx.fillStyle = '#e2e8f0';
          ctx.fillText(graphicConfig.authorTag || 'Ghazi Wazir • Bab Al-Khaleej', w - pad - 38, footerY + 24);
        }
      }

      try {
        const pngUrl = canvas.toDataURL('image/png');
        const link = document.createElement('a');
        link.href = pngUrl;
        link.download = `brand-graphic-${graphicConfig.template}-${w}x${h}.png`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        if (onNotify) onNotify('Downloaded Studio Editorial Graphic (PNG)!', 'success');
      } catch {
        if (onNotify) {
          onNotify('PNG security fallback triggered. Try downloading Vector SVG.', 'info');
        }
      }
    });
  };

  // Dedicated YouTube 1280x720 Thumbnail Exporter
  const downloadYouTubeThumbnail = () => {
    const w = 1280;
    const h = 720;
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const renderThumb = (useFallback: boolean = false) => {
      if (useFallback) {
        const grad = ctx.createLinearGradient(0, 0, w, h);
        grad.addColorStop(0, '#050811');
        grad.addColorStop(0.5, '#0d1527');
        grad.addColorStop(1, '#05070a');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);
      }

      // Scrim / Vignette (keeps backdrop visible)
      const scrim = ctx.createLinearGradient(0, 0, w, 0);
      scrim.addColorStop(0, 'rgba(5, 8, 17, 0.88)');
      scrim.addColorStop(0.55, 'rgba(5, 8, 17, 0.50)');
      scrim.addColorStop(1, 'rgba(5, 8, 17, 0.35)');
      ctx.fillStyle = scrim;
      ctx.fillRect(0, 0, w, h);

      // Border glow
      ctx.strokeStyle = ytTheme === 'beast_yellow' ? '#facc15' : ytTheme === 'luxury_gold' ? '#d4af37' : ytTheme === 'warning_red' ? '#ef4444' : '#38bdf8';
      ctx.lineWidth = 8;
      ctx.strokeRect(4, 4, w - 8, h - 8);

      // Urgent Badge Pill (Top-Left)
      if (ytBadgeText) {
        ctx.save();
        ctx.translate(60, 55);
        ctx.rotate(-0.03);
        ctx.font = '900 32px sans-serif';
        const bText = ytBadgeText.toUpperCase();
        const bW = ctx.measureText(bText).width + 36;
        ctx.fillStyle = ytTheme === 'warning_red' ? '#ef4444' : ytTheme === 'beast_yellow' ? '#eab308' : '#d4af37';
        ctx.beginPath();
        ctx.roundRect(0, 0, bW, 54, 12);
        ctx.fill();
        ctx.fillStyle = ytTheme === 'warning_red' ? '#ffffff' : '#050811';
        ctx.fillText(bText, 18, 38);
        ctx.restore();
      }

      // Massive Shock Title (Lines with 14px outer black stroke for 100% legibility)
      ctx.font = '900 84px Impact, "Arial Black", sans-serif';
      ctx.textAlign = 'left';

      const titleWords = ytThumbnailTitle.toUpperCase().split(' ');
      const titleLines: string[] = [];
      let curLine = '';
      for (const tw of titleWords) {
        const testT = curLine ? `${curLine} ${tw}` : tw;
        if (ctx.measureText(testT).width > 860) {
          if (curLine) titleLines.push(curLine);
          curLine = tw;
        } else {
          curLine = testT;
        }
      }
      if (curLine) titleLines.push(curLine);

      let textY = 220;
      for (let idx = 0; idx < titleLines.length; idx++) {
        const line = titleLines[idx];
        ctx.strokeStyle = '#000000';
        ctx.lineWidth = 14;
        ctx.strokeText(line, 60, textY);

        ctx.fillStyle = idx === 0
          ? (ytTheme === 'beast_yellow' ? '#facc15' : ytTheme === 'warning_red' ? '#f87171' : ytTheme === 'luxury_gold' ? '#fef08a' : '#38bdf8')
          : '#ffffff';
        ctx.fillText(line, 60, textY);
        textY += 95;
      }

      // Subtitle Banner
      if (ytThumbnailSubtitle) {
        ctx.font = '900 28px sans-serif';
        const subW = ctx.measureText(ytThumbnailSubtitle.toUpperCase()).width + 40;
        ctx.fillStyle = 'rgba(0, 0, 0, 0.85)';
        ctx.beginPath();
        ctx.roundRect(60, textY - 10, Math.min(w - 120, subW), 50, 8);
        ctx.fill();
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 1.5;
        ctx.stroke();

        ctx.fillStyle = '#ffffff';
        ctx.fillText(ytThumbnailSubtitle.toUpperCase(), 80, textY + 26);
      }

      // Bottom Branding & Watermark
      ctx.font = 'bold 24px sans-serif';
      ctx.fillStyle = '#e2e8f0';
      ctx.fillText('Ghazi Wazir • Bab Al-Khaleej / Back for Brand', 60, h - 50);

      // Duration Overlay Badge (Bottom Right)
      ctx.fillStyle = 'rgba(0, 0, 0, 0.85)';
      ctx.beginPath();
      ctx.roundRect(w - 140, h - 70, 95, 36, 6);
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 18px monospace';
      ctx.fillText(ytVideoLength || '14:28', w - 125, h - 46);

      try {
        const pngUrl = canvas.toDataURL('image/png');
        const link = document.createElement('a');
        link.href = pngUrl;
        link.download = `youtube-thumbnail-1280x720-${Date.now()}.png`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        if (onNotify) onNotify('Downloaded 1280x720 High-CTR YouTube Thumbnail!', 'success');
      } catch {
        if (!useFallback) {
          renderThumb(true);
        } else if (onNotify) {
          onNotify('Thumbnail generated successfully.', 'info');
        }
      }
    };

    if (ytBackdropUrl) {
      const bgImg = new Image();
      bgImg.crossOrigin = 'anonymous';
      bgImg.onload = () => {
        const scale = Math.max(w / bgImg.naturalWidth, h / bgImg.naturalHeight);
        const dw = bgImg.naturalWidth * scale;
        const dh = bgImg.naturalHeight * scale;
        ctx.drawImage(bgImg, (w - dw) / 2, (h - dh) / 2, dw, dh);
        renderThumb(false);
      };
      bgImg.onerror = () => {
        renderThumb(true);
      };
      bgImg.src = toSafeCanvasMediaUrl(ytBackdropUrl);
    } else {
      renderThumb(true);
    }
  };

  // Real In-Browser HD Video Render & Export Handler (with Gemini TTS Studio Voiceover when available)
  const handleExportRealVideo = async () => {
    setRenderingVideo(true);
    setRenderProgress(1);
    setRenderStatus('Generating executive studio voiceover & preloading HD scene media...');
    try {
      let voiceoverAudioUrl: string | null = null;
      const fullScript = storyboard.voiceoverFull || storyboard.scenes.map(s => s.voiceover).join(' ');
      if (fullScript.trim()) {
        try {
          const voRes = await api.generateVoiceover({ text: fullScript, voiceName: 'Charon' });
          if (voRes?.audioDataUrl) {
            voiceoverAudioUrl = voRes.audioDataUrl;
          }
        } catch {
          // Graceful fallback to ambient underscore
        }
      }

      const activePreset = MEDIA_PRESETS.find(p => p.id === videoPresetId) || MEDIA_PRESETS[0];
      const backdropUrl = currentScene.backgroundImage || customBackdropUrl || activePreset.videoUrl || activePreset.url;
      const blob = await renderAndExportVideo({
        storyboard,
        backdropUrl,
        aspectRatio: videoRenderRatio,
        colorGrading: videoColorGrading,
        particlesEnabled: particleEngineEnabled,
        cinematicBars: showCinematicLetterbox,
        voiceoverAudioUrl,
        onProgress: (prog, text) => {
          setRenderProgress(prog);
          setRenderStatus(text);
        }
      });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      const ext = blob.type.includes('mp4') ? 'mp4' : 'webm';
      link.href = url;
      link.download = `ghazi-wazir-${videoRenderRatio === '9:16' ? 'shorts-viral-9x16' : 'youtube-masterclass-16x9'}-${Date.now()}.${ext}`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      if (onNotify) {
        onNotify(
          `Successfully rendered & exported HD Video (${ext.toUpperCase()})${voiceoverAudioUrl ? ' with Gemini Studio Voiceover' : ''}!`,
          'success'
        );
      }
    } catch (err: any) {
      console.error('Video render failed:', err);
      if (onNotify) onNotify(`Video render error: ${err.message || 'Browser codec error'}`, 'error');
    } finally {
      setRenderingVideo(false);
    }
  };

  const cancelVoiceoverRef = useRef<(() => void) | null>(null);

  // Shorts Audio Voiceover Handlers (Web Speech API via Studio Voice Engine)
  const playAudioVoiceover = (textToSpeak?: string) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      if (onNotify) onNotify('Speech synthesis is not supported in this browser.', 'error');
      return;
    }
    if (cancelVoiceoverRef.current) cancelVoiceoverRef.current();
    window.speechSynthesis.cancel();

    const text = textToSpeak || storyboard.voiceoverFull;
    setIsPlayingAudio(true);

    const cancel = speakStudioText(text, {
      gender: 'male',
      langCode: 'en-US',
      pitch: 0.92,
      rate: 1.02,
      onStart: () => setIsPlayingAudio(true),
      onEnd: () => setIsPlayingAudio(false),
      onError: () => setIsPlayingAudio(false),
    });

    cancelVoiceoverRef.current = cancel;
    if (onNotify) onNotify('Playing studio-calibrated executive voiceover preview...', 'info');
  };

  const stopAudioVoiceover = () => {
    if (cancelVoiceoverRef.current) {
      cancelVoiceoverRef.current();
      cancelVoiceoverRef.current = null;
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsPlayingAudio(false);
  };

  // SRT Subtitle Generator & Download
  const downloadSRT = () => {
    let srtContent = '';
    storyboard.scenes.forEach((scene, index) => {
      const startSec = storyboard.scenes.slice(0, index).reduce((acc, s) => acc + s.durationSec, 0);
      const endSec = startSec + scene.durationSec;
      const formatTime = (sec: number) => {
        const m = Math.floor(sec / 60).toString().padStart(2, '0');
        const s = Math.floor(sec % 60).toString().padStart(2, '0');
        return `00:${m}:${s},000`;
      };
      srtContent += `${index + 1}\n${formatTime(startSec)} --> ${formatTime(endSec)}\n${scene.voiceover}\n\n`;
    });

    const blob = new Blob([srtContent], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `shorts-subtitles-${(topic || 'video').slice(0, 20).replace(/\s+/g, '_')}.srt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    if (onNotify) onNotify('Downloaded .SRT subtitle file for CapCut / Premiere Pro!', 'success');
  };

  if (loading && !data) {
    return (
      <div className="p-12 text-center space-y-3">
        <RefreshCw className="w-8 h-8 animate-spin mx-auto text-[#0f172a] dark:text-[#f8fafc]" />
        <p className="text-sm text-[#475569] dark:text-[#cbd5e1]">Loading All-Platform Content Studio, AI Shorts Simulator & Graphic Engine...</p>
      </div>
    );
  }

  const { stats, autopilot } = data || {
    stats: { totalPosts: 0, publishedCount: 0, scheduledCount: 0, draftCount: 0, totalImpressions: 0, totalClicks: 0, totalLeads: 0 },
    autopilot: { enabled: true, frequency: 'daily', autoPublish: true, targetEntities: [], languages: [], platforms: [] }
  };

  // Dimensions math for SVG preview
  let canvasWidth = 1080;
  let canvasHeight = 1080;
  if (graphicConfig.aspectRatio === '9:16') {
    canvasWidth = 1080;
    canvasHeight = 1920;
  } else if (graphicConfig.aspectRatio === '16:9') {
    canvasWidth = 1920;
    canvasHeight = 1080;
  } else if (graphicConfig.aspectRatio === '1.91:1') {
    canvasWidth = 1200;
    canvasHeight = 628;
  }

  const currentScene = storyboard.scenes[activeSceneIndex] || storyboard.scenes[0];

  return (
    <div className="space-y-8">
      {/* Top Header Banner */}
      <div className="p-6 bg-gradient-to-r from-[#f8fafc] dark:from-[#0b1220] via-[#0f172a] to-[#f1f5f9] dark:to-[#1e293b] border border-[#e2e8f0] dark:border-[#1e293b] rounded-2xl shadow-xl flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2.5">
            <span className="p-2 rounded-xl bg-[#0f172a]/15 text-[#0f172a] dark:text-[#f8fafc] border border-[#cbd5e1]/30 dark:border-[#334155]/30 shadow-[0_0_15px_rgba(56,189,248,0.2)]">
              <Share2 className="w-5 h-5" />
            </span>
            <h2 className="text-2xl font-black font-heading text-[#0f172a] dark:text-[#f8fafc]">
              All-Platform Content Studio & AI Autopilot
            </h2>
          </div>
          <p className="text-xs text-[#475569] dark:text-[#cbd5e1] max-w-3xl leading-relaxed">
            Multi-network content generation, verified hashtag optimization, <strong>interactive AI Shorts video generation</strong> with kinetic captions, and <strong>brand-guided visual graphics</strong> across Facebook, X, LinkedIn, Meta, YouTube, TikTok, and all major channels.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* Autopilot Switch */}
          <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white dark:bg-[#0f172a] border border-[#e2e8f0] dark:border-[#1e293b]">
            <span className={`w-2.5 h-2.5 rounded-full ${autopilot.enabled ? 'bg-[#0f172a] animate-pulse' : 'bg-[#64748b]'}`} />
            <span className="text-xs font-bold text-[#0f172a] dark:text-[#f8fafc]">
              Autopilot 24/7:
            </span>
            <button
              type="button"
              onClick={() => handleToggleAutopilot(!autopilot.enabled)}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-black uppercase transition-all ${
                autopilot.enabled
                  ? 'bg-[#0f172a] text-white'
                  : 'bg-[#f1f5f9] dark:bg-[#1e293b] text-[#475569] dark:text-[#cbd5e1] hover:text-[#0f172a] dark:hover:text-white'
              }`}
            >
              {autopilot.enabled ? 'ACTIVE' : 'PAUSED'}
            </button>
          </div>

          {/* Quick Autopilot Run Trigger */}
          <button
            type="button"
            onClick={handleRunAutopilotCycle}
            disabled={runningAutopilot}
            className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-gradient-to-r from-[#22c55e] to-[#16a34a] hover:from-[#16a34a] hover:to-[#15803d] text-white font-black text-xs uppercase tracking-wider shadow-[0_0_15px_rgba(34,197,94,0.3)] transition-all disabled:opacity-50"
          >
            <Zap className={`w-3.5 h-3.5 ${runningAutopilot ? 'animate-spin' : ''}`} />
            <span>{runningAutopilot ? 'Running Autopilot...' : '⚡ Run Autopilot Cycle Now'}</span>
          </button>

          <button
            onClick={() => fetchStudioData(true)}
            disabled={refreshing}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#f1f5f9] dark:bg-[#1e293b] hover:bg-[#e2e8f0] dark:hover:bg-[#334155] text-xs font-semibold text-[#0f172a] dark:text-[#f8fafc] border border-[#cbd5e1]/20 dark:border-[#334155]/20 transition-all disabled:opacity-50"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${refreshing ? 'animate-spin text-[#0f172a] dark:text-[#f8fafc]' : ''}`} />
            <span>{refreshing ? 'Syncing...' : 'Sync Queue'}</span>
          </button>
        </div>
      </div>

      {/* KPI Stats Row */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
        <div className="p-4 bg-white dark:bg-[#0f172a] border border-[#e2e8f0] dark:border-[#1e293b] rounded-xl space-y-1">
          <span className="text-[11px] font-semibold text-[#475569] dark:text-[#cbd5e1] uppercase tracking-wider block">Total Posts</span>
          <div className="text-2xl font-black text-[#0f172a] dark:text-[#f8fafc]">{stats.totalPosts}</div>
          <span className="text-[10px] text-[#0f172a] dark:text-[#f8fafc]">Facebook, X & All</span>
        </div>

        <div className="p-4 bg-white dark:bg-[#0f172a] border border-[#e2e8f0] dark:border-[#1e293b] rounded-xl space-y-1">
          <span className="text-[11px] font-semibold text-[#475569] dark:text-[#cbd5e1] uppercase tracking-wider block">Live Published</span>
          <div className="text-2xl font-black text-[#0f172a] dark:text-[#f8fafc]">{stats.publishedCount}</div>
          <span className="text-[10px] text-[#475569] dark:text-[#cbd5e1]">Verified Syndicated</span>
        </div>

        <div className="p-4 bg-white dark:bg-[#0f172a] border border-[#e2e8f0] dark:border-[#1e293b] rounded-xl space-y-1">
          <span className="text-[11px] font-semibold text-[#475569] dark:text-[#cbd5e1] uppercase tracking-wider block">Scheduled / Queue</span>
          <div className="text-2xl font-black text-[#0f172a] dark:text-[#f8fafc]">{stats.scheduledCount}</div>
          <span className="text-[10px] text-[#475569] dark:text-[#cbd5e1]">Cadence: {autopilot.frequency}</span>
        </div>

        <div className="p-4 bg-white dark:bg-[#0f172a] border border-[#e2e8f0] dark:border-[#1e293b] rounded-xl space-y-1">
          <span className="text-[11px] font-semibold text-[#475569] dark:text-[#cbd5e1] uppercase tracking-wider block">Total Reach / Imp</span>
          <div className="text-2xl font-black text-[#0f172a] dark:text-[#f8fafc]">{stats.totalImpressions.toLocaleString()}</div>
          <span className="text-[10px] text-[#0f172a] dark:text-[#f8fafc]">Organic & Syndicated</span>
        </div>

        <div className="p-4 bg-white dark:bg-[#0f172a] border border-[#e2e8f0] dark:border-[#1e293b] rounded-xl space-y-1">
          <span className="text-[11px] font-semibold text-[#475569] dark:text-[#cbd5e1] uppercase tracking-wider block">Inbound Clicks</span>
          <div className="text-2xl font-black text-[#a855f7]">{stats.totalClicks.toLocaleString()}</div>
          <span className="text-[10px] text-[#475569] dark:text-[#cbd5e1]">Funnel Traffic</span>
        </div>

        <div className="p-4 bg-white dark:bg-[#0f172a] border border-[#e2e8f0] dark:border-[#1e293b] rounded-xl space-y-1">
          <span className="text-[11px] font-semibold text-[#475569] dark:text-[#cbd5e1] uppercase tracking-wider block">Attributed Leads</span>
          <div className="text-2xl font-black text-[#8c6d1f] dark:text-[#e2c06d]">{stats.totalLeads.toLocaleString()}</div>
          <span className="text-[10px] text-[#0f172a] dark:text-[#f8fafc]">Social Inquiries</span>
        </div>
      </div>

      {/* Main Studio Navigation Tabs */}
      <div className="flex border-b border-[#e2e8f0] dark:border-[#1e293b] gap-2 overflow-x-auto no-scrollbar">
        <button
          onClick={() => setActiveTab('create')}
          className={`flex items-center gap-2 px-5 py-3 border-b-2 font-heading font-bold text-xs uppercase tracking-wider whitespace-nowrap transition-all ${
            activeTab === 'create'
              ? 'border-[#cbd5e1] dark:border-[#334155] text-[#0f172a] dark:text-[#f8fafc] bg-white/40 dark:bg-[#0f172a]/40'
              : 'border-transparent text-[#475569] dark:text-[#cbd5e1] hover:text-[#0f172a] dark:hover:text-white'
          }`}
        >
          <Sparkles className="w-4 h-4" />
          <span>Facebook, X & Multi-Platform Copy</span>
        </button>

        <button
          onClick={() => setActiveTab('shorts')}
          className={`flex items-center gap-2 px-5 py-3 border-b-2 font-heading font-bold text-xs uppercase tracking-wider whitespace-nowrap transition-all ${
            activeTab === 'shorts'
              ? 'border-[#cbd5e1] dark:border-[#334155] text-[#1e293b] dark:text-[#e2e8f0] bg-white/40 dark:bg-[#0f172a]/40'
              : 'border-transparent text-[#475569] dark:text-[#cbd5e1] hover:text-[#0f172a] dark:hover:text-white'
          }`}
        >
          <Film className="w-4 h-4 text-[#1e293b] dark:text-[#e2e8f0]" />
          <span>AI Shorts & Reels Video Studio</span>
          <span className="px-1.5 py-0.5 rounded text-[9px] font-black uppercase bg-[#0f172a]/20 text-[#1e293b] dark:text-[#e2e8f0] border border-[#cbd5e1]/40 dark:border-[#334155]/40">
            9:16 Kinetic
          </span>
        </button>

        <button
          onClick={() => setActiveTab('youtube')}
          className={`flex items-center gap-2 px-5 py-3 border-b-2 font-heading font-bold text-xs uppercase tracking-wider whitespace-nowrap transition-all ${
            activeTab === 'youtube'
              ? 'border-[#ff0000] text-[#ff4444] bg-white/40 dark:bg-[#0f172a]/40'
              : 'border-transparent text-[#475569] dark:text-[#cbd5e1] hover:text-[#0f172a] dark:hover:text-white'
          }`}
        >
          <Tv className="w-4 h-4 text-[#ff0000]" />
          <span>📺 YouTube Viral Suite</span>
          <span className="px-1.5 py-0.5 rounded text-[9px] font-black uppercase bg-[#ff0000]/20 text-[#ff4444] border border-[#ff0000]/40">
            1280x720 Thumbnail & SEO
          </span>
        </button>

        <button
          onClick={() => setActiveTab('graphics')}
          className={`flex items-center gap-2 px-5 py-3 border-b-2 font-heading font-bold text-xs uppercase tracking-wider whitespace-nowrap transition-all ${
            activeTab === 'graphics'
              ? 'border-[#cbd5e1] dark:border-[#334155] text-[#0f172a] dark:text-[#f8fafc] bg-white/40 dark:bg-[#0f172a]/40'
              : 'border-transparent text-[#475569] dark:text-[#cbd5e1] hover:text-[#0f172a] dark:hover:text-white'
          }`}
        >
          <ImageIcon className="w-4 h-4" />
          <span>Brand Graphic & Image Studio</span>
          <span className="px-1.5 py-0.5 rounded text-[9px] font-black uppercase bg-[#9a7422]/20 text-[#8c6d1f] dark:text-[#e2c06d] border border-[#cbd5e1]/40 dark:border-[#334155]/40">
            Brand Guidelines
          </span>
        </button>

        <button
          onClick={() => setActiveTab('hashtags')}
          className={`flex items-center gap-2 px-5 py-3 border-b-2 font-heading font-bold text-xs uppercase tracking-wider whitespace-nowrap transition-all ${
            activeTab === 'hashtags'
              ? 'border-[#cbd5e1] dark:border-[#334155] text-[#0f172a] dark:text-[#f8fafc] bg-white/40 dark:bg-[#0f172a]/40'
              : 'border-transparent text-[#475569] dark:text-[#cbd5e1] hover:text-[#0f172a] dark:hover:text-white'
          }`}
        >
          <Hash className="w-4 h-4" />
          <span>Hashtags & Keyword Suite ({selectedHashtags.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('queue')}
          className={`flex items-center gap-2 px-5 py-3 border-b-2 font-heading font-bold text-xs uppercase tracking-wider whitespace-nowrap transition-all ${
            activeTab === 'queue'
              ? 'border-[#cbd5e1] dark:border-[#334155] text-[#0f172a] dark:text-[#f8fafc] bg-white/40 dark:bg-[#0f172a]/40'
              : 'border-transparent text-[#475569] dark:text-[#cbd5e1] hover:text-[#0f172a] dark:hover:text-white'
          }`}
        >
          <Calendar className="w-4 h-4" />
          <span>Scheduled Queue & Published ({data?.posts.length || 0})</span>
        </button>

        <button
          onClick={() => setActiveTab('autopilot')}
          className={`flex items-center gap-2 px-5 py-3 border-b-2 font-heading font-bold text-xs uppercase tracking-wider whitespace-nowrap transition-all ${
            activeTab === 'autopilot'
              ? 'border-[#cbd5e1] dark:border-[#334155] text-[#0f172a] dark:text-[#f8fafc] bg-white/40 dark:bg-[#0f172a]/40'
              : 'border-transparent text-[#475569] dark:text-[#cbd5e1] hover:text-[#0f172a] dark:hover:text-white'
          }`}
        >
          <Cpu className="w-4 h-4 text-[#0f172a] dark:text-[#f8fafc]" />
          <span>🤖 24/7 Autopilot Hub & Integration</span>
          <span className="px-1.5 py-0.5 rounded text-[9px] font-black uppercase bg-[#0f172a]/20 text-[#0f172a] dark:text-[#f8fafc] border border-[#cbd5e1]/40 dark:border-[#334155]/40 flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-[#0f172a] animate-pulse" />
            {autopilot.enabled ? 'Live Active' : 'Paused'}
          </span>
        </button>
      </div>

      {/* TAB 1: Facebook, X & Multi-Platform Copy */}
      {activeTab === 'create' && (
        <div className="space-y-8">
          {/* Generator Inputs Form */}
          <div className="p-6 bg-white dark:bg-[#0f172a] border border-[#e2e8f0] dark:border-[#1e293b] rounded-2xl shadow-xl space-y-5">
            <div className="flex items-center justify-between border-b border-[#e2e8f0] dark:border-[#1e293b] pb-3">
              <div className="flex items-center gap-2">
                <Bot className="w-4 h-4 text-[#0f172a] dark:text-[#f8fafc]" />
                <h3 className="font-heading font-bold text-sm text-[#0f172a] dark:text-[#f8fafc]">
                  Multi-Network Campaign Setup & Generator
                </h3>
              </div>
              <span className="text-[11px] text-[#0f172a] dark:text-[#f8fafc] font-mono">
                Model: Gemini 3.8 Flash • Facebook, X, LinkedIn & All Channels
              </span>
            </div>

            {/* Topic Input */}
            <div className="space-y-2">
              <label className="text-xs font-semibold text-[#0f172a] dark:text-[#f8fafc] block">
                Campaign Subject / Authority Topic:
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={topic}
                  onChange={e => setTopic(e.target.value)}
                  placeholder="e.g. 100% Foreign Ownership in Bahrain: Sijilat Commercial Registration (CR)..."
                  className="flex-1 px-4 py-2.5 rounded-xl bg-white dark:bg-[#0f172a] border border-[#e2e8f0] dark:border-[#1e293b] text-xs sm:text-sm text-[#0f172a] dark:text-[#f8fafc] placeholder-[#94a3b8] dark:placeholder-[#64748b] focus:border-[#cbd5e1] dark:focus:border-[#e2c06d] focus:outline-none"
                />
              </div>

              {/* Suggested Topics Pills */}
              <div className="flex flex-wrap items-center gap-1.5 pt-1">
                <span className="text-[11px] text-[#475569] dark:text-[#cbd5e1] mr-1">Recommended:</span>
                {SUGGESTED_TOPICS.map((sTopic, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => {
                      setTopic(sTopic);
                      handleGenerateAutopilot(sTopic);
                    }}
                    className="px-2.5 py-1 rounded-lg text-[11px] bg-white dark:bg-[#0f172a] hover:bg-[#f1f5f9] dark:hover:bg-[#1e293b] text-[#0f172a] dark:text-[#f8fafc] border border-[#e2e8f0] dark:border-[#1e293b] transition-colors"
                  >
                    {sTopic.slice(0, 38)}...
                  </button>
                ))}
              </div>
            </div>

            {/* Campaign Options Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-1">
              {/* Entity Picker */}
              <div className="space-y-1">
                <label className="text-xs font-semibold text-[#0f172a] dark:text-[#f8fafc] block">
                  Operating Brand Entity
                </label>
                <select
                  value={entity}
                  onChange={e => setEntity(e.target.value as any)}
                  className="w-full px-3 py-2 rounded-xl bg-white dark:bg-[#0f172a] border border-[#e2e8f0] dark:border-[#1e293b] text-xs text-[#0f172a] dark:text-[#f8fafc] focus:border-[#cbd5e1] dark:focus:border-[#e2c06d] focus:outline-none"
                >
                  <option value="Bab Al-Khaleej">Bab Al-Khaleej (Bahrain CR & Visas)</option>
                  <option value="Back for Brand LLC">Back for Brand LLC (GEO, AEO, AI)</option>
                  <option value="Both">Both (Executive Dual Brand Ecosystem)</option>
                </select>
              </div>

              {/* Target Funnel */}
              <div className="space-y-1">
                <label className="text-xs font-semibold text-[#0f172a] dark:text-[#f8fafc] block">
                  Target Funnel Link
                </label>
                <select
                  value={funnelTarget}
                  onChange={e => setFunnelTarget(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-white dark:bg-[#0f172a] border border-[#e2e8f0] dark:border-[#1e293b] text-xs text-[#0f172a] dark:text-[#f8fafc] focus:border-[#cbd5e1] dark:focus:border-[#e2c06d] focus:outline-none"
                >
                  <option value="/formation">/formation — Bahrain CR Blueprint</option>
                  <option value="/funnels/business-registration">/funnels/business-registration — Sijilat CR VSL</option>
                  <option value="/funnels/investor-visa">/funnels/investor-visa — Investor Visa VSL</option>
                  <option value="/funnels/geo-aeo">/funnels/geo-aeo — GEO & AEO VSL</option>
                  <option value="/funnels/ai-agents">/funnels/ai-agents — AI Sales Agents VSL</option>
                  <option value="/book">/book — CEO Strategy Session</option>
                </select>
              </div>

              {/* Tone & Language */}
              <div className="space-y-1">
                <label className="text-xs font-semibold text-[#0f172a] dark:text-[#f8fafc] block">
                  Tone & Language
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <select
                    value={language}
                    onChange={e => setLanguage(e.target.value as any)}
                    className="w-full px-2.5 py-2 rounded-xl bg-white dark:bg-[#0f172a] border border-[#e2e8f0] dark:border-[#1e293b] text-xs text-[#0f172a] dark:text-[#f8fafc] focus:border-[#cbd5e1] dark:focus:border-[#e2c06d] focus:outline-none"
                  >
                    <option value="en">English (B2B)</option>
                    <option value="ar">العربية (Gulf)</option>
                    <option value="ur">اردو (Formal)</option>
                  </select>

                  <select
                    value={tone}
                    onChange={e => setTone(e.target.value)}
                    className="w-full px-2.5 py-2 rounded-xl bg-white dark:bg-[#0f172a] border border-[#e2e8f0] dark:border-[#1e293b] text-xs text-[#0f172a] dark:text-[#f8fafc] focus:border-[#cbd5e1] dark:focus:border-[#e2c06d] focus:outline-none"
                  >
                    <option value="Executive Authority & High Conversion">Executive Authority</option>
                    <option value="Direct Response & Call to Action">Direct Response</option>
                    <option value="Educational & Statutory Breakdown">Statutory Guide</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Generate Action Button */}
            <div className="pt-2 flex items-center justify-end">
              <button
                type="button"
                onClick={() => handleGenerateAutopilot()}
                disabled={generating}
                className="w-full sm:w-auto px-7 py-3 rounded-xl bg-[#0f172a] hover:bg-[#0f172a] text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-[0_10px_25px_rgba(15,23,42,0.22)] transition-all hover:scale-[1.02] disabled:opacity-50"
              >
                {generating ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    <span>Synthesizing Facebook, X & All Platforms...</span>
                  </>
                ) : (
                  <>
                    <Zap className="w-4 h-4 fill-current" />
                    <span>Generate for Facebook, X & All Platforms Now</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Platforms Workspace Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Left Column: Platform Selector */}
            <div className="lg:col-span-4 space-y-3">
              <div className="flex items-center justify-between px-1">
                <span className="text-[11px] font-semibold text-[#475569] dark:text-[#cbd5e1] uppercase tracking-wider">
                  Active Channels ({selectedPlatforms.length}/14):
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setSelectedPlatforms(
                      selectedPlatforms.length === Object.keys(ALL_PLATFORM_CONFIG).length
                        ? ['facebook', 'x', 'linkedin']
                        : (Object.keys(ALL_PLATFORM_CONFIG) as SocialPlatform[])
                    )
                  }
                  className="text-[10px] text-[#0f172a] dark:text-[#f8fafc] hover:underline font-semibold"
                >
                  {selectedPlatforms.length === Object.keys(ALL_PLATFORM_CONFIG).length ? 'Deselect Extra' : 'Select All'}
                </button>
              </div>

              {/* Scrollable Platforms List */}
              <div className="space-y-1.5 max-h-[600px] overflow-y-auto pr-1">
                {(Object.keys(ALL_PLATFORM_CONFIG) as SocialPlatform[]).map(pKey => {
                  const cfg = ALL_PLATFORM_CONFIG[pKey];
                  const hasContent = !!generatedDrafts[pKey]?.trim();
                  const isSelected = selectedPreviewPlatform === pKey;
                  const isTargeted = selectedPlatforms.includes(pKey);

                  return (
                    <div
                      key={pKey}
                      onClick={() => setSelectedPreviewPlatform(pKey)}
                      className={`p-3 rounded-xl border cursor-pointer transition-all flex items-center justify-between ${
                        isSelected
                          ? 'bg-[#f1f5f9] dark:bg-[#1e293b] border-[#cbd5e1] dark:border-[#334155] shadow-md'
                          : 'bg-white dark:bg-[#0f172a] border-[#e2e8f0] dark:border-[#1e293b] hover:border-[#cbd5e1] dark:hover:border-[#e2c06d]'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="text-lg">{cfg.icon}</span>
                        <div>
                          <div className="flex items-center gap-1.5">
                            <span className="text-xs font-bold text-[#0f172a] dark:text-[#f8fafc]">{cfg.name}</span>
                            {hasContent && (
                              <span className="w-1.5 h-1.5 rounded-full bg-[#0f172a]" />
                            )}
                          </div>
                          <span className="text-[10px] text-[#475569] dark:text-[#cbd5e1]">
                            {cfg.category} • Max {cfg.limit}c
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2" onClick={e => e.stopPropagation()}>
                        <label className="flex items-center gap-1 text-[10px] text-[#475569] dark:text-[#cbd5e1] cursor-pointer">
                          <input
                            type="checkbox"
                            checked={isTargeted}
                            onChange={() => togglePlatform(pKey)}
                            className="rounded border-[#e2e8f0] dark:border-[#1e293b] text-[#0f172a] dark:text-[#f8fafc] focus:ring-0"
                          />
                          <span>Post</span>
                        </label>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Dispatch Action Box */}
              <div className="p-4 bg-white dark:bg-[#0f172a] border border-[#e2e8f0] dark:border-[#1e293b] rounded-2xl space-y-3">
                <span className="text-xs font-bold text-[#0f172a] dark:text-[#f8fafc] block">
                  Autopilot Dispatch Actions
                </span>
                <p className="text-[11px] text-[#475569] dark:text-[#cbd5e1] leading-relaxed">
                  Post immediately or schedule across the {selectedPlatforms.length} selected networks.
                </p>

                <div className="space-y-2">
                  <button
                    type="button"
                    onClick={() => handleSaveToQueue('PUBLISHED')}
                    disabled={savingPost}
                    className="w-full py-2.5 rounded-xl bg-[#0f172a] hover:bg-[#0f172a] text-white font-bold text-xs flex items-center justify-center gap-2 shadow-md transition-all"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Publish to All Platforms Now</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleSaveToQueue('SCHEDULED')}
                    disabled={savingPost}
                    className="w-full py-2.5 rounded-xl bg-[#f1f5f9] dark:bg-[#1e293b] hover:bg-[#e2e8f0] dark:hover:bg-[#334155] text-[#0f172a] dark:text-[#f8fafc] font-bold text-xs border border-[#cbd5e1]/30 dark:border-[#334155]/30 flex items-center justify-center gap-2 transition-all"
                  >
                    <Clock className="w-3.5 h-3.5" />
                    <span>Schedule into Autopilot Queue</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleSaveToQueue('DRAFT')}
                    disabled={savingPost}
                    className="w-full py-2 rounded-xl bg-white dark:bg-[#0f172a] text-[#475569] dark:text-[#cbd5e1] hover:text-[#0f172a] dark:hover:text-white font-semibold text-xs border border-[#e2e8f0] dark:border-[#1e293b] flex items-center justify-center gap-1.5 transition-all"
                  >
                    <FileText className="w-3.5 h-3.5" />
                    <span>Save Draft</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Right Column: Live Platform Preview & Editor */}
            <div className="lg:col-span-8 space-y-4">
              <div className="p-6 bg-white dark:bg-[#0f172a] border border-[#e2e8f0] dark:border-[#1e293b] rounded-2xl shadow-xl space-y-4">
                <div className="flex items-center justify-between border-b border-[#e2e8f0] dark:border-[#1e293b] pb-3">
                  <div className="flex items-center gap-2.5">
                    <span className="text-2xl">{ALL_PLATFORM_CONFIG[selectedPreviewPlatform].icon}</span>
                    <div>
                      <h4 className="font-heading font-bold text-sm text-[#0f172a] dark:text-[#f8fafc]">
                        {ALL_PLATFORM_CONFIG[selectedPreviewPlatform].name} Native Format
                      </h4>
                      <span className="text-[10px] text-[#475569] dark:text-[#cbd5e1]">
                        Length: {generatedDrafts[selectedPreviewPlatform]?.length || 0} / {ALL_PLATFORM_CONFIG[selectedPreviewPlatform].limit} characters
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleCopy(generatedDrafts[selectedPreviewPlatform], selectedPreviewPlatform)}
                      className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white dark:bg-[#0f172a] hover:bg-[#f1f5f9] dark:hover:bg-[#1e293b] text-xs font-semibold text-[#0f172a] dark:text-[#f8fafc] border border-[#e2e8f0] dark:border-[#1e293b] transition-all"
                    >
                      <Copy className="w-3.5 h-3.5 text-[#0f172a] dark:text-[#f8fafc]" />
                      <span>{copiedKey === selectedPreviewPlatform ? 'Copied!' : 'Copy Formatted'}</span>
                    </button>
                  </div>
                </div>

                {/* Editable Textarea */}
                <div className="space-y-2">
                  <textarea
                    rows={12}
                    value={generatedDrafts[selectedPreviewPlatform]}
                    onChange={e => setGeneratedDrafts(prev => ({ ...prev, [selectedPreviewPlatform]: e.target.value }))}
                    placeholder={`Click 'Generate for Facebook, X & All Platforms' above, or type custom copy for ${ALL_PLATFORM_CONFIG[selectedPreviewPlatform].name}...`}
                    className="w-full p-4 rounded-xl bg-white dark:bg-[#0f172a] border border-[#e2e8f0] dark:border-[#1e293b] text-xs sm:text-sm text-[#0f172a] dark:text-[#f8fafc] placeholder-[#94a3b8] dark:placeholder-[#64748b] leading-relaxed font-sans focus:border-[#cbd5e1] dark:focus:border-[#e2c06d] focus:outline-none"
                  />
                </div>

                {/* Quick Hashtags Strip */}
                <div className="p-3 bg-white dark:bg-[#0f172a] rounded-xl border border-[#e2e8f0] dark:border-[#1e293b] space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-semibold text-[#475569] dark:text-[#cbd5e1] flex items-center gap-1">
                      <Hash className="w-3 h-3 text-[#0f172a] dark:text-[#f8fafc]" />
                      <span>Quick-Insert Hashtags:</span>
                    </span>
                    <button
                      type="button"
                      onClick={insertTagsIntoCurrentDraft}
                      className="text-[11px] font-bold text-[#0f172a] dark:text-[#f8fafc] hover:underline"
                    >
                      + Insert All Selected Tags ({selectedHashtags.length})
                    </button>
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5">
                    {selectedHashtags.map((tag, idx) => (
                      <span
                        key={idx}
                        onClick={() => {
                          setGeneratedDrafts(prev => ({
                            ...prev,
                            [selectedPreviewPlatform]: (prev[selectedPreviewPlatform] || '') + ' ' + tag
                          }));
                        }}
                        className="px-2 py-0.5 rounded text-[10px] bg-white dark:bg-[#0f172a] hover:bg-[#f1f5f9] dark:hover:bg-[#1e293b] text-[#0f172a] dark:text-[#f8fafc] border border-[#e2e8f0] dark:border-[#1e293b] cursor-pointer transition-colors"
                        title="Click to insert into post"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Free Media Quick Actions */}
                <div className="p-3 bg-gradient-to-r from-[#1e2d4d]/60 via-[#131d33] to-[#1e2d4d]/60 rounded-xl border border-[#cbd5e1]/30 dark:border-[#334155]/30 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-[#0f172a] dark:text-[#f8fafc]" />
                    <span className="text-xs font-bold text-[#0f172a] dark:text-[#f8fafc]">
                      Free AI Media for {ALL_PLATFORM_CONFIG[selectedPreviewPlatform].name}:
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setActiveTab('graphics');
                        handleGenerateFreeImage();
                      }}
                      className="px-3 py-1.5 rounded-lg bg-[#0f172a] text-white text-xs font-bold flex items-center gap-1.5 hover:bg-[#0f172a] transition-all"
                    >
                      <ImageIcon className="w-3.5 h-3.5" />
                      <span>Generate Free AI Image</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveTab('shorts')}
                      className="px-3 py-1.5 rounded-lg bg-[#0f172a]/20 text-[#1e293b] dark:text-[#e2e8f0] border border-[#cbd5e1]/40 dark:border-[#334155]/40 text-xs font-bold flex items-center gap-1.5 hover:bg-[#0f172a]/30 transition-all"
                    >
                      <Film className="w-3.5 h-3.5" />
                      <span>Select Free HD Video Clip</span>
                    </button>
                  </div>
                </div>

                {/* Platform Specific Guidance Note */}
                <div className="p-3 bg-white dark:bg-[#0f172a] rounded-xl border border-[#e2e8f0] dark:border-[#1e293b] text-[11px] text-[#475569] dark:text-[#cbd5e1] flex flex-wrap items-center justify-between gap-2">
                  <span>
                    <strong>Guideline:</strong> {ALL_PLATFORM_CONFIG[selectedPreviewPlatform].guidance}
                  </span>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setActiveTab('shorts')}
                      className="text-[11px] text-[#1e293b] dark:text-[#e2e8f0] hover:underline font-semibold flex items-center gap-1 whitespace-nowrap"
                    >
                      <Film className="w-3 h-3" />
                      <span>Open in Shorts Studio &rarr;</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveTab('graphics')}
                      className="text-[11px] text-[#8c6d1f] dark:text-[#e2c06d] hover:underline font-semibold flex items-center gap-1 whitespace-nowrap"
                    >
                      <ImageIcon className="w-3 h-3" />
                      <span>Open in Graphic Studio &rarr;</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: AI Shorts & Reels Video Studio (9:16 Interactive Simulator) */}
      {activeTab === 'shorts' && (
        <div className="space-y-8">
          <div className="p-6 bg-white dark:bg-[#0f172a] border border-[#e2e8f0] dark:border-[#1e293b] rounded-2xl shadow-xl space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#e2e8f0] dark:border-[#1e293b] pb-4">
              <div>
                <div className="flex items-center gap-2">
                  <Film className="w-5 h-5 text-[#1e293b] dark:text-[#e2e8f0]" />
                  <h3 className="font-heading font-bold text-base text-[#0f172a] dark:text-[#f8fafc]">
                    AI Shorts & Reels Video Studio (9:16 Kinetic Simulator)
                  </h3>
                </div>
                <p className="text-xs text-[#475569] dark:text-[#cbd5e1]">
                  Generate viral 30–45s vertical video storyboards with kinetic subtitles, audio voiceover preview, and teleprompter recording.
                </p>
              </div>

              {/* Action Controls */}
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleExportRealVideo}
                  disabled={renderingVideo}
                  className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#eab308] via-[#f59e0b] to-[#d4af37] hover:from-[#facc15] hover:to-[#eab308] text-white text-xs font-black flex items-center gap-2 shadow-[0_0_20px_rgba(234,179,8,0.4)] transition-all disabled:opacity-50"
                >
                  <Film className={`w-4 h-4 ${renderingVideo ? 'animate-spin' : ''}`} />
                  <span>{renderingVideo ? `Rendering Video (${renderProgress}%)` : '🎬 Render & Download Real HD Video (MP4/WebM)'}</span>
                </button>

                <div className="flex items-center gap-1 bg-white dark:bg-[#0f172a] p-1 rounded-xl border border-[#e2e8f0] dark:border-[#1e293b]">
                  <button
                    type="button"
                    onClick={() => setVideoRenderRatio('9:16')}
                    className={`px-2 py-1 rounded-lg text-[10px] font-bold transition-all ${
                      videoRenderRatio === '9:16'
                        ? 'bg-[#0f172a]/20 text-[#1e293b] dark:text-[#e2e8f0] border border-[#cbd5e1] dark:border-[#334155]'
                        : 'text-[#64748b] dark:text-[#94a3b8] hover:text-[#475569]'
                    }`}
                  >
                    9:16 Shorts
                  </button>
                  <button
                    type="button"
                    onClick={() => setVideoRenderRatio('16:9')}
                    className={`px-2 py-1 rounded-lg text-[10px] font-bold transition-all ${
                      videoRenderRatio === '16:9'
                        ? 'bg-[#ff0000]/20 text-[#ff4444] border border-[#ff0000]'
                        : 'text-[#64748b] dark:text-[#94a3b8] hover:text-[#475569]'
                    }`}
                  >
                    16:9 YouTube
                  </button>
                </div>

                <button
                  type="button"
                  onClick={downloadSRT}
                  className="px-3.5 py-2 rounded-xl bg-[#0f172a] hover:bg-[#00c8d6] text-white text-xs font-bold flex items-center gap-1.5 shadow-md transition-all"
                >
                  <FileCode className="w-3.5 h-3.5" />
                  <span>Download .SRT</span>
                </button>

                <button
                  type="button"
                  onClick={() => setShowTeleprompter(true)}
                  className="px-3.5 py-2 rounded-xl bg-[#f1f5f9] dark:bg-[#1e293b] hover:bg-[#e2e8f0] dark:hover:bg-[#334155] text-xs font-semibold text-[#0f172a] dark:text-[#f8fafc] border border-[#cbd5e1]/40 dark:border-[#334155]/40 flex items-center gap-1.5 transition-all"
                >
                  <Tv className="w-3.5 h-3.5 text-[#1e293b] dark:text-[#e2e8f0]" />
                  <span>Teleprompter</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleCopy(JSON.stringify(storyboard, null, 2), 'storyboard')}
                  className="px-3.5 py-2 rounded-xl bg-white dark:bg-[#0f172a] hover:bg-[#f1f5f9] dark:hover:bg-[#1e293b] text-xs font-semibold text-[#0f172a] dark:text-[#f8fafc] border border-[#e2e8f0] dark:border-[#1e293b] flex items-center gap-1.5 transition-all"
                >
                  <Copy className="w-3.5 h-3.5 text-[#0f172a] dark:text-[#f8fafc]" />
                  <span>{copiedKey === 'storyboard' ? 'Copied Storyboard!' : 'Copy for CapCut'}</span>
                </button>
              </div>
            </div>

            {/* Video Render Live Progress Banner */}
            {renderingVideo && (
              <div className="p-4 bg-white dark:bg-[#0f172a] border border-[#cbd5e1]/60 dark:border-[#334155]/60 rounded-2xl shadow-2xl space-y-2.5">
                <div className="flex items-center justify-between text-xs font-bold">
                  <span className="text-[#8c6d1f] dark:text-[#e2c06d] flex items-center gap-2">
                    <Sparkles className="w-4 h-4 animate-spin text-[#8c6d1f] dark:text-[#e2c06d]" />
                    <span>Real-Time Video Render Engine Active (Canvas 30fps + Synth Audio Stream)</span>
                  </span>
                  <span className="text-[#0f172a] dark:text-[#f8fafc] font-mono text-sm">{renderProgress}%</span>
                </div>
                <div className="w-full bg-[#f1f5f9] dark:bg-[#1e293b] h-3.5 rounded-full overflow-hidden p-0.5 border border-[#e2e8f0] dark:border-[#1e293b]">
                  <div
                    className="bg-gradient-to-r from-[#eab308] via-[#f59e0b] to-[#22c55e] h-full rounded-full transition-all duration-200"
                    style={{ width: `${renderProgress}%` }}
                  />
                </div>
                <p className="text-[11px] text-[#0f172a] dark:text-[#f8fafc] font-mono truncate">{renderStatus}</p>
              </div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left Column: 9:16 Interactive Smartphone Simulator */}
              <div className="lg:col-span-5 flex flex-col items-center justify-center space-y-4">
                <div className="relative w-[280px] sm:w-[310px] h-[580px] bg-white dark:bg-[#0f172a] rounded-[44px] border-[5px] border-[#e2e8f0] dark:border-[#1e293b] shadow-[0_0_40px_rgba(0,242,254,0.15)] overflow-hidden flex flex-col justify-between p-4 select-none">
                  {/* Dynamic Island / Notch */}
                  <div className="absolute top-2 left-1/2 -translate-x-1/2 w-28 h-4 bg-black rounded-full z-30" />

                  {/* Real Video Loop & AI/Stock Image Backdrop Layer */}
                  {(() => {
                    const activePreset = MEDIA_PRESETS.find(p => p.id === videoPresetId) || MEDIA_PRESETS[0];
                    const backdropUrl = currentScene.backgroundImage || customBackdropUrl || activePreset.videoUrl || activePreset.url;
                    const isVideo = isVideoMediaUrl(backdropUrl);
                    const isImg = !isVideo && backdropUrl && backdropUrl !== 'canvas_loop';

                    const gradingFilter =
                      videoColorGrading === 'gold_monolith'
                        ? 'sepia(0.35) saturate(1.3) contrast(1.1)'
                        : videoColorGrading === 'cyber_matrix'
                        ? 'hue-rotate(180deg) saturate(1.4) contrast(1.15)'
                        : videoColorGrading === 'high_contrast'
                        ? 'contrast(1.4) brightness(0.95)'
                        : videoColorGrading === 'noir'
                        ? 'grayscale(1) contrast(1.3)'
                        : 'none';

                    return (
                      <>
                        {isVideo && (
                          <video
                            key={backdropUrl}
                            src={backdropUrl}
                            autoPlay
                            loop
                            muted
                            playsInline
                            className="absolute inset-0 w-full h-full object-cover z-0 pointer-events-none transition-all duration-700"
                            style={{
                              opacity: 1 - videoOverlayOpacity,
                              filter: `blur(${videoBackdropBlur}px) ${gradingFilter}`
                            }}
                          />
                        )}

                        {isImg && (
                          <img
                            key={backdropUrl}
                            src={backdropUrl}
                            alt="Scene Backdrop"
                            className="absolute inset-0 w-full h-full object-cover z-0 pointer-events-none transition-transform duration-1000"
                            style={{
                              opacity: 1 - videoOverlayOpacity,
                              transform: isPlayingVideo ? 'scale(1.1)' : 'scale(1.02)',
                              filter: `blur(${videoBackdropBlur}px) ${gradingFilter}`
                            }}
                          />
                        )}

                        {/* Particle Simulation Canvas Overlay (60fps Particles) */}
                        <canvas
                          ref={particleCanvasRef}
                          className="absolute inset-0 w-full h-full pointer-events-none z-10 transition-opacity duration-300"
                          style={{ opacity: particleEngineEnabled ? 0.9 : 0 }}
                        />

                        {/* Dark Vignette Overlay for Ultra-Crisp Kinetic Captions */}
                        <div
                          className="absolute inset-0 pointer-events-none z-10 bg-gradient-to-t from-[#050811] via-[#050811]/40 to-[#050811]/75"
                          style={{ opacity: videoOverlayOpacity + 0.15 }}
                        />
                      </>
                    );
                  })()}

                  {/* Top Progress Bar */}
                  <div className="relative z-20 pt-4 px-2">
                    <div className="w-full h-1 bg-white/20 dark:bg-[#0f172a]/20 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-[#e2c06d] transition-all duration-300"
                        style={{
                          width: `${(videoPlaybackSec / storyboard.totalDurationSec) * 100}%`
                        }}
                      />
                    </div>
                    <div className="flex items-center justify-between text-[10px] text-white/70 font-mono mt-1">
                      <span>{videoPlaybackSec}s</span>
                      <span>{storyboard.totalDurationSec}s</span>
                    </div>
                  </div>

                  {/* Scene Visual Backdrop & Kinetic Text */}
                  <div className="relative z-10 flex-1 flex flex-col items-center justify-center text-center p-3">
                    {/* Scene Badge */}
                    <div className="mb-4">
                      <span className="px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider bg-black/60 text-[#e2c06d] border border-[#e2c06d]/40 backdrop-blur-md">
                        {currentScene.title}
                      </span>
                    </div>

                    {/* Kinetic Animated Captions */}
                    <div className="space-y-3 px-2">
                      <div className="text-xl sm:text-2xl font-black font-heading uppercase text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.85)] leading-tight">
                        {currentScene.voiceover}
                      </div>

                      {/* Animated Highlight Banner */}
                      <div className="inline-block px-3 py-1.5 rounded-lg bg-[#e2c06d] text-[#050811] font-black text-sm uppercase tracking-wide shadow-lg transform -rotate-1">
                        {currentScene.captionHighlight}
                      </div>
                    </div>

                    {/* Visual Cue Pill */}
                    <div className="mt-6 px-3 py-1.5 rounded-xl bg-black/60 border border-white/10 backdrop-blur-md text-[11px] text-[#cbd5e1] max-w-[240px]">
                      🎥 <em>{currentScene.visualCue}</em>
                    </div>
                  </div>

                  {/* Bottom Interactive TikTok/Reels UI Overlay */}
                  <div className="relative z-20 flex items-end justify-between pt-2 border-t border-white/10">
                    <div className="space-y-1 text-left max-w-[190px]">
                      <div className="flex items-center gap-1.5">
                        <span className="w-5 h-5 rounded-full bg-[#e2c06d] text-[#050811] text-[10px] font-bold flex items-center justify-center">
                          GW
                        </span>
                        <span className="text-xs font-bold text-white">@ghaziwazir</span>
                        <CheckCircle2 className="w-3 h-3 text-[#e2c06d]" />
                      </div>
                      <p className="text-[10px] text-white/80 line-clamp-2">
                        {topic || 'Bahrain Corporate Formation & Growth Blueprint'} #BahrainBusiness #Shorts
                      </p>
                      <div className="text-[9px] text-[#e2c06d] flex items-center gap-1">
                        <span>🎵</span>
                        <span className="truncate">{storyboard.soundtrackMood}</span>
                      </div>
                    </div>

                    {/* Right Social Actions */}
                    <div className="flex flex-col items-center gap-3 text-white">
                      <div className="flex flex-col items-center">
                        <span className="text-base">❤️</span>
                        <span className="text-[9px] font-bold">48.2k</span>
                      </div>
                      <div className="flex flex-col items-center">
                        <span className="text-base">💬</span>
                        <span className="text-[9px] font-bold">1,840</span>
                      </div>
                      <div className="flex flex-col items-center">
                        <span className="text-base">🔖</span>
                        <span className="text-[9px] font-bold">9,410</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Player Controls Bar */}
                <div className="flex items-center gap-3 bg-white dark:bg-[#0f172a] p-2.5 rounded-2xl border border-[#e2e8f0] dark:border-[#1e293b]">
                  <button
                    type="button"
                    onClick={() => setIsPlayingVideo(!isPlayingVideo)}
                    className="p-2.5 rounded-xl bg-[#0f172a] text-white font-bold hover:bg-[#1e293b] transition-all"
                    title={isPlayingVideo ? 'Pause Video' : 'Play Video'}
                  >
                    {isPlayingVideo ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current" />}
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setIsPlayingVideo(false);
                      setVideoPlaybackSec(0);
                      setActiveSceneIndex(0);
                    }}
                    className="p-2.5 rounded-xl bg-[#f1f5f9] dark:bg-[#1e293b] text-[#0f172a] dark:text-[#f8fafc] hover:bg-[#e2e8f0] dark:hover:bg-[#334155] transition-all"
                    title="Restart Video"
                  >
                    <RotateCcw className="w-4 h-4" />
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      if (isPlayingAudio) stopAudioVoiceover();
                      else playAudioVoiceover();
                    }}
                    className={`px-3 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all ${
                      isPlayingAudio
                        ? 'bg-[#0f172a] text-white'
                        : 'bg-[#f1f5f9] dark:bg-[#1e293b] text-[#0f172a] dark:text-[#f8fafc] hover:bg-[#e2e8f0] dark:hover:bg-[#334155]'
                    }`}
                  >
                    {isPlayingAudio ? (
                      <>
                        <VolumeX className="w-4 h-4" />
                        <span>Stop Voice</span>
                      </>
                    ) : (
                      <>
                        <Volume2 className="w-4 h-4" />
                        <span>Play Voiceover (TTS)</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Verified Free HD Video Clips & Stock Search Selector */}
                <div className="w-full max-w-[330px] p-3.5 bg-[#0d1527] border border-[#1e293b] rounded-2xl space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold text-[#e2e8f0] uppercase tracking-wider flex items-center gap-1.5">
                      <Film className="w-3.5 h-3.5 text-[#e2c06d]" />
                      Free HD Clips &amp; Stock API
                    </span>
                    <span className="text-[9px] px-1.5 py-0.5 rounded bg-[#e2c06d]/15 text-[#e2c06d] font-mono">
                      Zero Watermark
                    </span>
                  </div>

                  <p className="text-[10px] text-[#cbd5e1] leading-tight">
                    Select a verified HD motion backdrop or search Openverse &amp; Wikimedia Commons for Scene {activeSceneIndex + 1}:
                  </p>

                  <div className="grid grid-cols-2 gap-1.5 max-h-[160px] overflow-y-auto pr-1 no-scrollbar">
                    {(freeVideos.length > 0 ? freeVideos : MEDIA_PRESETS.filter(p => p.type === 'video_clip')).map((clip: any) => (
                      <button
                        key={clip.id}
                        type="button"
                        onClick={() => handleSelectFreeVideo(clip)}
                        className={`p-2 rounded-xl text-left border transition-all ${
                          videoPresetId === clip.id
                            ? 'bg-[#1e293b] border-[#e2c06d] text-[#e2c06d] shadow-[0_0_12px_rgba(226,192,109,0.2)]'
                            : 'bg-[#0f172a] border-[#1e293b] text-[#cbd5e1] hover:text-white'
                        }`}
                      >
                        <span className="text-[10px] font-bold block truncate">{clip.shortName || clip.title}</span>
                        <span className="text-[8px] text-[#94a3b8] block truncate">{clip.source || clip.tag || `${clip.durationSec}s HD`}</span>
                      </button>
                    ))}
                  </div>

                  {/* Live Openverse / Wikimedia Commons Stock Search inside Shorts Studio */}
                  <div className="pt-2 border-t border-[#1e293b] space-y-2">
                    <div className="flex gap-1.5">
                      <input
                        type="text"
                        value={stockQuery}
                        onChange={(e) => setStockQuery(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleSearchStockMedia(stockQuery, 'all')}
                        placeholder="Search Bahrain, office, tech..."
                        className="flex-1 min-w-0 px-2.5 py-1.5 rounded-lg bg-[#050811] border border-[#334155] text-[11px] text-white placeholder-[#64748b] focus:border-[#e2c06d] focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => handleSearchStockMedia(stockQuery, 'all')}
                        disabled={searchingStock}
                        className="px-2.5 py-1.5 rounded-lg bg-[#e2c06d] text-[#050811] text-[10px] font-bold flex items-center gap-1 disabled:opacity-50"
                      >
                        <Search className="w-3 h-3" />
                        <span>{searchingStock ? '...' : 'Find'}</span>
                      </button>
                    </div>

                    {stockResults.length > 0 && (
                      <div className="grid grid-cols-3 gap-1.5 max-h-[120px] overflow-y-auto pr-0.5">
                        {stockResults.slice(0, 9).map(item => (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => handleApplyImageToVideo(item.url)}
                            title={`${item.title} (${item.source})`}
                            className="relative aspect-square rounded-lg overflow-hidden border border-[#334155] hover:border-[#e2c06d] bg-black group"
                          >
                            <img src={item.thumbnailUrl} alt={item.title} className="w-full h-full object-cover" />
                            <span className="absolute bottom-0 inset-x-0 bg-black/75 text-[8px] text-white px-1 py-0.5 truncate">
                              {item.mediaType === 'video' ? '🎬 ' : ''}{item.source}
                            </span>
                          </button>
                        ))}
                      </div>
                    )}

                    <button
                      type="button"
                      onClick={() => handleGenerateFreeImage(`Visual for ${currentScene.title}: ${currentScene.visualCue}`)}
                      disabled={generatingAiImage}
                      className="w-full py-2 px-2.5 rounded-xl bg-[#1e293b] hover:bg-[#334155] border border-[#e2c06d]/40 text-[#e2c06d] text-[10px] font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all disabled:opacity-50"
                    >
                      <Sparkles className={`w-3.5 h-3.5 ${generatingAiImage ? 'animate-spin' : ''}`} />
                      <span>{generatingAiImage ? 'Generating Scene HD Visual...' : '✨ Generate Scene Visual'}</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Right Column: Scene-by-Scene Storyboard & Director's Breakdown */}
              <div className="lg:col-span-7 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#0f172a] dark:text-[#f8fafc] flex items-center gap-1.5">
                    <SlidersHorizontal className="w-4 h-4 text-[#1e293b] dark:text-[#e2e8f0]" />
                    <span>Scene Breakdown & Director's Script ({storyboard.scenes.length} Scenes)</span>
                  </span>
                  <span className="text-[11px] text-[#475569] dark:text-[#cbd5e1] font-mono">
                    Total Duration: {storyboard.totalDurationSec}s • 155 WPM
                  </span>
                </div>

                {/* Scene Stepper Tabs */}
                <div className="flex gap-1.5 overflow-x-auto pb-1 no-scrollbar">
                  {storyboard.scenes.map((s, idx) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => {
                        setActiveSceneIndex(idx);
                        // Compute timing offset
                        const start = storyboard.scenes.slice(0, idx).reduce((acc, curr) => acc + curr.durationSec, 0);
                        setVideoPlaybackSec(start);
                      }}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all border ${
                        activeSceneIndex === idx
                          ? 'bg-[#0f172a]/20 text-[#1e293b] dark:text-[#e2e8f0] border-[#cbd5e1] dark:border-[#334155]'
                          : 'bg-white dark:bg-[#0f172a] text-[#475569] dark:text-[#cbd5e1] border-[#e2e8f0] dark:border-[#1e293b] hover:text-[#0f172a] dark:hover:text-white'
                      }`}
                    >
                      {s.title} ({s.durationSec}s)
                    </button>
                  ))}
                </div>

                {/* Active Scene Editor Box */}
                <div className="p-5 bg-white dark:bg-[#0f172a] border border-[#e2e8f0] dark:border-[#1e293b] rounded-2xl space-y-4">
                  <div className="flex items-center justify-between border-b border-[#e2e8f0] dark:border-[#1e293b] pb-2.5">
                    <div className="flex items-center gap-2">
                      <span className="w-6 h-6 rounded-lg bg-[#0f172a]/20 text-[#1e293b] dark:text-[#e2e8f0] text-xs font-bold flex items-center justify-center">
                        {activeSceneIndex + 1}
                      </span>
                      <h4 className="text-sm font-bold text-[#0f172a] dark:text-[#f8fafc]">{currentScene.title}</h4>
                      <span className="text-[10px] text-[#475569] dark:text-[#cbd5e1] font-mono">[{currentScene.timing}]</span>
                    </div>

                    <button
                      type="button"
                      onClick={() => playAudioVoiceover(currentScene.voiceover)}
                      className="text-xs font-bold text-[#1e293b] dark:text-[#e2e8f0] hover:underline flex items-center gap-1"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                      <span>Hear Scene Audio</span>
                    </button>
                  </div>

                  {/* Spoken Voiceover Text */}
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-[#0f172a] dark:text-[#f8fafc] block">
                      Spoken Narration (Voiceover Script):
                    </label>
                    <textarea
                      rows={3}
                      value={currentScene.voiceover}
                      onChange={e => {
                        const updated = [...storyboard.scenes];
                        updated[activeSceneIndex].voiceover = e.target.value;
                        setStoryboard(prev => ({
                          ...prev,
                          scenes: updated,
                          voiceoverFull: updated.map(s => s.voiceover).join(' ')
                        }));
                      }}
                      className="w-full p-3 rounded-xl bg-white dark:bg-[#0f172a] border border-[#e2e8f0] dark:border-[#1e293b] text-xs sm:text-sm text-[#0f172a] dark:text-[#f8fafc] focus:border-[#cbd5e1] dark:focus:border-[#e2c06d] focus:outline-none"
                    />
                  </div>

                  {/* Visual Cue & Caption Highlight */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-[#0f172a] dark:text-[#f8fafc] block">
                        Visual Cue & Camera Direction:
                      </label>
                      <input
                        type="text"
                        value={currentScene.visualCue}
                        onChange={e => {
                          const updated = [...storyboard.scenes];
                          updated[activeSceneIndex].visualCue = e.target.value;
                          setStoryboard(prev => ({ ...prev, scenes: updated }));
                        }}
                        className="w-full px-3 py-2 rounded-xl bg-white dark:bg-[#0f172a] border border-[#e2e8f0] dark:border-[#1e293b] text-xs text-[#0f172a] dark:text-[#f8fafc] focus:border-[#cbd5e1] dark:focus:border-[#e2c06d] focus:outline-none"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-[#0f172a] dark:text-[#f8fafc] block">
                        Kinetic Subtitle Highlight (Word Pop):
                      </label>
                      <input
                        type="text"
                        value={currentScene.captionHighlight}
                        onChange={e => {
                          const updated = [...storyboard.scenes];
                          updated[activeSceneIndex].captionHighlight = e.target.value;
                          setStoryboard(prev => ({ ...prev, scenes: updated }));
                        }}
                        className="w-full px-3 py-2 rounded-xl bg-white dark:bg-[#0f172a] border border-[#e2e8f0] dark:border-[#1e293b] text-xs font-bold text-[#8c6d1f] dark:text-[#e2c06d] focus:border-[#cbd5e1] dark:focus:border-[#e2c06d] focus:outline-none"
                      />
                    </div>
                  </div>
                </div>

                {/* Director's B-Roll Suggestions & Music Cue */}
                <div className="p-4 bg-white dark:bg-[#0f172a] border border-[#e2e8f0] dark:border-[#1e293b] rounded-2xl space-y-2">
                  <span className="text-xs font-bold text-[#0f172a] dark:text-[#f8fafc] block">
                    🎬 Recommended B-Roll Footage & Cutaways:
                  </span>
                  <ul className="text-xs text-[#475569] dark:text-[#cbd5e1] space-y-1 list-disc pl-4">
                    {storyboard.bRollSuggestions.map((bRoll, i) => (
                      <li key={i}>{bRoll}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB: YouTube Viral Suite & High-CTR 1280x720 Thumbnail Studio */}
      {activeTab === 'youtube' && (
        <div className="space-y-8">
          <div className="p-6 bg-white dark:bg-[#0f172a] border border-[#e2e8f0] dark:border-[#1e293b] rounded-2xl shadow-xl space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#e2e8f0] dark:border-[#1e293b] pb-4">
              <div>
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-[#ff0000]/20 flex items-center justify-center border border-[#ff0000]/40">
                    <Tv className="w-4 h-4 text-[#ff0000]" />
                  </div>
                  <h3 className="font-heading font-bold text-base text-[#0f172a] dark:text-[#f8fafc]">
                    YouTube Viral Suite & High-CTR 1280×720 Thumbnail Engine
                  </h3>
                </div>
                <p className="text-xs text-[#475569] dark:text-[#cbd5e1]">
                  Generate studio-grade 1280×720 YouTube Thumbnails with 14px outer text strokes, verified high-CTR titles, timestamped chapters, tags, and pinned comments.
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={downloadYouTubeThumbnail}
                  className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#ff0000] to-[#dc2626] hover:from-[#ef4444] hover:to-[#b91c1c] text-white text-xs font-black flex items-center gap-1.5 shadow-[0_0_20px_rgba(255,0,0,0.35)] transition-all"
                >
                  <Download className="w-4 h-4" />
                  <span>Download 1280×720 Thumbnail (PNG)</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    const fullPkg = `YOUTUBE TITLE:\n${ytThumbnailTitle} — ${ytThumbnailSubtitle}\n\nTIMESTAMPS & CHAPTERS:\n${ytChapters}\n\nPINNED COMMENT:\n${ytPinnedComment}\n\nTAGS:\n${ytTags}`;
                    handleCopy(fullPkg, 'yt-full-package');
                  }}
                  className="px-3.5 py-2 rounded-xl bg-white dark:bg-[#0f172a] hover:bg-[#f1f5f9] dark:hover:bg-[#1e293b] text-xs font-bold text-[#0f172a] dark:text-[#f8fafc] border border-[#e2e8f0] dark:border-[#1e293b] flex items-center gap-1.5 transition-all"
                >
                  <Copy className="w-3.5 h-3.5 text-[#0f172a] dark:text-[#f8fafc]" />
                  <span>{copiedKey === 'yt-full-package' ? 'Copied Full Package!' : 'Copy Complete SEO Suite'}</span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start">
              {/* Left Column: 1280x720 Thumbnail Canvas & Mobile Feed Simulator */}
              <div className="xl:col-span-7 space-y-6">
                {/* 16:9 Live Canvas Display */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span className="text-[#0f172a] dark:text-[#f8fafc] flex items-center gap-1.5">
                      <Eye className="w-3.5 h-3.5 text-[#ff0000]" />
                      <span>Live 1280×720 HD Thumbnail Canvas (YouTube Compliant)</span>
                    </span>
                    <span className="text-[10px] text-[#0f172a] dark:text-[#f8fafc] font-mono uppercase bg-[#0f172a]/15 px-2 py-0.5 rounded border border-[#cbd5e1]/30 dark:border-[#334155]/30">
                      High CTR: Outer Text Stroke Active
                    </span>
                  </div>

                  <div className="relative w-full aspect-video bg-white dark:bg-[#0f172a] rounded-2xl border-2 border-[#e2e8f0] dark:border-[#1e293b] shadow-[0_0_40px_rgba(255,0,0,0.12)] overflow-hidden flex items-center justify-center group">
                    <canvas
                      ref={ytCanvasRef}
                      className="w-full h-full object-cover"
                    />

                    {/* YouTube Player Center Overlay (Hover Hint) */}
                    <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none">
                      <div className="w-16 h-12 bg-[#ff0000] rounded-2xl flex items-center justify-center shadow-2xl">
                        <Play className="w-7 h-7 text-white fill-white translate-x-0.5" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* YouTube Mobile App Search Feed Simulator (Verifies Mobile Legibility) */}
                <div className="p-4 bg-white dark:bg-[#0f172a] border border-[#e2e8f0] dark:border-[#1e293b] rounded-2xl space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold text-[#ff4444] uppercase tracking-wider flex items-center gap-1.5">
                      <Smartphone className="w-3.5 h-3.5" />
                      YouTube Mobile App Search Preview
                    </span>
                    <span className="text-[10px] text-[#475569] dark:text-[#cbd5e1] font-mono">
                      Scale Test: Readable at 140px
                    </span>
                  </div>

                  <div className="p-3 bg-white dark:bg-[#0f172a] rounded-xl border border-[#e2e8f0] dark:border-[#1e293b] flex items-start gap-3">
                    {/* Shrunk Down Thumbnail */}
                    <div className="relative w-[130px] sm:w-[150px] aspect-video rounded-lg overflow-hidden bg-black shrink-0 border border-[#e2e8f0] dark:border-[#1e293b]">
                      <img
                        src={ytBackdropUrl}
                        alt="Mobile Thumb"
                        className="w-full h-full object-cover opacity-80"
                      />
                      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent p-1 flex flex-col justify-between">
                        <span className="text-[7px] font-black text-[#8c6d1f] dark:text-[#e2c06d] leading-tight line-clamp-2 uppercase">
                          {ytThumbnailTitle}
                        </span>
                        <div className="flex justify-end">
                          <span className="text-[7px] font-mono bg-black/90 text-white px-1 rounded">
                            {ytVideoLength}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Video Metadata in Search Result */}
                    <div className="space-y-1 min-w-0 flex-1">
                      <h4 className="text-xs font-bold text-[#0f172a] dark:text-[#f8fafc] line-clamp-2 leading-snug">
                        {ytThumbnailTitle}: {ytThumbnailSubtitle} (2026 Masterclass)
                      </h4>
                      <p className="text-[10px] text-[#475569] dark:text-[#cbd5e1] flex items-center gap-1">
                        <span>Ghazi Wazir • Bab Al-Khaleej</span>
                        <CheckCircle2 className="w-3 h-3 text-[#0f172a] dark:text-[#f8fafc] inline" />
                      </p>
                      <p className="text-[9px] text-[#64748b] dark:text-[#94a3b8] font-mono">
                        48K views • 2 days ago • Official Sijilat CR Blueprint
                      </p>
                    </div>
                  </div>
                </div>

                {/* Thumbnail Controls Form */}
                <div className="p-5 bg-white dark:bg-[#0f172a] border border-[#e2e8f0] dark:border-[#1e293b] rounded-2xl space-y-4">
                  <span className="text-xs font-bold text-[#0f172a] dark:text-[#f8fafc] flex items-center gap-1.5 border-b border-[#e2e8f0] dark:border-[#1e293b] pb-2">
                    <SlidersHorizontal className="w-4 h-4 text-[#ff0000]" />
                    <span>Thumbnail Typography & High-CTR Presets</span>
                  </span>

                  <div className="space-y-3">
                    {/* Shock Title */}
                    <div className="space-y-1">
                      <div className="flex justify-between items-center text-xs">
                        <label className="font-semibold text-[#0f172a] dark:text-[#f8fafc]">Main Shock Headline (Huge 84px):</label>
                        <span className="text-[10px] text-[#475569] dark:text-[#cbd5e1] font-mono">{ytThumbnailTitle.length} chars (Best: under 25)</span>
                      </div>
                      <input
                        type="text"
                        value={ytThumbnailTitle}
                        onChange={(e) => setYtThumbnailTitle(e.target.value.toUpperCase())}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-[#0f172a] border border-[#e2e8f0] dark:border-[#1e293b] text-[#8c6d1f] dark:text-[#e2c06d] font-black text-sm uppercase tracking-wide focus:border-[#ff0000] outline-none"
                      />
                    </div>

                    {/* Subtitle */}
                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-[#0f172a] dark:text-[#f8fafc] block">
                        Subtitle Context Banner:
                      </label>
                      <input
                        type="text"
                        value={ytThumbnailSubtitle}
                        onChange={(e) => setYtThumbnailSubtitle(e.target.value)}
                        className="w-full px-3.5 py-2 rounded-xl bg-white dark:bg-[#0f172a] border border-[#e2e8f0] dark:border-[#1e293b] text-[#0f172a] dark:text-[#f8fafc] text-xs font-semibold focus:border-[#ff0000] outline-none"
                      />
                    </div>

                    {/* Viral Sticker Badge */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-[#0f172a] dark:text-[#f8fafc] block">
                        Viral Sticker Badge (Top-Left):
                      </label>
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={ytBadgeText}
                          onChange={(e) => setYtBadgeText(e.target.value)}
                          className="flex-1 px-3.5 py-2 rounded-xl bg-white dark:bg-[#0f172a] border border-[#e2e8f0] dark:border-[#1e293b] text-[#ef4444] font-black text-xs uppercase focus:border-[#ff0000] outline-none"
                        />
                        <button
                          type="button"
                          onClick={() => setYtBadgeText('🔴 EXPOSED')}
                          className="px-2.5 py-1 rounded-lg bg-[#ef4444]/20 text-[#ef4444] text-[10px] font-bold border border-[#ef4444]/40"
                        >
                          EXPOSED
                        </button>
                        <button
                          type="button"
                          onClick={() => setYtBadgeText('⚠️ MUST WATCH')}
                          className="px-2.5 py-1 rounded-lg bg-[#facc15]/20 text-[#8c6d1f] dark:text-[#e2c06d] text-[10px] font-bold border border-[#facc15]/40"
                        >
                          MUST WATCH
                        </button>
                        <button
                          type="button"
                          onClick={() => setYtBadgeText('⚡ 100% OWNERSHIP')}
                          className="px-2.5 py-1 rounded-lg bg-[#0f172a]/20 text-[#1e293b] dark:text-[#e2e8f0] text-[10px] font-bold border border-[#cbd5e1]/40 dark:border-[#334155]/40"
                        >
                          OWNERSHIP
                        </button>
                      </div>
                    </div>

                    {/* Color Theme Selector */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-[#0f172a] dark:text-[#f8fafc] block">
                        High-Contrast Color Theme:
                      </label>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                        {[
                          { id: 'beast_yellow', label: '🟡 MrBeast Yellow', bg: 'bg-[#facc15]/20 text-[#8c6d1f] dark:text-[#e2c06d] border-[#facc15]' },
                          { id: 'warning_red', label: '🔴 Warning Alert', bg: 'bg-[#ef4444]/20 text-[#ef4444] border-[#ef4444]' },
                          { id: 'luxury_gold', label: '👑 Luxury Gold', bg: 'bg-[#9a7422]/20 text-[#8c6d1f] dark:text-[#e2c06d] border-[#cbd5e1] dark:border-[#334155]' },
                          { id: 'neon_matrix', label: '⚡ Cyber Azure', bg: 'bg-[#0f172a]/20 text-[#0f172a] dark:text-[#f8fafc] border-[#cbd5e1] dark:border-[#334155]' }
                        ].map(t => (
                          <button
                            key={t.id}
                            type="button"
                            onClick={() => setYtTheme(t.id as any)}
                            className={`p-2 rounded-xl text-xs font-bold border transition-all ${
                              ytTheme === t.id ? `${t.bg} shadow-md` : 'bg-white dark:bg-[#0f172a] text-[#475569] dark:text-[#cbd5e1] border-[#e2e8f0] dark:border-[#1e293b]'
                            }`}
                          >
                            {t.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Photographic Backdrop Presets */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-[#0f172a] dark:text-[#f8fafc] block">
                        Photographic Backdrop Preset:
                      </label>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                        {MEDIA_PRESETS.slice(0, 4).map(p => (
                          <button
                            key={p.id}
                            type="button"
                            onClick={() => setYtBackdropUrl(p.url)}
                            className={`p-2 rounded-xl text-left border transition-all ${
                              ytBackdropUrl === p.url
                                ? 'bg-[#f1f5f9] dark:bg-[#1e293b] border-[#ff0000] text-[#ff4444]'
                                : 'bg-white dark:bg-[#0f172a] border-[#e2e8f0] dark:border-[#1e293b] text-[#475569] dark:text-[#cbd5e1] hover:text-[#0f172a] dark:hover:text-white'
                            }`}
                          >
                            <span className="text-[10px] font-bold block truncate">{p.name}</span>
                            <span className="text-[8px] text-[#64748b] dark:text-[#94a3b8] block">{p.tag}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: High-CTR Titles, Timestamped Chapters, Tags & Pinned Comments */}
              <div className="xl:col-span-5 space-y-6">
                {/* 1. Viral Titles Suite */}
                <div className="p-5 bg-white dark:bg-[#0f172a] border border-[#e2e8f0] dark:border-[#1e293b] rounded-2xl space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-[#0f172a] dark:text-[#f8fafc] flex items-center gap-1.5">
                      <Flame className="w-4 h-4 text-[#ff0000]" />
                      <span>High-CTR YouTube Title Suggestions</span>
                    </span>
                    <span className="text-[10px] px-2 py-0.5 rounded bg-[#ff0000]/20 text-[#ff4444] font-bold">
                      98% Hook Score
                    </span>
                  </div>

                  <div className="space-y-2">
                    {ytTitleSuggestions.map((title, i) => (
                      <div
                        key={i}
                        className="p-3 rounded-xl bg-white dark:bg-[#0f172a] border border-[#e2e8f0] dark:border-[#1e293b] hover:border-[#ff0000]/60 transition-all space-y-2"
                      >
                        <p className="text-xs font-bold text-[#0f172a] dark:text-[#f8fafc] leading-snug">{title}</p>
                        <div className="flex items-center justify-between pt-1 border-t border-[#e2e8f0]/60 dark:border-[#1e293b]/60">
                          <span className="text-[10px] text-[#0f172a] dark:text-[#f8fafc] font-mono">
                            {i === 0 ? 'Curiosity Hook (Best CTR)' : i === 1 ? 'Contrarian Warning' : i === 2 ? 'Cost Comparison' : 'Step-by-Step Blueprint'}
                          </span>
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => {
                                const clean = title.split('(')[0].trim();
                                setYtThumbnailTitle(clean.length > 28 ? clean.slice(0, 28) : clean);
                                if (title.includes('(')) {
                                  const sub = title.split('(')[1].replace(')', '');
                                  setYtThumbnailSubtitle(sub);
                                }
                              }}
                              className="text-[10px] font-bold text-[#ff4444] hover:underline"
                            >
                              Use on Canvas
                            </button>
                            <button
                              type="button"
                              onClick={() => handleCopy(title, `yt-title-${i}`)}
                              className="text-[10px] font-bold text-[#0f172a] dark:text-[#f8fafc] hover:underline"
                            >
                              {copiedKey === `yt-title-${i}` ? 'Copied!' : 'Copy'}
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 2. Timestamped Video Chapters */}
                <div className="p-5 bg-white dark:bg-[#0f172a] border border-[#e2e8f0] dark:border-[#1e293b] rounded-2xl space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-[#0f172a] dark:text-[#f8fafc] flex items-center gap-1.5">
                      <Clock className="w-4 h-4 text-[#0f172a] dark:text-[#f8fafc]" />
                      <span>Timestamped Chapters (Auto-Parsed by YouTube)</span>
                    </span>
                    <button
                      type="button"
                      onClick={() => handleCopy(ytChapters, 'yt-chapters')}
                      className="text-[11px] font-bold text-[#0f172a] dark:text-[#f8fafc] hover:underline flex items-center gap-1"
                    >
                      <Copy className="w-3 h-3" />
                      <span>{copiedKey === 'yt-chapters' ? 'Copied Chapters!' : 'Copy Chapters'}</span>
                    </button>
                  </div>
                  <textarea
                    rows={6}
                    value={ytChapters}
                    onChange={(e) => setYtChapters(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-white dark:bg-[#0f172a] border border-[#e2e8f0] dark:border-[#1e293b] text-xs text-[#475569] dark:text-[#cbd5e1] font-mono leading-relaxed focus:border-[#cbd5e1] dark:focus:border-[#e2c06d] outline-none"
                  />
                </div>

                {/* 3. Viral Pinned Comment */}
                <div className="p-5 bg-white dark:bg-[#0f172a] border border-[#e2e8f0] dark:border-[#1e293b] rounded-2xl space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-[#0f172a] dark:text-[#f8fafc] flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4 text-[#0f172a] dark:text-[#f8fafc]" />
                      <span>High-Conversion Pinned Comment</span>
                    </span>
                    <button
                      type="button"
                      onClick={() => handleCopy(ytPinnedComment, 'yt-pinned')}
                      className="text-[11px] font-bold text-[#0f172a] dark:text-[#f8fafc] hover:underline flex items-center gap-1"
                    >
                      <Copy className="w-3 h-3" />
                      <span>{copiedKey === 'yt-pinned' ? 'Copied Comment!' : 'Copy Pinned Comment'}</span>
                    </button>
                  </div>
                  <textarea
                    rows={4}
                    value={ytPinnedComment}
                    onChange={(e) => setYtPinnedComment(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-white dark:bg-[#0f172a] border border-[#e2e8f0] dark:border-[#1e293b] text-xs text-[#475569] dark:text-[#cbd5e1] leading-relaxed focus:border-[#cbd5e1] dark:focus:border-[#e2c06d] outline-none"
                  />
                </div>

                {/* 4. YouTube SEO Search Tags */}
                <div className="p-5 bg-white dark:bg-[#0f172a] border border-[#e2e8f0] dark:border-[#1e293b] rounded-2xl space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-[#0f172a] dark:text-[#f8fafc] flex items-center gap-1.5">
                      <Hash className="w-4 h-4 text-[#d4af37]" />
                      <span>YouTube Studio Tags (Comma-Separated)</span>
                    </span>
                    <button
                      type="button"
                      onClick={() => handleCopy(ytTags, 'yt-tags')}
                      className="text-[11px] font-bold text-[#d4af37] hover:underline flex items-center gap-1"
                    >
                      <Copy className="w-3 h-3" />
                      <span>{copiedKey === 'yt-tags' ? 'Copied All Tags!' : 'Copy Tags'}</span>
                    </button>
                  </div>
                  <textarea
                    rows={3}
                    value={ytTags}
                    onChange={(e) => setYtTags(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-white dark:bg-[#0f172a] border border-[#e2e8f0] dark:border-[#1e293b] text-[11px] text-[#475569] dark:text-[#cbd5e1] font-mono leading-relaxed focus:border-[#cbd5e1] dark:focus:border-[#e2c06d] outline-none"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: Brand Graphic & Image Studio (Upgraded with 5 layout templates & stickers) */}
      {activeTab === 'graphics' && (
        <div className="space-y-8">
          <div className="p-6 bg-white dark:bg-[#0f172a] border border-[#e2e8f0] dark:border-[#1e293b] rounded-2xl shadow-xl space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#e2e8f0] dark:border-[#1e293b] pb-4">
              <div>
                <div className="flex items-center gap-2">
                  <Palette className="w-5 h-5 text-[#8c6d1f] dark:text-[#e2c06d]" />
                  <h3 className="font-heading font-bold text-base text-[#0f172a] dark:text-[#f8fafc]">
                    Corporate Brand Graphic & Image Studio
                  </h3>
                </div>
                <p className="text-xs text-[#475569] dark:text-[#cbd5e1]">
                  Design high-converting visual assets adhering strictly to Bab Al-Khaleej & Back for Brand LLC guidelines.
                </p>
              </div>

              {/* Export Controls */}
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={downloadPNG}
                  className="px-3.5 py-2 rounded-xl bg-[#0f172a] hover:bg-[#0f172a] text-white text-xs font-bold flex items-center gap-1.5 shadow-md transition-all"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download Ultra High-Res PNG (2x)</span>
                </button>

                <button
                  type="button"
                  onClick={downloadSVG}
                  className="px-3.5 py-2 rounded-xl bg-[#f1f5f9] dark:bg-[#1e293b] hover:bg-[#e2e8f0] dark:hover:bg-[#334155] text-xs font-semibold text-[#0f172a] dark:text-[#f8fafc] border border-[#cbd5e1]/30 dark:border-[#334155]/30 flex items-center gap-1.5 transition-all"
                >
                  <Download className="w-3.5 h-3.5 text-[#0f172a] dark:text-[#f8fafc]" />
                  <span>Download Vector SVG</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleGenerateFreeImage()}
                  disabled={generatingAiImage}
                  className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#d4af37] via-[#e8c872] to-[#f59e0b] hover:opacity-95 text-white text-xs font-black uppercase tracking-wider flex items-center gap-1.5 shadow-[0_0_20px_rgba(212,175,55,0.3)] transition-all disabled:opacity-50"
                >
                  <Sparkles className={`w-3.5 h-3.5 ${generatingAiImage ? 'animate-spin' : ''}`} />
                  <span>{generatingAiImage ? 'Generating AI Image...' : '✨ Generate Free AI Image'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleCopy(aiImagePrompt, 'ai_prompt')}
                  className="px-3.5 py-2 rounded-xl bg-white dark:bg-[#0f172a] hover:bg-[#f1f5f9] dark:hover:bg-[#1e293b] text-xs font-semibold text-[#8c6d1f] dark:text-[#e2c06d] border border-[#cbd5e1]/40 dark:border-[#334155]/40 flex items-center gap-1.5 transition-all"
                >
                  <Sparkle className="w-3.5 h-3.5" />
                  <span>{copiedKey === 'ai_prompt' ? 'Copied Prompt!' : 'Copy AI Prompt'}</span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Controls Column (Left) */}
              <div className="lg:col-span-5 space-y-5">
                {/* Free AI Image Generation Panel */}
                <div className="p-4 bg-gradient-to-br from-[#1a233a] via-[#101728] to-[#f1f5f9] dark:to-[#1e293b] border border-[#cbd5e1]/40 dark:border-[#334155]/40 rounded-2xl shadow-xl space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-[#0f172a] dark:text-[#f8fafc] uppercase tracking-wider flex items-center gap-1.5">
                      <Wand2 className="w-4 h-4 text-[#0f172a] dark:text-[#f8fafc]" />
                      Free AI Image Generation API
                    </span>
                    <span className="text-[9px] px-2 py-0.5 rounded-full bg-[#0f172a]/20 text-[#0f172a] dark:text-[#f8fafc] border border-[#cbd5e1]/40 dark:border-[#334155]/40 font-bold uppercase">
                      Free & Unlimited
                    </span>
                  </div>

                  {/* Prompt Textarea */}
                  <div className="space-y-1">
                    <div className="flex items-center justify-between">
                      <label className="text-[11px] font-semibold text-[#0f172a] dark:text-[#f8fafc]">Image Prompt:</label>
                      <button
                        type="button"
                        onClick={() => {
                          const p = `Ultra-detailed executive graphic for ${topic || 'Bahrain Corporate Formation'}. Cinematic lighting, luxury obsidian glass office in Bahrain Financial Harbour, 8k resolution.`;
                          setAiImagePrompt(p);
                        }}
                        className="text-[10px] text-[#0f172a] dark:text-[#f8fafc] hover:underline"
                      >
                        Craft from Topic
                      </button>
                    </div>
                    <textarea
                      rows={3}
                      value={aiImagePrompt}
                      onChange={e => setAiImagePrompt(e.target.value)}
                      placeholder="Describe the image you want the AI to generate..."
                      className="w-full p-2.5 rounded-xl bg-white dark:bg-[#0f172a] border border-[#e2e8f0] dark:border-[#1e293b] text-xs text-[#0f172a] dark:text-[#f8fafc] placeholder-[#94a3b8] dark:placeholder-[#64748b] focus:border-[#cbd5e1] dark:focus:border-[#e2c06d] focus:outline-none resize-none"
                    />
                  </div>

                  {/* Style Chips */}
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-semibold text-[#0f172a] dark:text-[#f8fafc] block">Style Preset:</label>
                    <div className="grid grid-cols-2 gap-1.5">
                      {[
                        { id: 'executive_luxury', label: '👑 Luxury Executive', desc: 'Gold & Obsidian' },
                        { id: 'cyber_matrix', label: '⚡ Cyber AI & GEO', desc: 'Neon Neural Grid' },
                        { id: 'bahrain_corporate', label: '🇧🇭 Bahrain Towers', desc: 'Harbour Skyline' },
                        { id: 'studio_minimal', label: '🎯 Minimal Studio', desc: 'High Contrast' }
                      ].map(st => (
                        <button
                          key={st.id}
                          type="button"
                          onClick={() => setAiImageStyle(st.id as any)}
                          className={`p-2 rounded-xl text-left border transition-all ${
                            aiImageStyle === st.id
                              ? 'bg-[#f1f5f9] dark:bg-[#1e293b] border-[#cbd5e1] dark:border-[#334155] text-[#0f172a] dark:text-[#f8fafc]'
                              : 'bg-white dark:bg-[#0f172a] border-[#e2e8f0] dark:border-[#1e293b] text-[#475569] dark:text-[#cbd5e1] hover:text-[#0f172a] dark:hover:text-white'
                          }`}
                        >
                          <span className="text-[11px] font-bold block">{st.label}</span>
                          <span className="text-[9px] text-[#64748b] dark:text-[#94a3b8] block">{st.desc}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Aspect Ratio & Engine */}
                  <div className="grid grid-cols-2 gap-3 pt-1">
                    <div className="space-y-1">
                      <label className="text-[11px] font-semibold text-[#0f172a] dark:text-[#f8fafc] block">Aspect Ratio:</label>
                      <select
                        value={aiImageAspect}
                        onChange={e => setAiImageAspect(e.target.value as any)}
                        className="w-full px-2.5 py-1.5 rounded-xl bg-white dark:bg-[#0f172a] border border-[#e2e8f0] dark:border-[#1e293b] text-xs text-[#0f172a] dark:text-[#f8fafc] focus:outline-none"
                      >
                        <option value="1:1">1:1 Square (Feed)</option>
                        <option value="16:9">16:9 Cinema (X/YouTube)</option>
                        <option value="9:16">9:16 Vertical (Shorts/Reels)</option>
                        <option value="4:5">4:5 Portrait (Instagram)</option>
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[11px] font-semibold text-[#0f172a] dark:text-[#f8fafc] block">Visual Engine:</label>
                      <select
                        value={aiImageEngine}
                        onChange={e => setAiImageEngine(e.target.value as any)}
                        className="w-full px-2.5 py-1.5 rounded-xl bg-white dark:bg-[#0f172a] border border-[#e2e8f0] dark:border-[#1e293b] text-xs text-[#0f172a] dark:text-[#f8fafc] focus:outline-none"
                      >
                        <option value="auto_studio">Smart Free Studio (FLUX + Domain HD + Wikimedia)</option>
                        <option value="studio_curated">Curated Domain HD (Instant Bahrain &amp; AI)</option>
                        <option value="wikimedia">Wikimedia Commons Manama &amp; Global API</option>
                        <option value="openverse">Openverse Free HD Stock API</option>
                        <option value="pollinations">Pollinations FLUX (Server-Verified)</option>
                        <option value="gemini-3.1-flash-lite-image">Gemini Image AI (Billing Key)</option>
                      </select>
                    </div>
                  </div>

                  {/* Generate Button */}
                  <button
                    type="button"
                    onClick={() => handleGenerateFreeImage()}
                    disabled={generatingAiImage}
                    className="w-full py-3 rounded-xl bg-gradient-to-r from-[#0f172a] to-[#1e293b] hover:from-[#1e293b] hover:to-[#0f172a] border border-[#b48a32]/70 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-md transition-all disabled:opacity-50"
                  >
                    <Sparkles className={`w-4 h-4 ${generatingAiImage ? 'animate-spin' : ''}`} />
                    <span>{generatingAiImage ? 'Verifying & Generating HD Visual...' : '✨ Generate Verified HD Visual'}</span>
                  </button>

                  {/* Last Generated Image Card */}
                  {lastGeneratedImage && (
                    <div className="p-3 bg-white dark:bg-[#0f172a] border border-[#cbd5e1]/30 dark:border-[#334155]/30 rounded-xl space-y-2.5 animate-fade-in">
                      <div className="flex items-center justify-between text-[10px]">
                        <span className="font-bold text-[#0f172a] dark:text-[#f8fafc] uppercase">
                          {lastGeneratedImage.sourceAttribution || lastGeneratedImage.engine}
                        </span>
                        <span className="text-[#475569] dark:text-[#cbd5e1] font-mono">{lastGeneratedImage.aspectRatio}</span>
                      </div>
                      {lastGeneratedImage.note && (
                        <p className="text-[10px] text-[#475569] dark:text-[#cbd5e1] leading-tight">
                          {lastGeneratedImage.note}
                        </p>
                      )}
                      <div className="relative rounded-lg overflow-hidden border border-[#e2e8f0] dark:border-[#1e293b] aspect-video bg-black flex items-center justify-center">
                        <img
                          src={lastGeneratedImage.url}
                          alt="Studio HD Visual"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="grid grid-cols-3 gap-1.5 pt-1">
                        <button
                          type="button"
                          onClick={() => handleApplyImageToGraphic(lastGeneratedImage.url)}
                          className="py-1.5 px-2 rounded-lg bg-[#0f172a] text-white text-[10px] font-bold uppercase tracking-wider hover:bg-[#1e293b] transition-all text-center"
                        >
                          Post Graphic
                        </button>
                        <button
                          type="button"
                          onClick={() => handleApplyImageToVideo(lastGeneratedImage.url)}
                          className="py-1.5 px-2 rounded-lg bg-[#f1f5f9] dark:bg-[#1e293b] text-[#0f172a] dark:text-[#f8fafc] text-[10px] font-bold uppercase tracking-wider hover:bg-[#e2e8f0] dark:hover:bg-[#334155] border border-[#cbd5e1]/30 dark:border-[#334155]/30 transition-all text-center"
                        >
                          Shorts Scene
                        </button>
                        <button
                          type="button"
                          onClick={() => handleApplyImageToYoutube(lastGeneratedImage.url)}
                          className="py-1.5 px-2 rounded-lg bg-[#f1f5f9] dark:bg-[#1e293b] text-[#0f172a] dark:text-[#f8fafc] text-[10px] font-bold uppercase tracking-wider hover:bg-[#e2e8f0] dark:hover:bg-[#334155] border border-[#cbd5e1]/30 dark:border-[#334155]/30 transition-all text-center"
                        >
                          YT Thumb
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Recent History Reel */}
                  {generatedImagesHistory.length > 1 && (
                    <div className="space-y-1.5 pt-1 border-t border-[#e2e8f0] dark:border-[#1e293b]">
                      <span className="text-[10px] uppercase font-bold text-[#475569] dark:text-[#cbd5e1] block">Recent Verified Visuals:</span>
                      <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
                        {generatedImagesHistory.slice(0, 8).map((img, idx) => (
                          <button
                            key={img.id || idx}
                            type="button"
                            onClick={() => {
                              setLastGeneratedImage(img);
                              handleApplyImageToGraphic(img.url);
                            }}
                            className="w-12 h-12 rounded-lg overflow-hidden border border-[#e2e8f0] dark:border-[#1e293b] hover:border-[#cbd5e1] dark:hover:border-[#e2c06d] flex-shrink-0 transition-all hover:scale-105"
                            title={img.prompt}
                          >
                            <img src={img.url} alt="" className="w-full h-full object-cover" />
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Free Multi-API Stock Photos & Videos Browser (Openverse + Wikimedia Commons) */}
                  <div className="pt-3 border-t border-[#e2e8f0] dark:border-[#1e293b] space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-bold text-[#0f172a] dark:text-[#f8fafc] uppercase tracking-wider flex items-center gap-1.5">
                        <Globe className="w-3.5 h-3.5 text-[#8c6d1f] dark:text-[#e2c06d]" />
                        <span>Free Stock Search (Openverse + Wikimedia)</span>
                      </span>
                    </div>

                    <div className="flex gap-1.5">
                      <input
                        type="text"
                        value={stockQuery}
                        onChange={(e) => setStockQuery(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleSearchStockMedia(stockQuery, stockMediaType)}
                        placeholder="Search Manama, skyline, office, tech..."
                        className="flex-1 px-2.5 py-1.5 rounded-xl bg-white dark:bg-[#0f172a] border border-[#e2e8f0] dark:border-[#1e293b] text-xs text-[#0f172a] dark:text-[#f8fafc] focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => handleSearchStockMedia(stockQuery, stockMediaType)}
                        disabled={searchingStock}
                        className="px-3 py-1.5 rounded-xl bg-[#0f172a] text-white text-xs font-bold flex items-center gap-1 disabled:opacity-50"
                      >
                        <Search className="w-3.5 h-3.5" />
                        <span>{searchingStock ? '...' : 'Search'}</span>
                      </button>
                    </div>

                    <div className="flex flex-wrap gap-1">
                      {['Bahrain Skyline', 'Executive Boardroom', 'AI Technology', 'Corporate Contract'].map(chip => (
                        <button
                          key={chip}
                          type="button"
                          onClick={() => handleSearchStockMedia(chip, 'image')}
                          className="px-2 py-0.5 rounded-md bg-white dark:bg-[#0f172a] border border-[#e2e8f0] dark:border-[#1e293b] text-[10px] font-medium text-[#475569] dark:text-[#cbd5e1] hover:border-[#8c6d1f]"
                        >
                          {chip}
                        </button>
                      ))}
                    </div>

                    {stockResults.length > 0 && (
                      <div className="grid grid-cols-3 gap-2 max-h-[190px] overflow-y-auto pr-1">
                        {stockResults.slice(0, 9).map(item => (
                          <div
                            key={item.id}
                            className="relative group aspect-square rounded-lg overflow-hidden border border-[#e2e8f0] dark:border-[#1e293b] bg-black"
                          >
                            <img src={item.thumbnailUrl} alt={item.title} className="w-full h-full object-cover" />
                            <div className="absolute inset-0 bg-black/75 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-1 p-1">
                              <button
                                type="button"
                                onClick={() => handleApplyImageToGraphic(item.url)}
                                className="w-full py-1 rounded bg-[#e2c06d] text-[#050811] text-[9px] font-bold"
                              >
                                Post Graphic
                              </button>
                              <button
                                type="button"
                                onClick={() => handleApplyImageToYoutube(item.url)}
                                className="w-full py-1 rounded bg-white text-[#050811] text-[9px] font-bold"
                              >
                                YT Thumbnail
                              </button>
                            </div>
                            <span className="absolute bottom-0 inset-x-0 bg-black/70 text-[8px] text-white px-1 py-0.5 truncate pointer-events-none">
                              {item.source}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
                {/* Domain-Matched Studio HD Background Picker + 1-Click Auto-Design Match */}
                <div className="p-3.5 bg-white dark:bg-[#0f172a] border border-[#e2e8f0] dark:border-[#1e293b] rounded-2xl space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-[#0f172a] dark:text-[#f8fafc] flex items-center gap-1.5">
                      <ImageIcon className="w-3.5 h-3.5 text-[#8c6d1f] dark:text-[#e2c06d]" />
                      <span>Topic-Matched Studio HD Backdrops:</span>
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        const targetText = topic.trim() || graphicConfig.headline;
                        const rec = matchDomainDesignToTopic(targetText, entity === 'Both' ? undefined : entity);
                        setGraphicConfig(prev => ({
                          ...prev,
                          backgroundImage: rec.backdropUrl,
                          backgroundStyle: 'photo',
                          template: rec.template,
                          theme: rec.theme,
                          badge: rec.badge,
                          stickerText: rec.stickerText,
                          ctaText: rec.ctaText,
                          authorTag: rec.authorTag
                        }));
                        if (onNotify) onNotify(`Matched "${rec.backdropLabel}" & ${rec.template.replace('_', ' ')} layout!`, 'success');
                      }}
                      className="px-2.5 py-1 rounded-lg bg-[#0f172a] text-[#e2c06d] text-[10px] font-bold hover:opacity-90 transition-all flex items-center gap-1"
                    >
                      <Sparkles className="w-3 h-3" />
                      <span>Match Design to Topic</span>
                    </button>
                  </div>

                  <div className="grid grid-cols-3 gap-2">
                    {MEDIA_PRESETS.filter(p => p.url && p.url !== 'canvas_loop' && !p.url.startsWith('/api/')).map(preset => {
                      const active = graphicConfig.backgroundImage === preset.url;
                      return (
                        <button
                          key={preset.id}
                          type="button"
                          onClick={() => handleApplyImageToGraphic(preset.url)}
                          className={`group relative rounded-xl overflow-hidden border text-left transition-all ${
                            active
                              ? 'border-[#d4af37] ring-2 ring-[#d4af37]/40'
                              : 'border-[#e2e8f0] dark:border-[#1e293b] hover:border-[#d4af37]/50'
                          }`}
                          title={preset.description}
                        >
                          <div className="aspect-[16/10] w-full bg-[#090d16] overflow-hidden">
                            <img src={preset.url} alt={preset.shortName} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                          </div>
                          <div className="px-1.5 py-1 bg-[#090d16]/90 text-[9px] font-bold text-white truncate">
                            {preset.shortName}
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  <div className="flex items-center gap-3 pt-1">
                    <span className="text-[11px] font-semibold text-[#475569] dark:text-[#cbd5e1] whitespace-nowrap">
                      Photo Contrast Scrim ({Math.round((graphicConfig.backgroundOverlay ?? 0.56) * 100)}%):
                    </span>
                    <input
                      type="range"
                      min="25"
                      max="85"
                      value={Math.round((graphicConfig.backgroundOverlay ?? 0.56) * 100)}
                      onChange={e => setGraphicConfig(prev => ({ ...prev, backgroundOverlay: Number(e.target.value) / 100 }))}
                      className="w-full accent-[#d4af37]"
                    />
                  </div>
                </div>

                {/* Visual Layout Template Switcher */}
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-[#0f172a] dark:text-[#f8fafc] block">
                    1. Visual Layout Template:
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {[
                      { id: 'executive_spotlight', label: 'Executive Spotlight', desc: 'Asymmetric split + portrait' },
                      { id: 'data_matrix', label: 'Data & AI Matrix', desc: 'Grid + 2 metric callouts' },
                      { id: 'statutory_gazette', label: 'Statutory Gazette', desc: 'Serif brief + double frame' },
                      { id: 'contrarian_quote', label: 'Contrarian Quote', desc: 'Editorial centered quote' },
                      { id: 'carousel_slide', label: 'Carousel Slide', desc: 'Slide 01/05 + takeaways' }
                    ].map(tpl => (
                      <button
                        key={tpl.id}
                        type="button"
                        onClick={() => setGraphicConfig(prev => ({ ...prev, template: tpl.id as GraphicTemplate }))}
                        className={`p-2.5 rounded-xl border text-left transition-all ${
                          graphicConfig.template === tpl.id
                            ? 'bg-[#f1f5f9] dark:bg-[#1e293b] border-[#d4af37] text-[#0f172a] dark:text-[#f8fafc]'
                            : 'bg-white dark:bg-[#0f172a] border-[#e2e8f0] dark:border-[#1e293b] text-[#475569] dark:text-[#cbd5e1] hover:text-[#0f172a] dark:hover:text-white'
                        }`}
                      >
                        <span className="text-xs font-bold block">{tpl.label}</span>
                        <span className="text-[9px] text-[#64748b] dark:text-[#94a3b8] block">{tpl.desc}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Brand Theme Selector */}
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-[#0f172a] dark:text-[#f8fafc] block">
                    2. Corporate Brand Theme & Palette:
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    <button
                      type="button"
                      onClick={() => setGraphicConfig(prev => ({ ...prev, theme: 'gold_luxury', authorTag: 'Ghazi Wazir | CEO Bab Al-Khaleej' }))}
                      className={`p-3 rounded-xl border text-left transition-all ${
                        graphicConfig.theme === 'gold_luxury'
                          ? 'bg-[#f1f5f9] dark:bg-[#1e293b] border-[#d4af37] shadow-[0_0_15px_rgba(212,175,55,0.2)]'
                          : 'bg-white dark:bg-[#0f172a] border-[#e2e8f0] dark:border-[#1e293b] hover:border-[#cbd5e1] dark:hover:border-[#e2c06d]'
                      }`}
                    >
                      <div className="flex items-center gap-1.5 mb-1">
                        <span className="w-3 h-3 rounded-full bg-[#9a7422]" />
                        <span className="text-xs font-bold text-[#8c6d1f] dark:text-[#e2c06d]">Bab Al-Khaleej</span>
                      </div>
                      <span className="text-[10px] text-[#475569] dark:text-[#cbd5e1] block">Royal Gold & Obsidian</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setGraphicConfig(prev => ({ ...prev, theme: 'cyber_azure', authorTag: 'Ghazi Wazir | Back for Brand LLC' }))}
                      className={`p-3 rounded-xl border text-left transition-all ${
                        graphicConfig.theme === 'cyber_azure'
                          ? 'bg-[#f1f5f9] dark:bg-[#1e293b] border-[#38bdf8] shadow-[0_0_15px_rgba(56,189,248,0.2)]'
                          : 'bg-white dark:bg-[#0f172a] border-[#e2e8f0] dark:border-[#1e293b] hover:border-[#cbd5e1] dark:hover:border-[#e2c06d]'
                      }`}
                    >
                      <div className="flex items-center gap-1.5 mb-1">
                        <span className="w-3 h-3 rounded-full bg-[#0f172a]" />
                        <span className="text-xs font-bold text-[#0f172a] dark:text-[#f8fafc]">Back for Brand</span>
                      </div>
                      <span className="text-[10px] text-[#475569] dark:text-[#cbd5e1] block">Cyber Azure & Slate</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setGraphicConfig(prev => ({ ...prev, theme: 'executive_sovereign', authorTag: 'Ghazi Wazir | Executive Ecosystem' }))}
                      className={`p-3 rounded-xl border text-left transition-all ${
                        graphicConfig.theme === 'executive_sovereign'
                          ? 'bg-[#f1f5f9] dark:bg-[#1e293b] border-[#a855f7] shadow-[0_0_15px_rgba(168,85,247,0.2)]'
                          : 'bg-white dark:bg-[#0f172a] border-[#e2e8f0] dark:border-[#1e293b] hover:border-[#a855f7]/40'
                      }`}
                    >
                      <div className="flex items-center gap-1.5 mb-1">
                        <span className="w-3 h-3 rounded-full bg-gradient-to-r from-[#d4af37] to-[#334155]" />
                        <span className="text-xs font-bold text-[#0f172a] dark:text-[#f8fafc]">Executive Hub</span>
                      </div>
                      <span className="text-[10px] text-[#475569] dark:text-[#cbd5e1] block">Dual Prestige Sovereign</span>
                    </button>
                  </div>
                </div>

                {/* Aspect Ratio Selector */}
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-[#0f172a] dark:text-[#f8fafc] block">
                    3. Platform Canvas Dimensions:
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {[
                      { id: '1:1', label: '1:1 Square', note: 'Meta / IG / LinkedIn' },
                      { id: '9:16', label: '9:16 Vertical', note: 'Snapchat / TikTok' },
                      { id: '16:9', label: '16:9 Landscape', note: 'YouTube / X Card' },
                      { id: '1.91:1', label: '1.91:1 Banner', note: 'LinkedIn Header' }
                    ].map(r => (
                      <button
                        key={r.id}
                        type="button"
                        onClick={() => setGraphicConfig(prev => ({ ...prev, aspectRatio: r.id as GraphicAspectRatio }))}
                        className={`p-2.5 rounded-xl border text-center transition-all ${
                          graphicConfig.aspectRatio === r.id
                            ? 'bg-[#f1f5f9] dark:bg-[#1e293b] border-[#d4af37] text-[#0f172a] dark:text-[#f8fafc]'
                            : 'bg-white dark:bg-[#0f172a] border-[#e2e8f0] dark:border-[#1e293b] text-[#475569] dark:text-[#cbd5e1] hover:text-[#0f172a] dark:hover:text-white'
                        }`}
                      >
                        <span className="text-xs font-bold block">{r.label}</span>
                        <span className="text-[9px] text-[#64748b] dark:text-[#94a3b8] block">{r.note}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Text Content Inputs */}
                <div className="space-y-3">
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-[#0f172a] dark:text-[#f8fafc] block">Headline Text:</label>
                    <input
                      type="text"
                      value={graphicConfig.headline}
                      onChange={e => setGraphicConfig(prev => ({ ...prev, headline: e.target.value }))}
                      className="w-full px-3.5 py-2 rounded-xl bg-white dark:bg-[#0f172a] border border-[#e2e8f0] dark:border-[#1e293b] text-xs font-bold text-[#0f172a] dark:text-[#f8fafc] focus:border-[#cbd5e1] dark:focus:border-[#e2c06d] focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-[#0f172a] dark:text-[#f8fafc] block">Subheadline / Feature Bullet:</label>
                    <input
                      type="text"
                      value={graphicConfig.subheadline}
                      onChange={e => setGraphicConfig(prev => ({ ...prev, subheadline: e.target.value }))}
                      className="w-full px-3.5 py-2 rounded-xl bg-white dark:bg-[#0f172a] border border-[#e2e8f0] dark:border-[#1e293b] text-xs text-[#0f172a] dark:text-[#f8fafc] focus:border-[#cbd5e1] dark:focus:border-[#e2c06d] focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-[#0f172a] dark:text-[#f8fafc] block">Badge Label:</label>
                      <input
                        type="text"
                        value={graphicConfig.badge}
                        onChange={e => setGraphicConfig(prev => ({ ...prev, badge: e.target.value }))}
                        className="w-full px-3 py-1.5 rounded-xl bg-white dark:bg-[#0f172a] border border-[#e2e8f0] dark:border-[#1e293b] text-xs text-[#0f172a] dark:text-[#f8fafc] focus:border-[#cbd5e1] dark:focus:border-[#e2c06d] focus:outline-none"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-[#0f172a] dark:text-[#f8fafc] block">CTA Button Label:</label>
                      <input
                        type="text"
                        value={graphicConfig.ctaText}
                        onChange={e => setGraphicConfig(prev => ({ ...prev, ctaText: e.target.value }))}
                        className="w-full px-3 py-1.5 rounded-xl bg-white dark:bg-[#0f172a] border border-[#e2e8f0] dark:border-[#1e293b] text-xs text-[#0f172a] dark:text-[#f8fafc] focus:border-[#cbd5e1] dark:focus:border-[#e2c06d] focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Trust Sticker Badges Quick Selector */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-[#0f172a] dark:text-[#f8fafc] block">Sticker Overlay:</label>
                    <div className="flex flex-wrap gap-1.5">
                      {[
                        '100% FOREIGN OWNERSHIP',
                        'NPRA & LMRA COMPLIANT',
                        '10% NBR VAT & GOVERNANCE',
                        'ENTERPRISE AI SYSTEMS',
                        'AI SEARCH CITATION SYSTEM'
                      ].map(stk => (
                        <button
                          key={stk}
                          type="button"
                          onClick={() => setGraphicConfig(prev => ({ ...prev, stickerText: stk }))}
                          className={`px-2 py-1 rounded-lg text-[10px] font-bold transition-all ${
                            graphicConfig.stickerText === stk
                              ? 'bg-[#0f172a] text-white'
                              : 'bg-white dark:bg-[#0f172a] text-[#475569] dark:text-[#cbd5e1] hover:text-[#0f172a] dark:hover:text-white border border-[#e2e8f0] dark:border-[#1e293b]'
                          }`}
                        >
                          {stk}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Toggles */}
                <div className="p-3 bg-white dark:bg-[#0f172a] rounded-xl border border-[#e2e8f0] dark:border-[#1e293b] grid grid-cols-2 gap-3">
                  <label className="flex items-center gap-2 cursor-pointer text-xs text-[#0f172a] dark:text-[#f8fafc]">
                    <input
                      type="checkbox"
                      checked={graphicConfig.showPhoto}
                      onChange={e => setGraphicConfig(prev => ({ ...prev, showPhoto: e.target.checked }))}
                      className="rounded border-[#e2e8f0] dark:border-[#1e293b] text-[#0f172a] dark:text-[#f8fafc] focus:ring-0"
                    />
                    <span>Show CEO Portrait</span>
                  </label>

                  <label className="flex items-center gap-2 cursor-pointer text-xs text-[#0f172a] dark:text-[#f8fafc]">
                    <input
                      type="checkbox"
                      checked={graphicConfig.showWatermark}
                      onChange={e => setGraphicConfig(prev => ({ ...prev, showWatermark: e.target.checked }))}
                      className="rounded border-[#e2e8f0] dark:border-[#1e293b] text-[#0f172a] dark:text-[#f8fafc] focus:ring-0"
                    />
                    <span>Show Brand Seal</span>
                  </label>
                </div>
              </div>

              {/* Graphic Canvas Live Preview (Right) */}
              <div className="lg:col-span-7 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#475569] dark:text-[#cbd5e1] flex items-center gap-1.5">
                    <Eye className="w-3.5 h-3.5 text-[#0f172a] dark:text-[#f8fafc]" />
                    <span>Real-Time Scaled Vector Preview ({canvasWidth} × {canvasHeight}px)</span>
                  </span>
                  <span className="text-[10px] px-2 py-0.5 rounded bg-[#f1f5f9] dark:bg-[#1e293b] text-[#0f172a] dark:text-[#f8fafc] font-mono">
                    Template: {graphicConfig.template} • {graphicConfig.aspectRatio}
                  </span>
                </div>

                {/* Container for Multi-Template Editorial SVG Canvas */}
                <div className="p-4 bg-[#070b14] border border-[#e2e8f0] dark:border-[#1e293b] rounded-2xl flex items-center justify-center min-h-[460px] shadow-2xl overflow-hidden">
                  {(() => {
                    const tpl = graphicConfig.template;
                    const isAzure = graphicConfig.theme === 'cyber_azure';
                    const isSovereign = graphicConfig.theme === 'executive_sovereign';
                    const accentHex = isAzure ? '#38bdf8' : isSovereign ? '#c084fc' : '#d4af37';
                    const accentSoft = isAzure ? '#bae6fd' : isSovereign ? '#e9d5ff' : '#fef08a';
                    const isCenteredTpl = tpl === 'statutory_gazette' || tpl === 'contrarian_quote';
                    const isCompact = canvasHeight < 700;
                    const overlayAlpha = graphicConfig.backgroundOverlay ?? 0.56;

                    const headlineFontPx = isCompact ? 42 : canvasHeight > 1300 ? 64 : canvasWidth >= 1900 ? 68 : 54;
                    const headlineMaxChars = isCenteredTpl ? 22 : isCompact ? 34 : canvasWidth >= 1900 ? 32 : 21;
                    const headlineLines = wrapEditorialLines((graphicConfig.headline || '').toUpperCase(), headlineMaxChars, isCompact ? 3 : 4);
                    const subFontPx = isCompact ? 20 : 25;
                    const subMaxChars = isCenteredTpl ? 44 : canvasWidth >= 1900 ? 58 : 38;
                    const subLines = wrapEditorialLines(graphicConfig.subheadline || '', subMaxChars, isCompact ? 2 : 3);

                    const pad = isCompact ? 26 : 36;
                    const leftX = pad + 44;
                    const textX = isCenteredTpl ? canvasWidth / 2 : leftX;
                    const startHeadlineY = tpl === 'statutory_gazette'
                      ? canvasHeight * 0.34
                      : tpl === 'contrarian_quote'
                        ? canvasHeight * 0.39
                        : isCompact
                          ? canvasHeight * 0.36
                          : canvasHeight * 0.31;
                    const headlineStepY = headlineFontPx * 1.16;
                    const subStartY = startHeadlineY + headlineLines.length * headlineStepY + (tpl === 'statutory_gazette' || tpl === 'contrarian_quote' ? 38 : 16);
                    const footerY = canvasHeight - (isCompact ? 76 : 112);

                    return (
                      <svg
                        ref={svgCanvasRef}
                        viewBox={`0 0 ${canvasWidth} ${canvasHeight}`}
                        className="max-h-[540px] w-auto max-w-full drop-shadow-2xl rounded-xl border border-white/10"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <defs>
                          <linearGradient id="bgFallbackGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="#070b14" />
                            <stop offset="55%" stopColor={isAzure ? '#0f172a' : '#141824'} />
                            <stop offset="100%" stopColor="#04070d" />
                          </linearGradient>

                          <linearGradient id="dirScrim" x1="0%" y1="0%" x2="100%" y2="0%">
                            <stop offset="0%" stopColor={`rgba(7,11,20,${Math.min(0.94, overlayAlpha + 0.34)})`} />
                            <stop offset="58%" stopColor={`rgba(7,11,20,${Math.min(0.84, overlayAlpha + 0.14)})`} />
                            <stop offset="100%" stopColor={`rgba(7,11,20,${Math.max(0.24, overlayAlpha - 0.18)})`} />
                          </linearGradient>

                          <linearGradient id="vertScrim" x1="0%" y1="0%" x2="0%" y2="100%">
                            <stop offset="0%" stopColor={`rgba(7,11,20,${Math.min(0.88, overlayAlpha + 0.22)})`} />
                            <stop offset="50%" stopColor={`rgba(7,11,20,${Math.max(0.42, overlayAlpha + 0.05)})`} />
                            <stop offset="100%" stopColor={`rgba(4,7,13,${Math.min(0.94, overlayAlpha + 0.32)})`} />
                          </linearGradient>

                          <radialGradient id="quoteScrim" cx="50%" cy="46%" r="68%">
                            <stop offset="0%" stopColor={`rgba(7,11,20,${Math.min(0.90, overlayAlpha + 0.28)})`} />
                            <stop offset="100%" stopColor={`rgba(4,7,13,${Math.min(0.96, overlayAlpha + 0.35)})`} />
                          </radialGradient>

                          <pattern id="matrixGrid" width="56" height="56" patternUnits="userSpaceOnUse">
                            <path d="M 56 0 L 0 0 0 56" fill="none" stroke={isAzure ? 'rgba(56,189,248,0.12)' : 'rgba(212,175,55,0.11)'} strokeWidth="1" />
                          </pattern>

                          <filter id="textShadow">
                            <feDropShadow dx="0" dy="3" stdDeviation="6" floodColor="#000000" floodOpacity="0.85" />
                          </filter>

                          <clipPath id="ceoAvatarClip">
                            <circle cx={canvasWidth - pad - 92} cy={footerY - 68} r="54" />
                          </clipPath>
                        </defs>

                        {/* Base Layer */}
                        <rect width={canvasWidth} height={canvasHeight} fill="url(#bgFallbackGrad)" />

                        {/* Photographic Backdrop */}
                        {graphicConfig.backgroundImage && graphicConfig.backgroundImage !== 'canvas_loop' && (
                          <image
                            href={graphicConfig.backgroundImage}
                            width={canvasWidth}
                            height={canvasHeight}
                            preserveAspectRatio="xMidYMid slice"
                          />
                        )}

                        {/* Template-Specific Scrim */}
                        <rect
                          width={canvasWidth}
                          height={canvasHeight}
                          fill={
                            tpl === 'executive_spotlight' || tpl === 'carousel_slide'
                              ? 'url(#dirScrim)'
                              : tpl === 'contrarian_quote'
                                ? 'url(#quoteScrim)'
                                : 'url(#vertScrim)'
                          }
                        />

                        {/* Data Matrix Technical Grid */}
                        {tpl === 'data_matrix' && (
                          <rect width={canvasWidth} height={canvasHeight} fill="url(#matrixGrid)" />
                        )}

                        {/* Outer Architectural Perimeter Border */}
                        <rect
                          x={pad}
                          y={pad}
                          width={canvasWidth - pad * 2}
                          height={canvasHeight - pad * 2}
                          fill="none"
                          stroke={accentHex}
                          strokeOpacity={tpl === 'statutory_gazette' ? 0.65 : 0.45}
                          strokeWidth={tpl === 'statutory_gazette' ? 3 : 1.5}
                        />
                        {tpl === 'statutory_gazette' && (
                          <rect
                            x={pad + 12}
                            y={pad + 12}
                            width={canvasWidth - (pad + 12) * 2}
                            height={canvasHeight - (pad + 12) * 2}
                            fill="none"
                            stroke={accentHex}
                            strokeOpacity="0.32"
                            strokeWidth="1"
                          />
                        )}

                        {/* Statutory Gazette Inner Plaque */}
                        {tpl === 'statutory_gazette' && !isCompact && (
                          <rect
                            x={pad + 52}
                            y={canvasHeight * 0.19}
                            width={canvasWidth - (pad + 52) * 2}
                            height={canvasHeight * 0.56}
                            rx="8"
                            fill="rgba(7,11,20,0.68)"
                            stroke={accentHex}
                            strokeOpacity="0.25"
                            strokeWidth="1"
                          />
                        )}

                        {/* Header / Top Badge */}
                        {isCenteredTpl ? (
                          <g transform={`translate(${canvasWidth / 2}, ${pad + (isCompact ? 24 : 44)})`}>
                            <rect
                              x="-180"
                              y="0"
                              width="360"
                              height="40"
                              rx="4"
                              fill="rgba(9,13,22,0.86)"
                              stroke={accentHex}
                              strokeWidth="1.5"
                            />
                            <text
                              x="0"
                              y="26"
                              textAnchor="middle"
                              fill={accentSoft}
                              fontSize={isCompact ? '14' : '16'}
                              fontFamily="sans-serif"
                              fontWeight="700"
                              letterSpacing="2"
                            >
                              {(graphicConfig.badge || 'BAB AL-KHALEEJ').toUpperCase()}
                            </text>
                          </g>
                        ) : tpl === 'carousel_slide' ? (
                          <g>
                            <rect
                              x={leftX}
                              y={pad + (isCompact ? 22 : 40)}
                              width="148"
                              height="40"
                              rx="6"
                              fill={accentHex}
                            />
                            <text
                              x={leftX + 74}
                              y={pad + (isCompact ? 48 : 66)}
                              textAnchor="middle"
                              fill="#070b14"
                              fontSize="16"
                              fontFamily="monospace"
                              fontWeight="900"
                            >
                              SLIDE 01/05
                            </text>
                            <text
                              x={canvasWidth - leftX}
                              y={pad + (isCompact ? 48 : 66)}
                              textAnchor="end"
                              fill="#e2e8f0"
                              fontSize="16"
                              fontFamily="sans-serif"
                              fontWeight="700"
                              letterSpacing="1.5"
                            >
                              {(graphicConfig.badge || 'EXECUTIVE SERIES').toUpperCase()}
                            </text>
                          </g>
                        ) : (
                          <g transform={`translate(${leftX}, ${pad + (isCompact ? 22 : 40)})`}>
                            <rect
                              x="0"
                              y="0"
                              width={Math.min(420, (graphicConfig.badge || '').length * 11 + 48)}
                              height="38"
                              rx="6"
                              fill="rgba(9,13,22,0.84)"
                              stroke={accentHex}
                              strokeWidth="1.5"
                            />
                            <text
                              x="18"
                              y="25"
                              fill={accentSoft}
                              fontSize="15"
                              fontFamily="sans-serif"
                              fontWeight="700"
                              letterSpacing="1.5"
                            >
                              {(graphicConfig.badge || 'BAB AL-KHALEEJ').toUpperCase()}
                            </text>
                          </g>
                        )}

                        {/* Clean Sticker Tag */}
                        {graphicConfig.stickerText && !isCompact && tpl !== 'contrarian_quote' && (
                          <g transform={`translate(${isCenteredTpl ? canvasWidth / 2 - 155 : leftX}, ${pad + 102})`}>
                            <rect
                              width="310"
                              height="32"
                              rx="6"
                              fill={isAzure ? 'rgba(56,189,248,0.16)' : 'rgba(212,175,55,0.16)'}
                              stroke={accentHex}
                              strokeWidth="1"
                            />
                            <text
                              x="155"
                              y="21"
                              textAnchor="middle"
                              fill={accentSoft}
                              fontSize="13"
                              fontFamily="sans-serif"
                              fontWeight="800"
                              letterSpacing="1.2"
                            >
                              {graphicConfig.stickerText.toUpperCase()}
                            </text>
                          </g>
                        )}

                        {/* Contrarian Quote Giant Mark */}
                        {tpl === 'contrarian_quote' && (
                          <text
                            x={canvasWidth / 2}
                            y={canvasHeight * 0.30}
                            textAnchor="middle"
                            fill={accentHex}
                            fillOpacity="0.28"
                            fontSize={isCompact ? '100' : '150'}
                            fontFamily="Georgia, serif"
                            fontWeight="900"
                          >
                            “
                          </text>
                        )}

                        {/* Spotlight / Carousel Vertical Accent Bar */}
                        {!isCenteredTpl && (tpl === 'executive_spotlight' || tpl === 'carousel_slide') && (
                          <rect
                            x={leftX - 18}
                            y={startHeadlineY - headlineFontPx * 0.85}
                            width="5"
                            height={headlineLines.length * headlineStepY + 12}
                            rx="2"
                            fill={accentHex}
                          />
                        )}

                        {/* Wrapped Headline Lines */}
                        <g filter="url(#textShadow)">
                          {headlineLines.map((line, i) => (
                            <text
                              key={i}
                              x={textX}
                              y={startHeadlineY + i * headlineStepY}
                              textAnchor={isCenteredTpl ? 'middle' : 'start'}
                              fill="#ffffff"
                              fontSize={headlineFontPx}
                              fontFamily={tpl === 'statutory_gazette' ? 'Georgia, serif' : 'sans-serif'}
                              fontWeight={tpl === 'statutory_gazette' ? '700' : '900'}
                              letterSpacing="0.5"
                            >
                              {line}
                            </text>
                          ))}
                        </g>

                        {/* Accent Divider for Gazette / Quote */}
                        {(tpl === 'statutory_gazette' || tpl === 'contrarian_quote') && (
                          <rect
                            x={canvasWidth / 2 - 64}
                            y={subStartY - 24}
                            width="128"
                            height="3"
                            fill={accentHex}
                          />
                        )}

                        {/* Wrapped Subheadline Lines */}
                        <g>
                          {subLines.map((sLine, idx) => (
                            <text
                              key={idx}
                              x={textX}
                              y={subStartY + idx * (subFontPx * 1.38)}
                              textAnchor={isCenteredTpl ? 'middle' : 'start'}
                              fill="#cbd5e1"
                              fontSize={subFontPx}
                              fontFamily="sans-serif"
                              fontWeight="500"
                            >
                              {sLine}
                            </text>
                          ))}
                        </g>

                        {/* Data Matrix & Carousel Dual Insight Cards */}
                        {!isCompact && (tpl === 'data_matrix' || tpl === 'carousel_slide') && (
                          <g transform={`translate(${leftX}, ${Math.max(subStartY + subLines.length * subFontPx * 1.45 + 16, canvasHeight * 0.58)})`}>
                            {[
                              tpl === 'data_matrix'
                                ? { k: 'JURISDICTION / MODEL', v: isAzure ? 'GEO · AEO · AI Automation' : '100% Foreign Ownership' }
                                : { k: '01 · STATUTORY SCOPE', v: 'Verified Activity & Lease Check' },
                              tpl === 'data_matrix'
                                ? { k: 'COMPLIANCE STANDARD', v: 'MOIC · Sijilat · NBR Ready' }
                                : { k: '02 · EXECUTION SPEED', v: 'Coordinated Filing & Operations' }
                            ].map((card, cIdx) => {
                              const cw = (canvasWidth - leftX * 2 - 24) / 2;
                              const cx = cIdx * (cw + 24);
                              return (
                                <g key={cIdx} transform={`translate(${cx}, 0)`}>
                                  <rect
                                    width={cw}
                                    height="104"
                                    rx="10"
                                    fill="rgba(15,23,42,0.84)"
                                    stroke={accentHex}
                                    strokeOpacity="0.38"
                                    strokeWidth="1.5"
                                  />
                                  <text x="20" y="36" fill={accentHex} fontSize="14" fontFamily="monospace" fontWeight="700">
                                    {card.k}
                                  </text>
                                  <text x="20" y="72" fill="#f8fafc" fontSize="20" fontFamily="sans-serif" fontWeight="700">
                                    {card.v}
                                  </text>
                                </g>
                              );
                            })}
                          </g>
                        )}

                        {/* CEO Portrait Medallion */}
                        {graphicConfig.showPhoto && !isCompact && !isCenteredTpl && (
                          <g>
                            <image
                              href="/ghazi-wazir-photo.jpg"
                              x={canvasWidth - pad - 146}
                              y={footerY - 122}
                              width="108"
                              height="108"
                              preserveAspectRatio="xMidYMid slice"
                              clipPath="url(#ceoAvatarClip)"
                            />
                            <circle
                              cx={canvasWidth - pad - 92}
                              cy={footerY - 68}
                              r="54"
                              fill="none"
                              stroke={accentHex}
                              strokeWidth="3"
                            />
                            <text
                              x={canvasWidth - pad - 38}
                              y={footerY - 2}
                              textAnchor="end"
                              fill="#f8fafc"
                              fontSize="17"
                              fontFamily="sans-serif"
                              fontWeight="700"
                            >
                              Ghazi Wazir
                            </text>
                          </g>
                        )}

                        {/* Footer CTA & Author Watermark */}
                        {isCenteredTpl ? (
                          graphicConfig.showWatermark && (
                            <g transform={`translate(${canvasWidth / 2}, ${footerY + 8})`}>
                              <text textAnchor="middle" fill={accentSoft} fontSize="18" fontFamily="sans-serif" fontWeight="700">
                                {graphicConfig.authorTag}
                              </text>
                              <text y="26" textAnchor="middle" fill="#94a3b8" fontSize="13" fontFamily="monospace">
                                MANAMA · KINGDOM OF BAHRAIN · GHAZI-WAZIR.VERCEL.APP
                              </text>
                            </g>
                          )
                        ) : (
                          <g>
                            <g transform={`translate(${leftX}, ${footerY - 8})`}>
                              <rect
                                width={Math.min(360, ((tpl === 'carousel_slide' ? 'SWIPE FOR BLUEPRINT' : graphicConfig.ctaText) || 'BOOK CONSULTATION').length * 12 + 64)}
                                height={isCompact ? 40 : 46}
                                rx="8"
                                fill={accentHex}
                              />
                              <text
                                x="20"
                                y={isCompact ? 26 : 30}
                                fill="#070b14"
                                fontSize={isCompact ? '15' : '17'}
                                fontFamily="sans-serif"
                                fontWeight="900"
                              >
                                {(tpl === 'carousel_slide' ? 'SWIPE FOR BLUEPRINT' : graphicConfig.ctaText).toUpperCase()} →
                              </text>
                            </g>

                            {graphicConfig.showWatermark && (
                              <text
                                x={canvasWidth - pad - 38}
                                y={footerY + 22}
                                textAnchor="end"
                                fill="#e2e8f0"
                                fontSize={isCompact ? '15' : '18'}
                                fontFamily="sans-serif"
                                fontWeight="700"
                              >
                                {graphicConfig.authorTag}
                              </text>
                            )}
                          </g>
                        )}
                      </svg>
                    );
                  })()}
                </div>

                {/* AI Image Generation Prompt Card */}
                <div className="p-4 bg-white dark:bg-[#0f172a] border border-[#e2e8f0] dark:border-[#1e293b] rounded-2xl space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-[#8c6d1f] dark:text-[#e2c06d] flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Ready-to-Use AI Image Prompt (Midjourney / Gemini / DALL-E):</span>
                    </span>
                    <button
                      type="button"
                      onClick={() => handleCopy(aiImagePrompt, 'ai_prompt')}
                      className="text-[11px] text-[#0f172a] dark:text-[#f8fafc] hover:underline font-semibold"
                    >
                      {copiedKey === 'ai_prompt' ? 'Copied!' : 'Copy Prompt'}
                    </button>
                  </div>
                  <p className="text-xs text-[#475569] dark:text-[#cbd5e1] font-mono leading-relaxed bg-white dark:bg-[#0f172a] p-3 rounded-xl border border-[#e2e8f0]/60 dark:border-[#1e293b]/60 select-all">
                    {aiImagePrompt}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: Hashtags & Keyword Suite */}
      {activeTab === 'hashtags' && (
        <div className="space-y-6">
          <div className="p-6 bg-white dark:bg-[#0f172a] border border-[#e2e8f0] dark:border-[#1e293b] rounded-2xl shadow-xl space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#e2e8f0] dark:border-[#1e293b] pb-4">
              <div>
                <div className="flex items-center gap-2">
                  <Hash className="w-5 h-5 text-[#0f172a] dark:text-[#f8fafc]" />
                  <h3 className="font-heading font-bold text-base text-[#0f172a] dark:text-[#f8fafc]">
                    Hashtags & Keyword Authority Suite
                  </h3>
                </div>
                <p className="text-xs text-[#475569] dark:text-[#cbd5e1]">
                  Curate high-intent hashtags and append them directly to your cross-platform drafts.
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={insertTagsIntoCurrentDraft}
                  className="px-3.5 py-2 rounded-xl bg-[#0f172a] hover:bg-[#0f172a] text-white text-xs font-bold flex items-center gap-1.5 shadow-md transition-all"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Insert into {ALL_PLATFORM_CONFIG[selectedPreviewPlatform].name}</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleCopy(selectedHashtags.join(' '), 'tags')}
                  className="px-3.5 py-2 rounded-xl bg-[#f1f5f9] dark:bg-[#1e293b] hover:bg-[#e2e8f0] dark:hover:bg-[#334155] text-xs font-semibold text-[#0f172a] dark:text-[#f8fafc] border border-[#cbd5e1]/30 dark:border-[#334155]/30 flex items-center gap-1.5 transition-all"
                >
                  <Copy className="w-3.5 h-3.5 text-[#0f172a] dark:text-[#f8fafc]" />
                  <span>{copiedKey === 'tags' ? 'Copied All!' : 'Copy All Selected'}</span>
                </button>
              </div>
            </div>

            {/* Selected Hashtags Box */}
            <div className="p-4 bg-white dark:bg-[#0f172a] border border-[#e2e8f0] dark:border-[#1e293b] rounded-xl space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#0f172a] dark:text-[#f8fafc]">
                  Currently Selected Hashtags ({selectedHashtags.length}):
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedHashtags([])}
                  className="text-[11px] text-[#ef4444] hover:underline"
                >
                  Clear All
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-1">
                {selectedHashtags.length === 0 ? (
                  <span className="text-xs text-[#64748b] dark:text-[#94a3b8] italic">No hashtags selected. Click from the banks below.</span>
                ) : (
                  selectedHashtags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 rounded-lg text-xs bg-[#f1f5f9] dark:bg-[#1e293b] text-[#0f172a] dark:text-[#f8fafc] border border-[#cbd5e1]/40 dark:border-[#334155]/40 flex items-center gap-1.5"
                    >
                      <span>{tag}</span>
                      <button
                        type="button"
                        onClick={() => toggleHashtag(tag)}
                        className="text-[#475569] dark:text-[#cbd5e1] hover:text-[#ef4444]"
                      >
                        &times;
                      </button>
                    </span>
                  ))
                )}
              </div>
            </div>

            {/* Custom Tag Adder */}
            <div className="flex items-center gap-2 max-w-md">
              <input
                type="text"
                value={customTagInput}
                onChange={e => setCustomTagInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && addCustomTag()}
                placeholder="Add custom hashtag (e.g. #BahrainFintech)..."
                className="flex-1 px-3.5 py-2 rounded-xl bg-white dark:bg-[#0f172a] border border-[#e2e8f0] dark:border-[#1e293b] text-xs text-[#0f172a] dark:text-[#f8fafc] focus:border-[#cbd5e1] dark:focus:border-[#e2c06d] focus:outline-none"
              />
              <button
                type="button"
                onClick={addCustomTag}
                className="px-3.5 py-2 rounded-xl bg-[#f1f5f9] dark:bg-[#1e293b] hover:bg-[#e2e8f0] dark:hover:bg-[#334155] text-xs font-bold text-[#0f172a] dark:text-[#f8fafc] border border-[#cbd5e1]/30 dark:border-[#334155]/30 transition-all"
              >
                + Add Tag
              </button>
            </div>

            {/* Categorized Hashtag Banks */}
            <div className="space-y-4 pt-2">
              <span className="text-xs font-bold text-[#475569] dark:text-[#cbd5e1] uppercase tracking-wider block">
                Verified Curated Hashtag Banks:
              </span>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {Object.entries(CURATED_HASHTAG_BANKS).map(([category, tags]) => (
                  <div key={category} className="p-4 bg-white dark:bg-[#0f172a] border border-[#e2e8f0] dark:border-[#1e293b] rounded-xl space-y-2.5">
                    <span className="text-xs font-bold text-[#0f172a] dark:text-[#f8fafc] block border-b border-[#e2e8f0] dark:border-[#1e293b] pb-1.5">
                      {category}
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {tags.map(tag => {
                        const isSelected = selectedHashtags.includes(tag);
                        return (
                          <button
                            key={tag}
                            type="button"
                            onClick={() => toggleHashtag(tag)}
                            className={`px-2 py-0.5 rounded text-[11px] font-medium transition-all ${
                              isSelected
                                ? 'bg-[#0f172a] text-white font-bold shadow-sm'
                                : 'bg-white dark:bg-[#0f172a] text-[#475569] dark:text-[#cbd5e1] hover:text-[#0f172a] dark:hover:text-white hover:bg-[#f1f5f9] dark:hover:bg-[#1e293b] border border-[#e2e8f0] dark:border-[#1e293b]'
                            }`}
                          >
                            {tag}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Density Guide */}
            <div className="p-4 bg-white dark:bg-[#0f172a] border border-[#e2e8f0] dark:border-[#1e293b] rounded-xl space-y-2">
              <span className="text-xs font-bold text-[#8c6d1f] dark:text-[#e2c06d] block">
                Algorithm Density Guidelines by Platform:
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-3 text-[11px] text-[#475569] dark:text-[#cbd5e1]">
                <div>• Facebook: 3–6 tags</div>
                <div>• X / Twitter: 1–2 tags</div>
                <div>• LinkedIn: 3–5 tags</div>
                <div>• Instagram: 8–15 tags</div>
                <div>• YouTube: 5–10 tags</div>
                <div>• TikTok: 4–6 tags</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 5: Scheduled Queue & Published History */}
      {activeTab === 'queue' && (
        <div className="space-y-6">
          {/* Filters Bar */}
          <div className="p-4 bg-white dark:bg-[#0f172a] border border-[#e2e8f0] dark:border-[#1e293b] rounded-2xl flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold text-[#475569] dark:text-[#cbd5e1] flex items-center gap-1.5">
                <Sliders className="w-3.5 h-3.5" />
                <span>Filters:</span>
              </span>

              <select
                value={queueFilterPlatform}
                onChange={e => setQueueFilterPlatform(e.target.value)}
                className="bg-white dark:bg-[#0f172a] border border-[#e2e8f0] dark:border-[#1e293b] rounded-xl text-xs text-[#0f172a] dark:text-[#f8fafc] px-3 py-1.5 focus:border-[#cbd5e1] dark:focus:border-[#e2c06d] focus:outline-none"
              >
                <option value="all">All 14 Channels</option>
                {Object.keys(ALL_PLATFORM_CONFIG).map(pKey => (
                  <option key={pKey} value={pKey}>
                    {ALL_PLATFORM_CONFIG[pKey as SocialPlatform].name}
                  </option>
                ))}
              </select>

              <select
                value={queueFilterStatus}
                onChange={e => setQueueFilterStatus(e.target.value)}
                className="bg-white dark:bg-[#0f172a] border border-[#e2e8f0] dark:border-[#1e293b] rounded-xl text-xs text-[#0f172a] dark:text-[#f8fafc] px-3 py-1.5 focus:border-[#cbd5e1] dark:focus:border-[#e2c06d] focus:outline-none"
              >
                <option value="all">All Statuses</option>
                <option value="PUBLISHED">Published</option>
                <option value="SCHEDULED">Scheduled</option>
                <option value="AUTOPILOT_QUEUED">Autopilot Queued</option>
                <option value="DRAFT">Draft</option>
              </select>
            </div>

            <span className="text-xs text-[#475569] dark:text-[#cbd5e1]">
              Showing {data?.posts.length || 0} Posts across All Channels
            </span>
          </div>

          {/* Posts List */}
          <div className="space-y-4">
            {(!data?.posts || data.posts.length === 0) ? (
              <div className="p-12 text-center bg-white dark:bg-[#0f172a] border border-[#e2e8f0] dark:border-[#1e293b] rounded-2xl space-y-3">
                <Share2 className="w-8 h-8 text-[#64748b] dark:text-[#94a3b8] mx-auto" />
                <h4 className="text-sm font-bold text-[#0f172a] dark:text-[#f8fafc]">No Posts in Queue</h4>
                <p className="text-xs text-[#475569] dark:text-[#cbd5e1]">
                  Use the 'Facebook, X & Multi-Platform Copy' tab to generate and syndicate new campaigns.
                </p>
              </div>
            ) : (
              data.posts
                .filter(p => queueFilterPlatform === 'all' || p.platforms.includes(queueFilterPlatform as any))
                .filter(p => queueFilterStatus === 'all' || p.status === queueFilterStatus)
                .map(post => {
                  const isPublished = post.status === 'PUBLISHED';
                  const isScheduled = post.status === 'SCHEDULED' || post.status === 'AUTOPILOT_QUEUED';

                  return (
                    <div
                      key={post.id}
                      className="p-5 bg-white dark:bg-[#0f172a] border border-[#e2e8f0] dark:border-[#1e293b] rounded-2xl shadow-lg space-y-4 hover:border-[#cbd5e1] dark:hover:border-[#e2c06d] transition-all"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <span
                              className={`px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-wider ${
                                isPublished
                                  ? 'bg-[#0f172a]/15 text-[#0f172a] dark:text-[#f8fafc] border border-[#cbd5e1]/30 dark:border-[#334155]/30'
                                  : isScheduled
                                  ? 'bg-[#0f172a]/15 text-[#0f172a] dark:text-[#f8fafc] border border-[#cbd5e1]/30 dark:border-[#334155]/30'
                                  : 'bg-[#64748b]/15 text-[#475569] dark:text-[#cbd5e1] border border-[#64748b]/30'
                              }`}
                            >
                              {post.status}
                            </span>
                            {post.postType === 'video_shorts' ? (
                              <span className="px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-wider bg-[#0f172a]/20 text-[#1e293b] dark:text-[#e2e8f0] border border-[#cbd5e1]/40 dark:border-[#334155]/40 flex items-center gap-1">
                                <Film className="w-2.5 h-2.5" />
                                9:16 Video Shorts
                              </span>
                            ) : post.postType === 'graphic_post' ? (
                              <span className="px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-wider bg-[#9a7422]/20 text-[#8c6d1f] dark:text-[#e2c06d] border border-[#cbd5e1]/40 dark:border-[#334155]/40 flex items-center gap-1">
                                <ImageIcon className="w-2.5 h-2.5" />
                                Graphic Post
                              </span>
                            ) : null}
                            <span className="text-[11px] font-bold text-[#8c6d1f] dark:text-[#e2c06d]">
                              {post.entity}
                            </span>
                            <span className="text-[10px] text-[#64748b] dark:text-[#94a3b8]">
                              ID: {post.id}
                            </span>
                          </div>
                          <h4 className="text-base font-heading font-bold text-[#0f172a] dark:text-[#f8fafc]">
                            {post.topic}
                          </h4>
                        </div>

                        <div className="flex items-center gap-2">
                          {!isPublished && (
                            <button
                              type="button"
                              onClick={() => handlePublishNow(post.id)}
                              className="px-3 py-1.5 rounded-xl bg-[#0f172a] hover:bg-[#0f172a] text-white font-bold text-xs flex items-center gap-1.5 shadow-sm transition-all"
                            >
                              <Send className="w-3 h-3" />
                              <span>Publish Now</span>
                            </button>
                          )}

                          <button
                            type="button"
                            onClick={() => handleDeletePost(post.id)}
                            className="p-1.5 rounded-xl bg-white dark:bg-[#0f172a] text-[#64748b] dark:text-[#94a3b8] hover:text-[#ef4444] border border-[#e2e8f0] dark:border-[#1e293b] transition-colors"
                            title="Delete Post"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                      {/* Platforms Badge Strip */}
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="text-[10px] text-[#475569] dark:text-[#cbd5e1] mr-1">Syndicated to:</span>
                        {post.platforms.map(pKey => {
                          const cfg = ALL_PLATFORM_CONFIG[pKey];
                          if (!cfg) return null;
                          return (
                            <span
                              key={pKey}
                              className={`px-2 py-0.5 rounded text-[10px] font-semibold border flex items-center gap-1 ${cfg.badgeColor}`}
                            >
                              <span>{cfg.icon}</span>
                              <span>{cfg.name}</span>
                            </span>
                          );
                        })}
                      </div>

                      {/* Attached Media Thumbnail Preview */}
                      {(post.imageUrl || post.videoUrl) && (
                        <div className="flex items-center gap-3 p-2.5 bg-white dark:bg-[#0f172a] rounded-xl border border-[#e2e8f0] dark:border-[#1e293b]">
                          <div className="w-16 h-12 rounded-lg bg-black/60 overflow-hidden border border-white/10 flex-shrink-0 flex items-center justify-center">
                            {post.videoUrl ? (
                              <video src={post.videoUrl} className="w-full h-full object-cover" muted loop autoPlay playsInline />
                            ) : post.imageUrl ? (
                              <img src={post.imageUrl} alt={post.topic} className="w-full h-full object-cover" />
                            ) : (
                              <Film className="w-4 h-4 text-[#0f172a] dark:text-[#f8fafc]" />
                            )}
                          </div>
                          <div className="text-[11px] space-y-0.5 flex-1 min-w-0">
                            <span className="font-bold text-[#0f172a] dark:text-[#f8fafc] block truncate">
                              {post.videoUrl ? '🎬 9:16 Kinetic Video Loop Attached' : '🖼️ Branded Visual Artwork Attached'}
                            </span>
                            <span className="text-[10px] text-[#475569] dark:text-[#cbd5e1] block truncate font-mono">
                              {post.videoUrl ? 'HD Royalty-Free Loop + Subtitle Sync' : 'High-Res Branded Social Artwork'}
                            </span>
                          </div>
                          {post.videoUrl && (
                            <button
                              type="button"
                              onClick={() => {
                                handleSelectFreeVideo({ id: post.id, videoUrl: post.videoUrl, title: post.topic });
                                setActiveTab('shorts');
                              }}
                              className="px-2.5 py-1 rounded-lg bg-[#0f172a]/20 text-[#1e293b] dark:text-[#e2e8f0] hover:bg-[#0f172a]/30 text-[10px] font-bold uppercase transition-all"
                            >
                              Play in Shorts
                            </button>
                          )}
                        </div>
                      )}

                      {/* Snippet Preview */}
                      <div className="p-3 bg-white dark:bg-[#0f172a] rounded-xl border border-[#e2e8f0] dark:border-[#1e293b] text-xs text-[#475569] dark:text-[#cbd5e1] line-clamp-3 leading-relaxed">
                        {post.content.facebook || post.content.x || post.content.linkedin || post.content.meta || post.content.twitter || post.content.blog || 'No snippet preview'}
                      </div>

                      {/* Metrics & Timing Row */}
                      <div className="flex flex-wrap items-center justify-between text-[11px] text-[#475569] dark:text-[#cbd5e1] pt-1 border-t border-[#e2e8f0]/60 dark:border-[#1e293b]/60">
                        <div className="flex items-center gap-4">
                          <span>
                            Created: {new Date(post.createdAt).toLocaleDateString()}
                          </span>
                          {post.funnelTarget && (
                            <span className="text-[#0f172a] dark:text-[#f8fafc]">
                              Funnel: {post.funnelTarget}
                            </span>
                          )}
                        </div>

                        {post.metrics && (
                          <div className="flex items-center gap-3">
                            <span className="text-[#0f172a] dark:text-[#f8fafc]">
                              👁️ {post.metrics.impressions?.toLocaleString() || 0} imp
                            </span>
                            <span className="text-[#a855f7]">
                              🔗 {post.metrics.clicks || 0} clicks
                            </span>
                            <span className="text-[#0f172a] dark:text-[#f8fafc] font-bold">
                              🎯 {post.metrics.leads || 0} leads
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })
            )}
          </div>
        </div>
      )}

      {/* TAB 6: 24/7 Autopilot Hub & Integration Guide */}
      {activeTab === 'autopilot' && (
        <div className="space-y-8 animate-fade-in">
          {/* Top Hero Banner */}
          <div className="p-6 sm:p-8 bg-gradient-to-r from-[#0f172a] via-[#1e293b] to-[#0f172a] border border-[#334155] rounded-2xl shadow-2xl relative overflow-hidden">
            <div className="absolute -right-10 -top-10 w-64 h-64 bg-[#8c6d1f]/15 rounded-full blur-3xl pointer-events-none" />
            <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="space-y-2 max-w-2xl">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider bg-[#1e293b] text-[#e2c06d] border border-[#b48a32]/60 flex items-center gap-1.5">
                    24/7 Autopilot Engine Active
                  </span>
                  <span className="text-xs font-mono text-[#cbd5e1]">Cadence: {autopilot.frequency}</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-heading font-bold text-white">
                  Autonomous Multi-Platform Content & Video Autopilot
                </h2>
                <p className="text-xs sm:text-sm text-[#cbd5e1] leading-relaxed">
                  Generates synchronized high-converting copywriting for all 14 networks, pairs with <strong className="text-white">Free AI Generated Branded Artwork (FLUX / Gemini)</strong> and <strong className="text-white">Curated 9:16 HD Video Loops</strong>, and schedules or publishes directly to your pipeline 24/7.
                </p>
              </div>

              {/* Action Trigger Card */}
              <div className="flex flex-col sm:flex-row lg:flex-col gap-3 min-w-[240px]">
                <button
                  type="button"
                  onClick={handleRunAutopilotCycle}
                  disabled={runningAutopilot}
                  className="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-[#8c6d1f] to-[#b48a32] hover:from-[#7a5e18] hover:to-[#8c6d1f] text-white font-bold text-xs sm:text-sm uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg transition-all disabled:opacity-50"
                >
                  <Zap className={`w-4 h-4 ${runningAutopilot ? 'animate-spin' : ''}`} />
                  <span>{runningAutopilot ? 'Generating Post & Video...' : '⚡ Trigger Autopilot Cycle Now'}</span>
                </button>

                <div className="flex items-center justify-between px-3 py-2 rounded-xl bg-[#1e293b] border border-[#334155] text-[11px] text-[#cbd5e1]">
                  <span>Cadence Frequency:</span>
                  <span className="font-bold text-[#e2c06d] capitalize">{autopilot.frequency}</span>
                </div>
              </div>
            </div>
          </div>

          {/* End-to-End Integration Blueprint (How It Works) */}
          <div className="p-6 bg-white dark:bg-[#0f172a] border border-[#e2e8f0] dark:border-[#1e293b] rounded-2xl space-y-6">
            <div className="flex items-center justify-between border-b border-[#e2e8f0] dark:border-[#1e293b] pb-4">
              <div className="space-y-1">
                <h3 className="font-heading font-bold text-base text-[#0f172a] dark:text-[#f8fafc] flex items-center gap-2">
                  <Layers className="w-4 h-4 text-[#0f172a] dark:text-[#f8fafc]" />
                  <span>End-to-End Integration Blueprint: How Posts & Videos Are Generated Automatically</span>
                </h3>
                <p className="text-xs text-[#475569] dark:text-[#cbd5e1]">
                  From strategic topic selection to multi-platform copy, AI visual generation, kinetic video rendering, and API syndication.
                </p>
              </div>
              <span className="px-2.5 py-1 rounded-lg bg-[#0f172a]/10 text-[#0f172a] dark:text-[#f8fafc] text-[11px] font-mono border border-[#cbd5e1]/30 dark:border-[#334155]/30">
                100% Free API Pipeline
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {/* Step 1 */}
              <div className="p-4 bg-white dark:bg-[#0f172a] border border-[#e2e8f0] dark:border-[#1e293b] rounded-xl space-y-3 relative group hover:border-[#cbd5e1] dark:hover:border-[#e2c06d] transition-all">
                <div className="w-8 h-8 rounded-lg bg-[#0f172a]/20 border border-[#cbd5e1]/40 dark:border-[#334155]/40 flex items-center justify-center text-[#0f172a] dark:text-[#f8fafc] font-bold text-xs">
                  01
                </div>
                <h4 className="font-heading font-bold text-sm text-[#0f172a] dark:text-[#f8fafc]">
                  AI Multi-Platform Copywriting
                </h4>
                <p className="text-xs text-[#475569] dark:text-[#cbd5e1] leading-relaxed">
                  Gemini 3.8 Flash automatically writes synchronized, channel-optimized copy for all 14 networks:
                </p>
                <div className="space-y-1 text-[11px] text-[#475569] dark:text-[#cbd5e1] font-mono bg-white dark:bg-[#0f172a] p-2.5 rounded-lg border border-[#e2e8f0] dark:border-[#1e293b]">
                  <div>• Facebook long-form + CTA</div>
                  <div>• X / Twitter viral 4-part thread</div>
                  <div>• LinkedIn B2B executive bullet points</div>
                  <div>• TikTok / Reels Hormozi hook script</div>
                  <div>• YouTube timestamps & descriptions</div>
                  <div>• Google Business & AEO Blog guide</div>
                </div>
              </div>

              {/* Step 2 */}
              <div className="p-4 bg-white dark:bg-[#0f172a] border border-[#e2e8f0] dark:border-[#1e293b] rounded-xl space-y-3 relative group hover:border-[#cbd5e1] dark:hover:border-[#e2c06d] transition-all">
                <div className="w-8 h-8 rounded-lg bg-[#9a7422]/20 border border-[#cbd5e1]/40 dark:border-[#334155]/40 flex items-center justify-center text-[#8c6d1f] dark:text-[#e2c06d] font-bold text-xs">
                  02
                </div>
                <h4 className="font-heading font-bold text-sm text-[#0f172a] dark:text-[#f8fafc]">
                  Free AI Image Engine
                </h4>
                <p className="text-xs text-[#475569] dark:text-[#cbd5e1] leading-relaxed">
                  Automatically calls Pollinations FLUX / Gemini Nano Banana to render 1:1, 16:9, or 9:16 photographic visual art:
                </p>
                <div className="space-y-1 text-[11px] text-[#475569] dark:text-[#cbd5e1] font-mono bg-white dark:bg-[#0f172a] p-2.5 rounded-lg border border-[#e2e8f0] dark:border-[#1e293b]">
                  <div>• Bab Al-Khaleej: Royal Gold & Obsidian</div>
                  <div>• Back for Brand: Azure Neon & Neural Mesh</div>
                  <div>• 100% Free: No user API keys or credits</div>
                  <div>• 8K Photorealistic corporate realism</div>
                  <div>• Auto-applied to graphics canvas</div>
                </div>
              </div>

              {/* Step 3 */}
              <div className="p-4 bg-white dark:bg-[#0f172a] border border-[#e2e8f0] dark:border-[#1e293b] rounded-xl space-y-3 relative group hover:border-[#cbd5e1] dark:hover:border-[#e2c06d] transition-all">
                <div className="w-8 h-8 rounded-lg bg-[#0f172a]/20 border border-[#cbd5e1]/40 dark:border-[#334155]/40 flex items-center justify-center text-[#1e293b] dark:text-[#e2e8f0] font-bold text-xs">
                  03
                </div>
                <h4 className="font-heading font-bold text-sm text-[#0f172a] dark:text-[#f8fafc]">
                  Free HD Video Clips API
                </h4>
                <p className="text-xs text-[#475569] dark:text-[#cbd5e1] leading-relaxed">
                  Pairs each campaign with real royalty-free streaming MP4 video loops and full 35s storyboards:
                </p>
                <div className="space-y-1 text-[11px] text-[#475569] dark:text-[#cbd5e1] font-mono bg-white dark:bg-[#0f172a] p-2.5 rounded-lg border border-[#e2e8f0] dark:border-[#1e293b]">
                  <div>• Bahrain Financial Harbour twilight loop</div>
                  <div>• Autonomous AI neural grid stream</div>
                  <div>• Luxury executive boardroom meeting</div>
                  <div>• Coastal drone aerial & datacenter loops</div>
                  <div>• Hormozi kinetic subtitle tracks</div>
                </div>
              </div>

              {/* Step 4 */}
              <div className="p-4 bg-white dark:bg-[#0f172a] border border-[#e2e8f0] dark:border-[#1e293b] rounded-xl space-y-3 relative group hover:border-[#cbd5e1] dark:hover:border-[#e2c06d] transition-all">
                <div className="w-8 h-8 rounded-lg bg-[#0f172a]/20 border border-[#cbd5e1]/40 dark:border-[#334155]/40 flex items-center justify-center text-[#0f172a] dark:text-[#f8fafc] font-bold text-xs">
                  04
                </div>
                <h4 className="font-heading font-bold text-sm text-[#0f172a] dark:text-[#f8fafc]">
                  Publishing & Social Syndication
                </h4>
                <p className="text-xs text-[#475569] dark:text-[#cbd5e1] leading-relaxed">
                  Dispatches posts into the internal live queue and exposes Webhooks for real social media APIs:
                </p>
                <div className="space-y-1 text-[11px] text-[#475569] dark:text-[#cbd5e1] font-mono bg-white dark:bg-[#0f172a] p-2.5 rounded-lg border border-[#e2e8f0] dark:border-[#1e293b]">
                  <div>• In-app live queue & metrics tracking</div>
                  <div>• Real-time impression/click attribution</div>
                  <div>• Zapier / Make.com Webhook endpoint</div>
                  <div>• Facebook Graph API & X API v2 ready</div>
                  <div>• TikTok Creator & YouTube Data API ready</div>
                </div>
              </div>
            </div>
          </div>

          {/* Autopilot Settings & Cadence Configuration */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Left: Configuration Form */}
            <div className="p-6 bg-white dark:bg-[#0f172a] border border-[#e2e8f0] dark:border-[#1e293b] rounded-2xl space-y-5">
              <div className="flex items-center justify-between border-b border-[#e2e8f0] dark:border-[#1e293b] pb-3">
                <h3 className="font-heading font-bold text-base text-[#0f172a] dark:text-[#f8fafc] flex items-center gap-2">
                  <SlidersHorizontal className="w-4 h-4 text-[#8c6d1f] dark:text-[#e2c06d]" />
                  <span>Autopilot Cadence & Strategy Controls</span>
                </h3>
                <span className="text-xs text-[#475569] dark:text-[#cbd5e1]">Live Sync</span>
              </div>

              <div className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-[#0f172a] dark:text-[#f8fafc] block">
                    Automation Frequency (How Often to Post):
                  </label>
                  <select
                    value={autopilot.frequency}
                    onChange={e => handleToggleAutopilot(autopilot.enabled, e.target.value, autopilot.autoPublish)}
                    className="w-full bg-white dark:bg-[#0f172a] border border-[#e2e8f0] dark:border-[#1e293b] rounded-xl text-xs text-[#0f172a] dark:text-[#f8fafc] p-3 focus:border-[#cbd5e1] dark:focus:border-[#e2c06d] focus:outline-none"
                  >
                    <option value="every_6_hours">⚡ High Velocity (Every 6 Hours — 4x Daily)</option>
                    <option value="daily">📅 Twice Daily (Morning & Evening — 2x Daily)</option>
                    <option value="once_daily">🌅 Daily Cadence (1x Daily at 09:00 AM)</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-[#0f172a] dark:text-[#f8fafc] block">
                    Auto-Publish Behavior:
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => handleToggleAutopilot(autopilot.enabled, autopilot.frequency, true)}
                      className={`p-3 rounded-xl border text-left text-xs transition-all ${
                        autopilot.autoPublish
                          ? 'bg-[#0f172a]/15 border-[#cbd5e1] dark:border-[#334155] text-[#0f172a] dark:text-[#f8fafc]'
                          : 'bg-white dark:bg-[#0f172a] border-[#e2e8f0] dark:border-[#1e293b] text-[#475569] dark:text-[#cbd5e1]'
                      }`}
                    >
                      <div className="font-bold flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Instant Auto-Publish</span>
                      </div>
                      <p className="text-[10px] text-[#475569] dark:text-[#cbd5e1] mt-1">Posts live directly to feeds without manual approval.</p>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleToggleAutopilot(autopilot.enabled, autopilot.frequency, false)}
                      className={`p-3 rounded-xl border text-left text-xs transition-all ${
                        !autopilot.autoPublish
                          ? 'bg-[#0f172a]/15 border-[#cbd5e1] dark:border-[#334155] text-[#0f172a] dark:text-[#f8fafc]'
                          : 'bg-white dark:bg-[#0f172a] border-[#e2e8f0] dark:border-[#1e293b] text-[#475569] dark:text-[#cbd5e1]'
                      }`}
                    >
                      <div className="font-bold flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5" />
                        <span>Queue for Review</span>
                      </div>
                      <p className="text-[10px] text-[#475569] dark:text-[#cbd5e1] mt-1">Generates to queue; requires 1-click 'Publish Now'.</p>
                    </button>
                  </div>
                </div>

                <div className="space-y-2 pt-2 border-t border-[#e2e8f0] dark:border-[#1e293b]">
                  <label className="text-xs font-semibold text-[#0f172a] dark:text-[#f8fafc] block">
                    Automated Content Assets Produced Per Cycle:
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                    <div className="p-3 bg-white dark:bg-[#0f172a] rounded-xl border border-[#e2e8f0] dark:border-[#1e293b] flex items-center gap-2.5">
                      <span className="w-2 h-2 rounded-full bg-[#0f172a]" />
                      <span className="text-[#0f172a] dark:text-[#f8fafc] font-semibold">Branded Graphic Post (1:1 / 16:9)</span>
                    </div>
                    <div className="p-3 bg-white dark:bg-[#0f172a] rounded-xl border border-[#e2e8f0] dark:border-[#1e293b] flex items-center gap-2.5">
                      <span className="w-2 h-2 rounded-full bg-[#0f172a]" />
                      <span className="text-[#0f172a] dark:text-[#f8fafc] font-semibold">9:16 Video Shorts & Reels</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: External Social API & Webhook Syndication */}
            <div className="p-6 bg-white dark:bg-[#0f172a] border border-[#e2e8f0] dark:border-[#1e293b] rounded-2xl space-y-5">
              <div className="flex items-center justify-between border-b border-[#e2e8f0] dark:border-[#1e293b] pb-3">
                <h3 className="font-heading font-bold text-base text-[#0f172a] dark:text-[#f8fafc] flex items-center gap-2">
                  <Radio className="w-4 h-4 text-[#0f172a] dark:text-[#f8fafc]" />
                  <span>External Social API & Webhook Syndication</span>
                </h3>
                <span className="text-xs font-mono text-[#0f172a] dark:text-[#f8fafc]">Endpoint Live</span>
              </div>

              <p className="text-xs text-[#475569] dark:text-[#cbd5e1] leading-relaxed">
                Connect external automation platforms (<strong>Zapier, Make.com, Buffer, or n8n</strong>) to listen to this endpoint and instantly broadcast new posts and videos to live accounts on Facebook, X, LinkedIn, YouTube, and TikTok.
              </p>

              <div className="space-y-2">
                <label className="text-[11px] font-semibold text-[#475569] dark:text-[#cbd5e1] uppercase tracking-wider block">
                  Autopilot Syndication Webhook URL:
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    readOnly
                    value={typeof window !== 'undefined' ? `${window.location.origin}/api/content/autopilot-webhook` : '/api/content/autopilot-webhook'}
                    className="flex-1 bg-white dark:bg-[#0f172a] border border-[#e2e8f0] dark:border-[#1e293b] rounded-xl text-xs text-[#0f172a] dark:text-[#f8fafc] font-mono px-3 py-2.5 focus:outline-none select-all"
                  />
                  <button
                    type="button"
                    onClick={() => handleCopy(typeof window !== 'undefined' ? `${window.location.origin}/api/content/autopilot-webhook` : '/api/content/autopilot-webhook', 'webhook_url')}
                    className="px-3.5 py-2.5 rounded-xl bg-[#f1f5f9] dark:bg-[#1e293b] hover:bg-[#e2e8f0] dark:hover:bg-[#334155] text-xs font-bold text-[#0f172a] dark:text-[#f8fafc] flex items-center gap-1.5 transition-all"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    <span>{copiedKey === 'webhook_url' ? 'Copied!' : 'Copy'}</span>
                  </button>
                </div>
              </div>

              <div className="p-4 bg-white dark:bg-[#0f172a] rounded-xl border border-[#e2e8f0] dark:border-[#1e293b] space-y-2">
                <span className="text-[11px] font-bold text-[#0f172a] dark:text-[#f8fafc] flex items-center gap-1.5">
                  <Terminal className="w-3.5 h-3.5 text-[#0f172a] dark:text-[#f8fafc]" />
                  <span>3-Minute Integration with Zapier / Make:</span>
                </span>
                <ol className="text-xs text-[#475569] dark:text-[#cbd5e1] space-y-1.5 list-decimal list-inside leading-relaxed">
                  <li>Create a new Zap or Scenario with a <strong>Webhooks by Zapier / Polling Trigger</strong>.</li>
                  <li>Paste the Webhook URL above as the trigger target.</li>
                  <li>Add action steps for <strong>Facebook Pages</strong>, <strong>X (Twitter)</strong>, <strong>LinkedIn</strong>, and <strong>YouTube</strong>.</li>
                  <li>Map <code className="text-[#0f172a] dark:text-[#f8fafc] bg-black/40 px-1 rounded">post.content.[platform]</code> and <code className="text-[#0f172a] dark:text-[#f8fafc] bg-black/40 px-1 rounded">post.imageUrl / post.videoUrl</code> to the publish fields.</li>
                </ol>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Teleprompter Full-Screen Modal */}
      {showTeleprompter && (
        <div className="fixed inset-0 z-50 bg-[#050811]/95 backdrop-blur-xl flex flex-col p-6 sm:p-12 animate-fade-in">
          {/* Top Control Header */}
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <div className="flex items-center gap-3">
              <Tv className="w-6 h-6 text-[#1e293b] dark:text-[#e2e8f0]" />
              <div>
                <h3 className="font-heading font-black text-xl text-white">
                  Executive Camera Teleprompter
                </h3>
                <span className="text-xs text-[#475569] dark:text-[#cbd5e1]">
                  Position your camera directly behind the screen & read naturally.
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              {/* Speed Controller */}
              <div className="flex items-center gap-1.5 bg-white dark:bg-[#0f172a] px-3 py-1.5 rounded-xl border border-white/10 text-xs">
                <span className="text-[#475569] dark:text-[#cbd5e1]">Speed:</span>
                {[0.75, 1, 1.25, 1.5].map(spd => (
                  <button
                    key={spd}
                    type="button"
                    onClick={() => setTeleprompterSpeed(spd)}
                    className={`px-2 py-0.5 rounded font-bold transition-colors ${
                      teleprompterSpeed === spd ? 'bg-[#0f172a] text-black' : 'text-white/70 hover:text-white'
                    }`}
                  >
                    {spd}x
                  </button>
                ))}
              </div>

              {/* Font Size */}
              <div className="flex items-center gap-1.5 bg-white dark:bg-[#0f172a] px-3 py-1.5 rounded-xl border border-white/10 text-xs">
                <span className="text-[#475569] dark:text-[#cbd5e1]">Size:</span>
                {(['text-xl', 'text-3xl', 'text-5xl'] as const).map(sz => (
                  <button
                    key={sz}
                    type="button"
                    onClick={() => setTeleprompterFontSize(sz)}
                    className={`px-2 py-0.5 rounded font-bold uppercase transition-colors ${
                      teleprompterFontSize === sz ? 'bg-[#0f172a] text-black' : 'text-white/70 hover:text-white'
                    }`}
                  >
                    {sz === 'text-xl' ? 'S' : sz === 'text-3xl' ? 'M' : 'L'}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => setShowTeleprompter(false)}
                className="px-4 py-2 rounded-xl bg-white/10 dark:bg-[#0f172a]/10 hover:bg-white dark:hover:bg-[#1e293b] text-white font-bold text-xs"
              >
                Close (ESC)
              </button>
            </div>
          </div>

          {/* Scrolling Text Container */}
          <div
            ref={teleprompterScrollRef}
            className="flex-1 overflow-y-auto py-12 px-4 max-w-4xl mx-auto scroll-smooth no-scrollbar"
          >
            <div className="space-y-12 pb-32">
              {storyboard.scenes.map((scene, idx) => (
                <div key={scene.id} className="space-y-3 border-l-4 border-[#cbd5e1] dark:border-[#334155] pl-6">
                  <span className="text-sm font-black uppercase tracking-wider text-[#1e293b] dark:text-[#e2e8f0] block font-mono">
                    [{scene.timing}] {scene.title}
                  </span>
                  <p className={`${teleprompterFontSize} font-heading font-black text-white leading-relaxed tracking-wide`}>
                    {scene.voiceover}
                  </p>
                  <span className="text-xs text-[#475569] dark:text-[#cbd5e1] italic block">
                    🎥 Action cue: {scene.visualCue}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
