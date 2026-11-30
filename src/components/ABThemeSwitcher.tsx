import { useState, useEffect } from 'react';
import { useABTheme } from '../context/ABThemeContext';
import { useToast } from '../context/ToastContext';
import { ABVariantId } from '../types';
import { Palette, Sparkles, Check, ChevronUp, ChevronDown, Volume2, VolumeX, BarChart3, Bell, X, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';

export function ABThemeSwitcher() {
  const { currentVariant, variantId, variants, setVariant, stats } = useABTheme();
  const { showToast, soundEnabled, toggleSound, themeToast } = useToast();
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleToggle = () => setIsOpen(prev => !prev);
    window.addEventListener('gw:toggle-theme-switcher', handleToggle);
    return () => window.removeEventListener('gw:toggle-theme-switcher', handleToggle);
  }, []);

  const handleSelectVariant = (id: ABVariantId) => {
    setVariant(id);
    const target = variants.find(v => v.id === id);
    if (target) {
      const toastTheme = id === 'variant_modern_emerald' ? 'emerald' : id === 'variant_modern_titanium' ? 'sapphire' : 'sapphire';
      themeToast(toastTheme, `Modern Theme Switched: ${target.name}`, `Now viewing ${target.badge}. Deployed across all pages.`);
    }
  };

  const handleTestToast = (theme: 'gold' | 'emerald' | 'sapphire' | 'crimson') => {
    if (theme === 'emerald') {
      showToast({
        title: 'Bahrain CR Application Approved',
        message: 'Bab Al-Khaleej has expedited Sijilat Commercial Registration approval with NPRA clearance.',
        theme: 'emerald',
        type: 'success',
        duration: 5000,
        action: {
          label: 'View Dossier',
          onClick: () => {}
        }
      });
    } else if (theme === 'sapphire') {
      showToast({
        title: 'GEO & AEO Citation Ingested',
        message: 'Back for Brand semantic entities indexed in Google Gemini & Perplexity answer engines.',
        theme: 'sapphire',
        type: 'info',
        duration: 5000
      });
    } else if (theme === 'crimson') {
      showToast({
        title: 'Security Alert: Prompt Injection Blocked',
        message: 'WAF & AI Agent Firewall intercepted untrusted payload; zero breach detected.',
        theme: 'crimson',
        type: 'error',
        duration: 5000
      });
    } else {
      showToast({
        title: 'High-Ticket Consultation Reserved',
        message: 'CEO VIP consultation confirmed for Bahrain CR & Global Technology Funnels.',
        theme: 'gold',
        type: 'warning',
        duration: 5000
      });
    }
  };

  return (
    <aside aria-label="A/B theme switcher" className="fixed bottom-[72px] left-3 right-3 md:right-auto md:bottom-5 md:left-5 z-40 pointer-events-none md:pointer-events-auto">
      {/* Floating Pill Trigger (Desktop only; mobile uses unified MobileBottomBar) */}
      {!isOpen && (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="hidden md:flex pointer-events-auto group items-center gap-2.5 px-3.5 py-2 rounded-full bg-white/90 dark:bg-[#0f172a]/90 hover:bg-[#1a1a28] border border-[#e2e8f0] dark:border-[#1e293b] hover:border-[#cbd5e1] dark:hover:border-[#e2c06d] backdrop-blur-xl shadow-2xl transition-all hover:scale-105 text-left"
          title="Open A/B Theme & Toast Controller"
        >
          <div
            className="w-3.5 h-3.5 rounded-full border border-white/40 shadow-sm transition-transform group-hover:scale-110"
            style={{ backgroundColor: currentVariant.colors.accent }}
          />
          <div className="flex flex-col">
            <span className="text-[10px] uppercase font-bold tracking-wider text-[#475569] dark:text-[#cbd5e1] group-hover:text-[#8c6d1f] transition-colors flex items-center gap-1">
              <span>A/B TEST ACTIVE</span>
              <Palette className="w-3 h-3 text-[#8c6d1f] dark:text-[#e2c06d]" />
            </span>
            <span className="text-xs font-semibold text-[#0f172a] dark:text-[#f8fafc] truncate max-w-[150px]">
              {currentVariant.name}
            </span>
          </div>
          <ChevronUp className="w-3.5 h-3.5 text-[#475569] dark:text-[#cbd5e1] group-hover:text-[#0f172a]" />
        </button>
      )}

      {/* Expanded Modal / Glass Card */}
      {isOpen && (
        <div className="pointer-events-auto w-full max-w-[380px] mx-auto md:mx-0 md:w-[380px] max-h-[75vh] overflow-y-auto p-4 rounded-2xl bg-white/98 dark:bg-[#0f172a]/98 border border-[#e2e8f0] dark:border-[#1e293b] shadow-[0_20px_50px_rgba(0,0,0,0.85)] backdrop-blur-2xl animate-in fade-in slide-in-from-bottom-3 duration-200">
          {/* Header */}
          <div className="flex items-center justify-between pb-3 border-b border-[#e2e8f0] dark:border-[#1e293b]">
            <div className="flex items-center gap-2">
              <Palette className="w-4 h-4 text-[#8c6d1f] dark:text-[#e2c06d]" />
              <div>
                <p className="text-xs font-bold text-[#0f172a] dark:text-[#f8fafc] uppercase tracking-wider">A/B Testing Theme Engine</p>
                <p className="text-[10px] text-[#475569] dark:text-[#cbd5e1]">Live Split-Test &amp; Toast Experience</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="p-1 rounded-lg text-[#475569] dark:text-[#cbd5e1] hover:text-[#0f172a] dark:hover:text-white hover:bg-[#f1f5f9] dark:hover:bg-[#1e293b] transition-colors"
              aria-label="Close theme switcher"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Theme Variant Options */}
          <div className="mt-3 space-y-2">
            <div className="text-[11px] font-bold text-[#475569] dark:text-[#cbd5e1] uppercase tracking-wider flex items-center justify-between">
              <span>Select Active Variant</span>
              <span className="text-[10px] text-[#0f172a] dark:text-[#f8fafc] font-mono">
                {stats.variants[variantId]?.convRate}% Conv.
              </span>
            </div>

            {variants.map(v => {
              const isSelected = v.id === variantId;
              const isWinner = stats.winner === v.id;
              const vStats = stats.variants[v.id];

              return (
                <button
                  key={v.id}
                  type="button"
                  onClick={() => handleSelectVariant(v.id)}
                  className={`w-full p-2.5 rounded-xl border text-left transition-all flex items-center justify-between ${
                    isSelected
                      ? 'border-[#cbd5e1] dark:border-[#334155] bg-[#1a1a28] shadow-[0_0_15px_rgba(232,200,114,0.15)]'
                      : 'border-[#e2e8f0] dark:border-[#1e293b] bg-[#f8fafc] dark:bg-[#0b1220] hover:border-[#3a3a4e] hover:bg-[#141420]'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className="w-5 h-5 rounded-lg border border-white/20 flex items-center justify-center shrink-0 shadow-sm"
                      style={{ backgroundColor: v.colors.surface }}
                    >
                      <div
                        className="w-2.5 h-2.5 rounded-full"
                        style={{ backgroundColor: v.colors.accent }}
                      />
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="text-xs font-bold text-[#0f172a] dark:text-[#f8fafc]">{v.name}</span>
                        {isWinner && (
                          <span className="px-1.5 py-0.2 rounded text-[9px] font-bold bg-[#f1f5f9] dark:bg-[#1e293b] text-[#0f172a] dark:text-[#f8fafc] border border-[#cbd5e1]/40 dark:border-[#334155]/40">
                            LEADER
                          </span>
                        )}
                      </div>
                      <span className="text-[10px] text-[#475569] dark:text-[#cbd5e1] block line-clamp-1">{v.scope}</span>
                    </div>
                  </div>

                  <div className="text-right pl-2">
                    {isSelected ? (
                      <Check className="w-4 h-4 text-[#8c6d1f] dark:text-[#e2c06d]" />
                    ) : (
                      <span className="text-[10px] font-mono text-[#475569] dark:text-[#cbd5e1]">{vStats?.convRate || 0}%</span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Toast Notification Showcase */}
          <div className="mt-4 pt-3 border-t border-[#e2e8f0] dark:border-[#1e293b]">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[11px] font-bold text-[#475569] dark:text-[#cbd5e1] uppercase tracking-wider flex items-center gap-1">
                <Bell className="w-3 h-3 text-[#8c6d1f] dark:text-[#e2c06d]" />
                <span>Test Toast Themes</span>
              </span>
              <button
                type="button"
                onClick={toggleSound}
                className="text-[10px] text-[#475569] dark:text-[#cbd5e1] hover:text-[#0f172a] dark:hover:text-white flex items-center gap-1"
                title="Toggle Chime Sound"
              >
                {soundEnabled ? <Volume2 className="w-3 h-3 text-[#8c6d1f] dark:text-[#e2c06d]" /> : <VolumeX className="w-3 h-3 text-red-400" />}
                <span>{soundEnabled ? 'Chime ON' : 'Muted'}</span>
              </button>
            </div>

            <div className="grid grid-cols-4 gap-1.5">
              <button
                type="button"
                onClick={() => handleTestToast('gold')}
                className="px-2 py-1.5 rounded-lg bg-[#1a1710] border border-[#cbd5e1]/40 dark:border-[#334155]/40 hover:border-[#cbd5e1] dark:hover:border-[#e2c06d] text-[10px] font-semibold text-[#8c6d1f] dark:text-[#e2c06d] transition-colors text-center"
              >
                Gold
              </button>
              <button
                type="button"
                onClick={() => handleTestToast('emerald')}
                className="px-2 py-1.5 rounded-lg bg-[#0c1f15] border border-[#cbd5e1]/40 dark:border-[#334155]/40 hover:border-[#cbd5e1] dark:hover:border-[#e2c06d] text-[10px] font-semibold text-[#0f172a] dark:text-[#f8fafc] transition-colors text-center"
              >
                Emerald
              </button>
              <button
                type="button"
                onClick={() => handleTestToast('sapphire')}
                className="px-2 py-1.5 rounded-lg bg-[#0b172a] border border-[#cbd5e1]/40 dark:border-[#334155]/40 hover:border-[#cbd5e1] dark:hover:border-[#e2c06d] text-[10px] font-semibold text-[#0f172a] dark:text-[#f8fafc] transition-colors text-center"
              >
                Sapphire
              </button>
              <button
                type="button"
                onClick={() => handleTestToast('crimson')}
                className="px-2 py-1.5 rounded-lg bg-[#240c0f] border border-red-500/40 hover:border-red-500 text-[10px] font-semibold text-red-400 transition-colors text-center"
              >
                Crimson
              </button>
            </div>
          </div>

          {/* Footer stats & link */}
          <div className="mt-3.5 pt-2.5 border-t border-[#e2e8f0] dark:border-[#1e293b] flex items-center justify-between text-[11px]">
            <span className="text-[#475569] dark:text-[#cbd5e1]">
              Split sample: <strong className="text-[#0f172a] dark:text-[#f8fafc]">{stats.totalImpressions}</strong> visits
            </span>
            <Link
              to="/admin"
              onClick={() => setIsOpen(false)}
              className="text-[#8c6d1f] dark:text-[#e2c06d] hover:underline font-semibold flex items-center gap-1"
            >
              <BarChart3 className="w-3 h-3" />
              <span>Full A/B Matrix →</span>
            </Link>
          </div>
        </div>
      )}
    </aside>
  );
}
