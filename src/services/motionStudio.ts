// Motion Studio Engine: Sound Synthesis, Media Presets, and After Effects VFX Generators

export interface MediaPreset {
  id: string;
  name: string;
  shortName: string;
  url: string;
  videoUrl?: string;
  aspect: '9:16' | '16:9' | '1:1' | 'all';
  type: 'video_clip' | 'photo' | 'motion_loop';
  tag: string;
  category: string;
  description: string;
}

export function isVideoMediaUrl(url?: string): boolean {
  if (!url) return false;
  const decoded = url.includes('/api/media/proxy?url=')
    ? decodeURIComponent(url.split('/api/media/proxy?url=')[1] || '')
    : url;
  const lower = decoded.toLowerCase();
  return lower.includes('.mp4') || lower.includes('.webm') || lower.includes('.mov');
}

export function toSafeCanvasMediaUrl(url?: string): string {
  if (!url || url === 'canvas_loop' || url.startsWith('/') || url.startsWith('data:')) {
    return url || '';
  }
  if (url.startsWith('https://')) {
    return `/api/media/proxy?url=${encodeURIComponent(url)}`;
  }
  return url;
}

export const MEDIA_PRESETS: MediaPreset[] = [
  {
    id: 'sijilat_documents',
    name: 'Sijilat & MOIC Corporate Dossier (Studio HD)',
    shortName: 'Sijilat & MOIC',
    url: '/images/bahrain_sijilat_documents.jpg',
    aspect: 'all',
    type: 'photo',
    tag: '📜 CR & Legal HD',
    category: 'Sijilat & MOIC',
    description: 'Executive walnut desk with incorporation dossier, brass seal & Manama towers'
  },
  {
    id: 'investor_visa',
    name: 'Bahrain Investor Visa & Harbour View (Studio HD)',
    shortName: 'Investor Visa',
    url: '/images/investor_visa_residency.jpg',
    aspect: 'all',
    type: 'photo',
    tag: '🛂 Residency HD',
    category: 'Visas & Residency',
    description: 'Executive travel folio & passport overlooking Manama Harbour at twilight'
  },
  {
    id: 'finance_vat',
    name: 'Manama Financial Atrium & NBR VAT (Studio HD)',
    shortName: 'VAT & Finance',
    url: '/images/bahrain_finance_vat.jpg',
    aspect: '16:9',
    type: 'photo',
    tag: '🏛️ Finance HD',
    category: 'NBR VAT & Finance',
    description: 'Travertine & brass financial tower atrium overlooking Bahrain World Trade Center'
  },
  {
    id: 'ai_automation',
    name: 'AI, GEO & Enterprise Systems Studio (Studio HD)',
    shortName: 'AI & GEO Studio',
    url: '/images/ai_enterprise_automation.jpg',
    aspect: '16:9',
    type: 'photo',
    tag: '🤖 AI & GEO HD',
    category: 'AI & GEO Automation',
    description: 'Architectural dark anodized workstation overlooking evening city skyline'
  },
  {
    id: 'executive_advisory',
    name: 'Manama Waterfront Advisory Suite (Studio HD)',
    shortName: 'Advisory Suite',
    url: '/images/executive_advisory_meeting.jpg',
    aspect: 'all',
    type: 'photo',
    tag: '🤝 Advisory HD',
    category: 'Executive Advisory',
    description: 'Boutique twilight consultation lounge facing Bahrain WTC twin towers'
  },
  {
    id: 'bahrain_harbour',
    name: 'Gulf Coastal Skyline Night Timelapse (1080p HD)',
    shortName: 'Gulf Skyline HD',
    url: '/images/bahrain_harbour_shorts_1793617591962.jpg',
    videoUrl: '/api/media/proxy?url=https%3A%2F%2Fupload.wikimedia.org%2Fwikipedia%2Fcommons%2F7%2F70%2FDubai_skyline_2013.webm',
    aspect: '9:16',
    type: 'video_clip',
    tag: '🎬 1080p Motion',
    category: 'Manama Skyline',
    description: 'Real dusk-to-night illuminated Gulf skyscrapers & waterfront timelapse'
  },
  {
    id: 'financial_growth',
    name: 'Financial High-Rise Towers Dusk Timelapse (1080p HD)',
    shortName: 'Towers Timelapse',
    url: '/images/manama_skyline_square_1793617593135.jpg',
    videoUrl: '/api/media/proxy?url=https%3A%2F%2Fupload.wikimedia.org%2Fwikipedia%2Fcommons%2F6%2F64%2FTimelapse_of_high-rise_buildings_in_Tokyo.webm',
    aspect: '16:9',
    type: 'video_clip',
    tag: '📈 1080p Motion',
    category: 'Finance & Banking',
    description: 'High-contrast urban commercial district skyscraper clouds timelapse'
  },
  {
    id: 'bahrain_wtc_live',
    name: 'Manama World Trade Center & Harbour (Real HD)',
    shortName: 'Bahrain WTC Real',
    url: '/api/media/proxy?url=https%3A%2F%2Fthumb.wikimedia.org%2Fwikipedia%2Fcommons%2Fthumb%2F6%2F6d%2FManama_Bahrain_World_Trade_Centre_%2526_Bahrain_Financial_Harbour_1.jpg%2F1280px-Manama_Bahrain_World_Trade_Centre_%2526_Bahrain_Financial_Harbour_1.jpg',
    aspect: '16:9',
    type: 'video_clip',
    tag: '🇧🇭 Real Manama HD',
    category: 'Manama Skyline',
    description: 'Real Wikimedia Commons architectural photo with Ken Burns cinema motion'
  },
  {
    id: 'bahrain_harbour_panorama',
    name: 'Bahrain Financial Harbour Towers Bay (Real HD)',
    shortName: 'Harbour Bay HD',
    url: '/api/media/proxy?url=https%3A%2F%2Fthumb.wikimedia.org%2Fwikipedia%2Fcommons%2Fthumb%2F4%2F42%2FBahrain_Harbour_02_%252841326318610%2529.jpg%2F1280px-Bahrain_Harbour_02_%252841326318610%2529.jpg',
    aspect: '9:16',
    type: 'video_clip',
    tag: '🏢 Real Bahrain HD',
    category: 'Manama Skyline',
    description: 'Bahrain Financial Harbour commercial towers over Arabian Gulf'
  },
  {
    id: 'cyber_mesh',
    name: 'Cyber AI Neural Network Stream (Studio Motion)',
    shortName: 'AI Neural Matrix',
    url: '/images/cyber_ai_network_mesh_1793617593219.jpg',
    aspect: '9:16',
    type: 'video_clip',
    tag: '⚡ AI Motion',
    category: 'Autonomous AI',
    description: 'Dynamic cyan and gold neural stream with Ken Burns depth & particles'
  },
  {
    id: 'luxury_boardroom',
    name: 'Executive Boardroom at Sunset (Studio Motion)',
    shortName: 'Luxury Boardroom',
    url: '/images/luxury_boardroom_office_1793617592714.jpg',
    aspect: '16:9',
    type: 'video_clip',
    tag: '👑 Corporate Suite',
    category: 'Corporate Luxury',
    description: 'Obsidian marble conference suite overlooking glowing sunset skyline'
  },
  {
    id: 'manama_skyline',
    name: 'Manama Financial District Aerial (Studio HD)',
    shortName: 'Manama Skyline',
    url: '/images/manama_skyline_square_1793617593135.jpg',
    aspect: '1:1',
    type: 'video_clip',
    tag: '🏙️ Architectural HD',
    category: 'Architecture',
    description: 'Golden hour commercial district skyscrapers with coastal water view'
  },
  {
    id: 'canvas_particles',
    name: 'After Effects Golden Cyber Vortex (60fps Canvas Loop)',
    shortName: 'AE Particle Loop',
    url: 'canvas_loop',
    aspect: 'all',
    type: 'motion_loop',
    tag: '✨ 60fps Loop',
    category: 'Motion Graphics',
    description: 'Procedural golden embers, cyber particles and depth-of-field vortex'
  }
];

export interface DomainGraphicRecommendation {
  backdropUrl: string;
  backdropLabel: string;
  template: 'executive_spotlight' | 'data_matrix' | 'statutory_gazette' | 'contrarian_quote' | 'carousel_slide';
  theme: 'gold_luxury' | 'cyber_azure' | 'executive_sovereign';
  badge: string;
  stickerText: string;
  ctaText: string;
  authorTag: string;
}

export function matchDomainDesignToTopic(topicText: string, entityHint?: string): DomainGraphicRecommendation {
  const lower = (topicText || '').toLowerCase();
  const isTechBrand =
    entityHint === 'Back for Brand LLC' ||
    /\b(ai|geo|aeo|seo|crm|saas|automation|agent|search|perplexity|chatgpt|digital|marketing|ads|traffic|lead|software)\b/.test(lower);

  if (/\b(visa|residency|golden visa|npra|lmra|expat|work permit|passport|investor visa|family visa)\b/.test(lower)) {
    return {
      backdropUrl: '/images/investor_visa_residency.jpg',
      backdropLabel: 'Investor Visa & Manama Harbour HD',
      template: 'executive_spotlight',
      theme: 'gold_luxury',
      badge: 'BAHRAIN RESIDENCY BRIEF',
      stickerText: 'NPRA & LMRA COMPLIANT',
      ctaText: 'Check Visa Eligibility',
      authorTag: 'Ghazi Wazir | CEO Bab Al-Khaleej'
    };
  }

  if (/\b(vat|nbr|tax|dmtt|finance|bank|audit|compliance|gosi|wps|payroll|accounting)\b/.test(lower)) {
    return {
      backdropUrl: '/images/bahrain_finance_vat.jpg',
      backdropLabel: 'Manama Financial Atrium & VAT HD',
      template: 'statutory_gazette',
      theme: 'gold_luxury',
      badge: 'STATUTORY COMPLIANCE BRIEF',
      stickerText: '10% NBR VAT & GOVERNANCE',
      ctaText: 'Request Compliance Review',
      authorTag: 'Ghazi Wazir | CEO Bab Al-Khaleej'
    };
  }

  if (/\b(sijilat|moic|cr\b|commercial registration|company formation|business setup|incorporation|llc|wll|spc|100% foreign|ownership|license|licence|notary|lease)\b/.test(lower)) {
    return {
      backdropUrl: '/images/bahrain_sijilat_documents.jpg',
      backdropLabel: 'Sijilat & MOIC Corporate Dossier HD',
      template: 'statutory_gazette',
      theme: 'gold_luxury',
      badge: 'BAB AL-KHALEEJ · MANAMA',
      stickerText: '100% FOREIGN OWNERSHIP',
      ctaText: 'Book Formation Scoping',
      authorTag: 'Ghazi Wazir | CEO Bab Al-Khaleej'
    };
  }

  if (/\b(ai|agent|automation|crm|saas|workflow|neural|autonomous|software|llm)\b/.test(lower)) {
    return {
      backdropUrl: '/images/ai_enterprise_automation.jpg',
      backdropLabel: 'AI & Enterprise Automation Studio HD',
      template: 'data_matrix',
      theme: 'cyber_azure',
      badge: 'BACK FOR BRAND LLC · AI',
      stickerText: 'ENTERPRISE AI SYSTEMS',
      ctaText: 'Architect Your Stack',
      authorTag: 'Ghazi Wazir | Back for Brand LLC'
    };
  }

  if (/\b(geo|aeo|seo|google|search|ranking|schema|visibility|content|marketing|ads)\b/.test(lower)) {
    return {
      backdropUrl: '/images/cyber_ai_network_mesh_1793617593219.jpg',
      backdropLabel: 'GEO / AEO Search Authority Mesh HD',
      template: 'data_matrix',
      theme: 'cyber_azure',
      badge: 'GEO · AEO · SEO AUTHORITY',
      stickerText: 'AI SEARCH CITATION SYSTEM',
      ctaText: 'Audit Search Visibility',
      authorTag: 'Ghazi Wazir | Back for Brand LLC'
    };
  }

  if (/\b(ceo|advisory|strategy|consult|mistake|truth|contrarian|vs|compare|guide|checklist|step)\b/.test(lower)) {
    return {
      backdropUrl: '/images/executive_advisory_meeting.jpg',
      backdropLabel: 'Manama Waterfront Advisory Suite HD',
      template: /\b(mistake|truth|stop|why)\b/.test(lower) ? 'contrarian_quote' : 'carousel_slide',
      theme: isTechBrand ? 'cyber_azure' : 'executive_sovereign',
      badge: isTechBrand ? 'BACK FOR BRAND · STRATEGY' : 'EXECUTIVE ADVISORY BRIEF',
      stickerText: 'MANAMA GCC ADVISORY',
      ctaText: 'Schedule Executive Call',
      authorTag: 'Ghazi Wazir | Executive Ecosystem'
    };
  }

  if (isTechBrand) {
    return {
      backdropUrl: '/images/ai_enterprise_automation.jpg',
      backdropLabel: 'AI & Enterprise Studio HD',
      template: 'data_matrix',
      theme: 'cyber_azure',
      badge: 'BACK FOR BRAND LLC',
      stickerText: 'DIGITAL GROWTH & AI',
      ctaText: 'Launch Growth Audit',
      authorTag: 'Ghazi Wazir | Back for Brand LLC'
    };
  }

  return {
    backdropUrl: '/images/luxury_boardroom_office_1793617592714.jpg',
    backdropLabel: 'Executive Boardroom Skyline HD',
    template: 'executive_spotlight',
    theme: 'gold_luxury',
    badge: 'BAB AL-KHALEEJ · BAHRAIN',
    stickerText: 'VERIFIED CORPORATE SETUP',
    ctaText: 'Book Consultation',
    authorTag: 'Ghazi Wazir | CEO Bab Al-Khaleej'
  };
}

// Web Audio API Synthesized Studio Sound FX (Zero external dependencies)
let globalAudioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!globalAudioCtx) {
    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    if (AudioContextClass) {
      globalAudioCtx = new AudioContextClass();
    }
  }
  if (globalAudioCtx && globalAudioCtx.state === 'suspended') {
    globalAudioCtx.resume().catch(() => {});
  }
  return globalAudioCtx;
}

export function playMotionSoundFX(type: 'whoosh' | 'impact' | 'click' | 'shimmer'): void {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    if (type === 'whoosh') {
      // Cinematic After Effects Transition Whoosh (Bandpassed noise sweep)
      const bufferSize = Math.floor(ctx.sampleRate * 0.32);
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = Math.random() * 2 - 1;
      }
      const noise = ctx.createBufferSource();
      noise.buffer = buffer;

      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.Q.setValueAtTime(3.0, now);
      filter.frequency.setValueAtTime(280, now);
      filter.frequency.exponentialRampToValueAtTime(2600, now + 0.14);
      filter.frequency.exponentialRampToValueAtTime(320, now + 0.32);

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.01, now);
      gain.gain.linearRampToValueAtTime(0.22, now + 0.14);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.32);

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      noise.start(now);
    } else if (type === 'impact') {
      // Cinematic 808 Sub-Bass Impact Hit
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(130, now);
      osc.frequency.exponentialRampToValueAtTime(36, now + 0.28);

      gain.gain.setValueAtTime(0.38, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.35);
    } else if (type === 'click') {
      // Subtle mechanical tick for subtitle karaoke
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(900, now);
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.04);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.04);
    } else if (type === 'shimmer') {
      // High sparkle shimmer for gold badges
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(1800, now);
      osc.frequency.linearRampToValueAtTime(2600, now + 0.2);
      gain.gain.setValueAtTime(0.06, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.25);
    }
  } catch (err) {
    // Graceful fallback if audio is restricted by autoplay policies
  }
}

// Particle System for After Effects Particular effect
export class ParticleSimulation {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D | null;
  private particles: Array<{
    x: number;
    y: number;
    radius: number;
    vx: number;
    vy: number;
    alpha: number;
    color: string;
    pulseSpeed: number;
  }> = [];
  private animId: number = 0;
  private isRunning: boolean = false;

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.initParticles();
  }

  private initParticles() {
    this.particles = [];
    const count = 35;
    const colors = ['#e8c872', '#d4af37', '#38bdf8', '#00f2fe', '#ffffff'];
    for (let i = 0; i < count; i++) {
      this.particles.push({
        x: Math.random() * this.canvas.width,
        y: Math.random() * this.canvas.height,
        radius: Math.random() * 2.5 + 0.8,
        vx: (Math.random() - 0.5) * 0.4,
        vy: -(Math.random() * 0.8 + 0.3), // Drifting upward like embers
        alpha: Math.random() * 0.6 + 0.2,
        color: colors[Math.floor(Math.random() * colors.length)],
        pulseSpeed: Math.random() * 0.03 + 0.01
      });
    }
  }

  public resize(width: number, height: number) {
    this.canvas.width = width;
    this.canvas.height = height;
    this.initParticles();
  }

  public start() {
    if (this.isRunning) return;
    this.isRunning = true;
    const loop = () => {
      this.draw();
      if (this.isRunning) {
        this.animId = requestAnimationFrame(loop);
      }
    };
    this.animId = requestAnimationFrame(loop);
  }

  public stop() {
    this.isRunning = false;
    cancelAnimationFrame(this.animId);
  }

  private draw() {
    if (!this.ctx) return;
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

    for (const p of this.particles) {
      p.x += p.vx;
      p.y += p.vy;
      p.alpha += Math.sin(Date.now() * p.pulseSpeed * 0.01) * 0.01;
      p.alpha = Math.max(0.15, Math.min(0.85, p.alpha));

      // Reset when particle floats off the top
      if (p.y < -10) {
        p.y = this.canvas.height + 10;
        p.x = Math.random() * this.canvas.width;
      }
      if (p.x < -10) p.x = this.canvas.width + 10;
      if (p.x > this.canvas.width + 10) p.x = -10;

      this.ctx.save();
      this.ctx.globalAlpha = p.alpha;
      this.ctx.beginPath();
      this.ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      this.ctx.fillStyle = p.color;
      this.ctx.shadowColor = p.color;
      this.ctx.shadowBlur = 8;
      this.ctx.fill();
      this.ctx.restore();
    }
  }
}
