import { Sparkles } from 'lucide-react';

export function AnimatedHeadlines() {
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
    </div>
  );
}
