import { useState, useEffect } from 'react';
import { Building2, ShieldCheck, Globe, Bot, Sparkles } from 'lucide-react';

interface FocusPillar {
  id: string;
  badge: string;
  icon: typeof Sparkles;
  title: string;
  description: string;
}

const FOCUS_PILLARS: FocusPillar[] = [
  {
    id: 'pillar-sijilat',
    badge: 'Bab Al-Khaleej · Manama, Bahrain',
    icon: Building2,
    title: 'Sijilat Commercial Registration & 100% Foreign Ownership Guidance',
    description:
      'From The Collective Hub at Yateem Center in Manama, we prepare MOIC activity selection, MOA drafting, and municipality address coordination. VERIFY against official source (Sijilat, MOIC, NPRA, LMRA).',
  },
  {
    id: 'pillar-visas',
    badge: 'Bahrain Residency & Mobility',
    icon: ShieldCheck,
    title: 'NPRA Investor Visas, Golden Residency Review & LMRA Quotas',
    description:
      'Structured filing support for shareholder self-sponsorship visas, dependent permits, and LMRA employee quotas. Final eligibility and timelines remain subject to official Bahraini authority review.',
  },
  {
    id: 'pillar-geo',
    badge: 'Back for Brand LLC · Florida, USA',
    icon: Globe,
    title: 'Technical SEO, Answer Engine (AEO) & Generative Search Architecture',
    description:
      'Built for businesses seeking clean Schema.org entity graphs, answer-first copy, and technical visibility across Google Search, Perplexity, ChatGPT, and Gemini.',
  },
  {
    id: 'pillar-agents',
    badge: '24/7 Revenue Systems',
    icon: Bot,
    title: 'Multilingual AI Sales Agents & Conversion Funnels',
    description:
      'Grounded conversational qualification in English, Arabic, and Urdu connected to real appointment calendars and tamper-evident CRM routing.',
  },
];

export function AnimatedHeadlines() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex(prev => (prev + 1) % FOCUS_PILLARS.length);
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  const current = FOCUS_PILLARS[currentIndex];
  const IconComponent = current.icon;

  return (
    <div className="space-y-5 flex flex-col justify-start">
      {/* Quiet Editorial Eyebrow */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-2 border-b border-[#cbd5e1]/20 dark:border-[#334155]/20">
        <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#8c6d1f] dark:text-[#e2c06d]">
          <Sparkles className="w-3.5 h-3.5 text-[#8c6d1f] dark:text-[#e2c06d]" />
          <span>Ghazi Wazir · Manama, Bahrain &amp; Florida, USA</span>
        </div>

        <span className="text-[11px] font-medium text-[#475569] dark:text-[#cbd5e1]">
          Bab Al-Khaleej &amp; Back for Brand LLC
        </span>
      </div>

      {/* Single Stable Semantic H1 for Search & Answer Engines */}
      <div className="space-y-3.5">
        <h1 className="font-heading font-bold text-4xl sm:text-5xl lg:text-[3.5rem] text-[#0f172a] dark:text-[#f8fafc] leading-[1.08] tracking-tight">
          Bahrain Company Formation &amp; Business Advisory{' '}
          <span className="text-gold-gradient">— Built to Establish, Grow &amp; Automate.</span>
        </h1>

        <p className="text-sm sm:text-base lg:text-[17px] text-[#1e293b] dark:text-[#e2e8f0] leading-relaxed max-w-2xl">
          Foreign founders launch compliantly in Manama through <strong className="text-[#0f172a] dark:text-[#f8fafc]">Bab Al-Khaleej</strong> (Sijilat CR, NPRA residency, LMRA permits, attestation), then scale globally with <strong className="text-[#0f172a] dark:text-[#f8fafc]">Back for Brand LLC</strong> (GEO, AEO, AI agents &amp; funnels).
        </p>
      </div>

      {/* Interactive Focus Spotlight (Sub-heading Pillar Switcher without mutating H1) */}
      <div className="p-4 sm:p-5 rounded-2xl bg-[#f8fafc] dark:bg-[#0b1220] border border-[#e2e8f0] dark:border-[#1e293b] space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-[#8c6d1f] dark:text-[#e2c06d]">
            <IconComponent className="w-3.5 h-3.5 text-[#8c6d1f] dark:text-[#e2c06d]" />
            <span>{current.badge}</span>
          </div>
          <div className="flex items-center gap-1">
            {FOCUS_PILLARS.map((pillar, i) => (
              <button
                key={pillar.id}
                type="button"
                onClick={() => setCurrentIndex(i)}
                className="min-h-[28px] px-1 flex items-center justify-center rounded-full transition-all"
                aria-label={`View executive pillar ${i + 1}: ${pillar.badge}`}
              >
                <span
                  className={`block h-1.5 rounded-full transition-all duration-300 ${
                    i === currentIndex
                      ? 'w-6 bg-[#0f172a]'
                      : 'w-2 bg-[#e2e8f0] hover:bg-[#0f172a]/50'
                  }`}
                />
              </button>
            ))}
          </div>
        </div>

        <p className="text-sm font-semibold text-[#0f172a] dark:text-[#f8fafc]">
          {current.title}
        </p>
        <p className="text-xs text-[#475569] dark:text-[#cbd5e1] leading-relaxed">
          {current.description}
        </p>
      </div>
    </div>
  );
}
