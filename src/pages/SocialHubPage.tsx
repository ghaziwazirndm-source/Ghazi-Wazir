import { useMemo } from 'react';
import { useLocation, useSearchParams, Link } from 'react-router-dom';
import { ExternalLink, ShieldCheck, MessageCircle, Globe, ArrowUpRight } from 'lucide-react';
import { SEOHead } from '../components/SEOHead';
import { AuthorityLinksBar } from '../components/AuthorityLinksBar';
import { useSocialSettings } from '../services/useSocialSettings';
import type { SocialAccountItem } from '../types';

const PLATFORM_STYLE: Record<string, { color: string; icon: string }> = {
  whatsapp: { color: '#25D366', icon: '💬' },
  linkedin: { color: '#0A66C2', icon: 'in' },
  facebook: { color: '#1877F2', icon: 'f' },
  instagram: { color: '#E4405F', icon: '📷' },
  x: { color: '#0f172a', icon: '𝕏' },
  youtube: { color: '#FF0000', icon: '▶' },
  tiktok: { color: '#0f172a', icon: '🎵' },
  telegram: { color: '#229ED9', icon: '✈' },
  threads: { color: '#0f172a', icon: '@' },
  snapchat: { color: '#FACC15', icon: '👻' },
  medium: { color: '#0f172a', icon: 'M' },
  github: { color: '#24292e', icon: 'GH' },
  google: { color: '#4285F4', icon: 'G' },
  upwork: { color: '#14A800', icon: 'Up' },
  fiverr: { color: '#1DBF73', icon: 'fi' },
  freelancer: { color: '#29B2FE', icon: 'fl' },
  pph: { color: '#FF5722', icon: 'P' },
  clutch: { color: '#1B365D', icon: 'C' },
  trustpilot: { color: '#00B67A', icon: '★' },
  pinterest: { color: '#BD081C', icon: 'P' },
};

export function SocialHubPage() {
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const { accounts, embedSettings, socialMap } = useSocialSettings();

  const isEmbed = location.pathname.startsWith('/embed') || searchParams.get('embed') === '1';
  const theme = searchParams.get('theme') || embedSettings.theme || 'auto';
  const layout = searchParams.get('layout') || embedSettings.layout || 'grid';

  const visibleAccounts = useMemo<SocialAccountItem[]>(() => {
    if (accounts.length > 0) {
      return accounts.filter(a => a.enabled && a.url);
    }
    return Object.entries(socialMap).map(([key, url]) => ({
      key,
      name: key.charAt(0).toUpperCase() + key.slice(1),
      category: 'Social & Video',
      url,
      handle: key,
      enabled: true,
    }));
  }, [accounts, socialMap]);

  const containerThemeClasses =
    theme === 'dark'
      ? 'bg-[#0b1220] text-[#f8fafc]'
      : theme === 'light'
      ? 'bg-[#f8fafc] text-[#0f172a]'
      : theme === 'gold'
      ? 'bg-[#0f172a] text-[#f8fafc]'
      : 'bg-[#f8fafc] dark:bg-[#0b1220] text-[#0f172a] dark:text-[#f8fafc]';

  const cardThemeClasses =
    theme === 'dark' || theme === 'gold'
      ? 'bg-[#0f172a] border-[#1e293b] text-[#f8fafc] hover:border-[#e2c06d]'
      : theme === 'light'
      ? 'bg-white border-[#e2e8f0] text-[#0f172a] hover:border-[#b48a32]'
      : 'bg-white dark:bg-[#0f172a] border-[#e2e8f0] dark:border-[#1e293b] text-[#0f172a] dark:text-[#f8fafc] hover:border-[#b48a32] dark:hover:border-[#e2c06d]';

  const subtextClass =
    theme === 'dark' || theme === 'gold'
      ? 'text-[#cbd5e1]'
      : theme === 'light'
      ? 'text-[#475569]'
      : 'text-[#475569] dark:text-[#cbd5e1]';

  return (
    <>
      <SEOHead
        title="Official Social Channels & Connect Hub | Ghazi Wazir"
        description="Connect with Ghazi Wazir across WhatsApp VIP, LinkedIn, Instagram, YouTube, X, TikTok, and verified corporate channels for Bab Al-Khaleej and Back for Brand LLC."
        canonical={isEmbed ? undefined : 'https://ghazi-wazir.vercel.app/social'}
        noindex={isEmbed}
      />

      <div className={`${isEmbed ? 'min-h-screen p-4 sm:p-6' : 'py-12 sm:py-16 px-4 sm:px-6 lg:px-8'} ${containerThemeClasses}`}>
        <div className="max-w-4xl mx-auto space-y-6">
          {/* Header Card */}
          <div className={`rounded-2xl border p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-sm ${cardThemeClasses}`}>
            <div className="flex items-center gap-4">
              <img
                src="/ghazi-wazir-photo.jpg"
                alt="Ghazi Wazir"
                className="w-14 h-14 rounded-2xl object-cover border border-[#b48a32]/70 shrink-0"
              />
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="font-heading font-bold text-lg sm:text-xl">
                    {embedSettings.title}
                  </h1>
                  <ShieldCheck className="w-4 h-4 text-[#b48a32] dark:text-[#e2c06d] shrink-0" />
                </div>
                <p className={`text-xs mt-0.5 ${subtextClass}`}>
                  {embedSettings.subtitle}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <a
                href={socialMap.whatsapp || 'https://wa.me/97334398754'}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-xl bg-[#25D366] text-[#07110b] font-bold text-xs flex items-center gap-1.5 hover:opacity-95 transition-opacity"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp VIP</span>
              </a>
              <a
                href="https://ghazi-wazir.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-2 rounded-xl border border-[#b48a32]/60 text-xs font-bold flex items-center gap-1 text-[#8c6d1f] dark:text-[#e2c06d]"
              >
                <Globe className="w-3.5 h-3.5" />
                <span>Website</span>
                <ArrowUpRight className="w-3 h-3" />
              </a>
            </div>
          </div>

          {/* Dynamic Channels Grid / List / Compact */}
          {layout === 'compact' ? (
            <div className="flex flex-wrap gap-2.5">
              {visibleAccounts.map(acc => {
                const style = PLATFORM_STYLE[acc.key] || { color: '#0f172a', icon: '★' };
                return (
                  <a
                    key={acc.key}
                    href={acc.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border text-xs font-semibold transition-all shadow-sm ${cardThemeClasses}`}
                  >
                    <span
                      className="w-6 h-6 rounded-md flex items-center justify-center text-[10px] font-bold text-white shrink-0"
                      style={{ backgroundColor: style.color }}
                    >
                      {style.icon}
                    </span>
                    <span>{acc.name}</span>
                    <ExternalLink className="w-3 h-3 opacity-60" />
                  </a>
                );
              })}
            </div>
          ) : (
            <div
              className={
                layout === 'list'
                  ? 'grid grid-cols-1 gap-3'
                  : 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5'
              }
            >
              {visibleAccounts.map(acc => {
                const style = PLATFORM_STYLE[acc.key] || { color: '#0f172a', icon: '★' };
                return (
                  <a
                    key={acc.key}
                    href={acc.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex items-center gap-3 p-3.5 rounded-xl border transition-all duration-200 hover:-translate-y-0.5 shadow-sm group ${cardThemeClasses}`}
                  >
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center text-xs font-bold text-white shrink-0 shadow-sm"
                      style={{ backgroundColor: style.color }}
                    >
                      {style.icon}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="text-xs font-bold truncate group-hover:text-[#b48a32] dark:group-hover:text-[#e2c06d]">
                        {acc.name}
                      </div>
                      <div className={`text-[11px] truncate ${subtextClass}`}>
                        {acc.oauthAccountName || acc.handle || 'Official Verified Link'}
                      </div>
                    </div>
                    <ExternalLink className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100 shrink-0" />
                  </a>
                );
              })}
            </div>
          )}

          {!isEmbed && (
            <div className="space-y-8 pt-2">
              <div className="text-center">
                <Link
                  to="/contact"
                  className="text-xs font-semibold text-[#8c6d1f] dark:text-[#e2c06d] hover:underline"
                >
                  Need direct executive assistance? Contact Manama Office (+973 3439 8754) &rarr;
                </Link>
              </div>
              <AuthorityLinksBar scope="both" excludePath="/social" />
            </div>
          )}
        </div>
      </div>
    </>
  );
}
