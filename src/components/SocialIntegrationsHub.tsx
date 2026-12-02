import React, { useState, useEffect, useCallback, useMemo } from 'react';
import {
  Link2,
  Copy,
  Check,
  ExternalLink,
  Code2,
  Share2,
  Save,
  RefreshCw,
  Plug,
  Unplug,
  ShieldCheck,
  AlertCircle,
  Plus,
  Eye,
  EyeOff,
  Sparkles,
  Globe,
  CheckCircle2,
  Info
} from 'lucide-react';
import { api } from '../services/api';
import { notifySocialSettingsUpdated } from '../services/useSocialSettings';
import { SocialAccountItem, SocialEmbedSettings } from '../types';

interface OAuthProviderInfo {
  platform: 'meta' | 'linkedin' | 'x' | 'google' | 'tiktok' | 'github';
  label: string;
  configured: boolean;
  envVars: string[];
  callbackUrl: string;
  connected: boolean;
  connectedAccountNames: string[];
}

interface SocialIntegrationsHubProps {
  onNotify?: (message: string, type: 'success' | 'error' | 'info') => void;
}

export function SocialIntegrationsHub({ onNotify }: SocialIntegrationsHubProps) {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [accounts, setAccounts] = useState<SocialAccountItem[]>([]);
  const [embedSettings, setEmbedSettings] = useState<SocialEmbedSettings>({
    title: 'Ghazi Wazir — Official Channels & Executive Connect',
    subtitle: 'Bab Al-Khaleej (Bahrain) · Back for Brand LLC (USA)',
    layout: 'grid',
    theme: 'auto',
    showBranding: true,
  });
  const [oauthProviders, setOauthProviders] = useState<OAuthProviderInfo[]>([]);
  const [origin, setOrigin] = useState<string>(() =>
    typeof window !== 'undefined' ? window.location.origin : 'https://ghazi-wazir.vercel.app'
  );
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [oauthSetupTip, setOauthSetupTip] = useState<{
    label: string;
    callbackUrl: string;
    requiredEnvVars: string[];
    message: string;
  } | null>(null);
  const [customName, setCustomName] = useState('');
  const [customUrl, setCustomUrl] = useState('');
  const [customHandle, setCustomHandle] = useState('');
  const [showAddCustom, setShowAddCustom] = useState(false);

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const data = await api.getSocialIntegrations();
      setAccounts(Array.isArray(data.accounts) ? data.accounts : []);
      if (data.embedSettings) setEmbedSettings(data.embedSettings);
      if (Array.isArray(data.oauthProviders)) setOauthProviders(data.oauthProviders);
      if (typeof window !== 'undefined') {
        setOrigin(window.location.origin);
      } else if (data.origin) {
        setOrigin(data.origin);
      }
    } catch (err: any) {
      onNotify?.(err?.message || 'Failed to load social media integrations', 'error');
    } finally {
      setLoading(false);
    }
  }, [onNotify]);

  useEffect(() => {
    void loadData();
  }, [loadData]);

  // Listen for OAuth popup postMessage completions
  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      if (typeof window !== 'undefined' && event.origin !== window.location.origin) {
        return;
      }
      if (event.data?.type === 'OAUTH_AUTH_SUCCESS') {
        onNotify?.(
          `${event.data.platform?.toUpperCase()} account connected (${event.data.accountName || 'Verified'})!`,
          'success'
        );
        void loadData();
        notifySocialSettingsUpdated();
      } else if (event.data?.type === 'OAUTH_AUTH_ERROR') {
        onNotify?.(event.data.message || 'OAuth authorization failed.', 'error');
      }
    };
    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, [loadData, onNotify]);

  const handleCopy = async (key: string, text: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      onNotify?.(`Copied ${label} to clipboard`, 'success');
      setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      onNotify?.('Copy blocked by browser permissions. Please copy from the box manually.', 'info');
    }
  };

  const handleAccountChange = (key: string, patch: Partial<SocialAccountItem>) => {
    setAccounts(prev => prev.map(acc => (acc.key === key ? { ...acc, ...patch } : acc)));
  };

  const handleSaveAll = async () => {
    setSaving(true);
    try {
      const res = await api.saveSocialIntegrations({ accounts, embedSettings });
      if (Array.isArray(res.accounts)) setAccounts(res.accounts);
      if (res.embedSettings) setEmbedSettings(res.embedSettings);
      notifySocialSettingsUpdated();
      onNotify?.(res.message || 'All social links & website embed widget updated!', 'success');
    } catch (err: any) {
      onNotify?.(err?.message || 'Failed to save social accounts', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleOAuthConnect = async (platform: OAuthProviderInfo['platform']) => {
    setOauthSetupTip(null);
    try {
      const info = await api.getOAuthConnectUrl(platform);
      if (!info.configured || !info.url) {
        setOauthSetupTip({
          label: info.label,
          callbackUrl: info.callbackUrl,
          requiredEnvVars: info.requiredEnvVars || [],
          message: info.message || 'Provider credentials missing.',
        });
        onNotify?.(`${info.label} needs OAuth credentials in Environment Secrets before popup auth.`, 'info');
        return;
      }

      const width = 620;
      const height = 720;
      const left = window.screenX + (window.outerWidth - width) / 2;
      const top = window.screenY + (window.outerHeight - height) / 2;
      const popup = window.open(
        info.url,
        `gw_oauth_${platform}`,
        `width=${width},height=${height},left=${left},top=${top},scrollbars=yes,resizable=yes`
      );
      if (!popup) {
        onNotify?.('Popup was blocked by browser. Please allow popups for this site and click Connect again.', 'error');
      }
    } catch (err: any) {
      onNotify?.(err?.message || `Failed to start ${platform} OAuth flow`, 'error');
    }
  };

  const handleOAuthDisconnect = async (platform: string) => {
    try {
      const res = await api.disconnectOAuthPlatform(platform);
      if (Array.isArray(res.accounts)) setAccounts(res.accounts);
      await loadData();
      notifySocialSettingsUpdated();
      onNotify?.(`Disconnected ${platform.toUpperCase()} OAuth connection`, 'info');
    } catch (err: any) {
      onNotify?.(err?.message || 'Failed to disconnect OAuth account', 'error');
    }
  };

  const handleAddCustomPlatform = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customName.trim() || !customUrl.trim()) return;
    const slug = customName.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    if (!slug) return;
    const newItem: SocialAccountItem = {
      key: accounts.some(a => a.key === slug) ? `${slug}-${Date.now().toString().slice(-4)}` : slug,
      name: customName.trim(),
      category: 'Social & Video',
      url: customUrl.trim().startsWith('http') ? customUrl.trim() : `https://${customUrl.trim()}`,
      handle: customHandle.trim() || customName.trim(),
      enabled: true,
    };
    setAccounts(prev => [...prev, newItem]);
    setCustomName('');
    setCustomUrl('');
    setCustomHandle('');
    setShowAddCustom(false);
    onNotify?.(`Added "${newItem.name}". Click "Save & Sync All Accounts" to publish live.`, 'info');
  };

  const directHubUrl = `${origin}/social`;
  const embedSrcUrl = `${origin}/embed/social?theme=${encodeURIComponent(embedSettings.theme)}&layout=${encodeURIComponent(embedSettings.layout)}`;
  const iframeEmbedCode = `<iframe src="${embedSrcUrl}" title="${embedSettings.title.replace(/"/g, '&quot;')}" width="100%" height="560" style="border:0;border-radius:16px;overflow:hidden;" loading="lazy"></iframe>`;
  const activeAccounts = useMemo(() => accounts.filter(a => a.enabled && a.url), [accounts]);

  const htmlBadgeSnippet = useMemo(() => {
    const linksHtml = activeAccounts
      .slice(0, 10)
      .map(
        a =>
          `  <a href="${a.url}" target="_blank" rel="noopener noreferrer" style="display:inline-block;padding:8px 14px;margin:4px;border-radius:8px;background:#0f172a;color:#e2c06d;text-decoration:none;font-family:sans-serif;font-size:13px;font-weight:600;border:1px solid #334155;">${a.name}</a>`
      )
      .join('\n');
    return `<!-- Ghazi Wazir Connected Social Channels -->\n<div style="display:flex;flex-wrap:wrap;gap:6px;">\n${linksHtml}\n</div>`;
  }, [activeAccounts]);

  const filteredAccounts = useMemo(() => {
    if (selectedCategory === 'ALL') return accounts;
    return accounts.filter(a => a.category === selectedCategory);
  }, [accounts, selectedCategory]);

  if (loading) {
    return (
      <div className="card-luxury p-8 flex items-center justify-center gap-3 text-xs text-[#475569] dark:text-[#cbd5e1]">
        <RefreshCw className="w-4 h-4 animate-spin text-[#8c6d1f] dark:text-[#e2c06d]" />
        <span>Loading Social Media Integrations &amp; Embed System...</span>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header + Save Bar */}
      <div className="card-luxury p-5 sm:p-6 border-gold-glow flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <Share2 className="w-5 h-5 text-[#8c6d1f] dark:text-[#e2c06d]" />
            <h3 className="font-heading font-bold text-lg text-[#0f172a] dark:text-[#f8fafc]">
              Social Media Integrations &amp; Website Embed System
            </h3>
          </div>
          <p className="text-xs text-[#475569] dark:text-[#cbd5e1]">
            Connect all {accounts.length} social, messaging, and business accounts with your website. Updates sync live to the homepage, Schema SEO <code className="text-[11px]">sameAs</code>, <code className="text-[11px]">/social</code> hub, and embeddable widgets.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => void loadData()}
            className="px-3.5 py-2.5 rounded-xl border border-[#e2e8f0] dark:border-[#334155] bg-white dark:bg-[#0f172a] text-xs font-semibold text-[#0f172a] dark:text-[#f8fafc] hover:bg-[#f1f5f9] dark:hover:bg-[#1e293b] flex items-center gap-1.5"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Refresh</span>
          </button>
          <button
            type="button"
            onClick={handleSaveAll}
            disabled={saving}
            className="btn-gold px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider text-white dark:text-[#070b14] flex items-center gap-2 shadow-lg disabled:opacity-50"
          >
            <Save className="w-4 h-4" />
            <span>{saving ? 'Syncing Website...' : 'Save & Sync All Accounts'}</span>
          </button>
        </div>
      </div>

      {/* 1. Website Embed Links & Widget Generator */}
      <div className="card-luxury p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#e2e8f0] dark:border-[#1e293b] pb-4">
          <div>
            <h4 className="font-heading font-bold text-sm text-[#0f172a] dark:text-[#f8fafc] flex items-center gap-2">
              <Code2 className="w-4 h-4 text-[#8c6d1f] dark:text-[#e2c06d]" />
              <span>Website Embed Links &amp; External Widget Generator</span>
            </h4>
            <p className="text-xs text-[#475569] dark:text-[#cbd5e1]">
              Share one unified Social Hub link in bios or embed the live widget onto Hostinger, WordPress, or partner websites.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <a
              href={directHubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1.5 rounded-lg bg-[#0f172a] dark:bg-[#e2c06d] text-white dark:text-[#070b14] text-[11px] font-bold flex items-center gap-1.5 hover:opacity-90"
            >
              <span>Open Live Hub</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 text-xs">
          {/* Direct Link + Embed Settings */}
          <div className="space-y-4">
            <div className="p-3.5 rounded-xl bg-[#f8fafc] dark:bg-[#0b1220] border border-[#e2e8f0] dark:border-[#1e293b] space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-bold text-[#0f172a] dark:text-[#f8fafc] flex items-center gap-1.5">
                  <Link2 className="w-3.5 h-3.5 text-[#8c6d1f] dark:text-[#e2c06d]" />
                  <span>Direct Unified Social Hub Link (Link-in-Bio / Share Link)</span>
                </span>
                <button
                  type="button"
                  onClick={() => handleCopy('directHubUrl', directHubUrl, 'Direct Hub Link')}
                  className="px-2.5 py-1 rounded-md bg-white dark:bg-[#1e293b] border border-[#cbd5e1] dark:border-[#334155] text-[11px] font-semibold text-[#0f172a] dark:text-[#f8fafc] flex items-center gap-1"
                >
                  {copiedKey === 'directHubUrl' ? <Check className="w-3 h-3 text-emerald-500" /> : <Copy className="w-3 h-3" />}
                  <span>{copiedKey === 'directHubUrl' ? 'Copied' : 'Copy URL'}</span>
                </button>
              </div>
              <code className="block p-2 rounded-lg bg-white dark:bg-[#0f172a] border border-[#e2e8f0] dark:border-[#1e293b] text-[11px] font-mono text-[#0f172a] dark:text-[#e2c06d] select-all break-all">
                {directHubUrl}
              </code>
            </div>

            <div className="p-3.5 rounded-xl bg-[#f8fafc] dark:bg-[#0b1220] border border-[#e2e8f0] dark:border-[#1e293b] space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-bold text-[#0f172a] dark:text-[#f8fafc] flex items-center gap-1.5">
                  <Globe className="w-3.5 h-3.5 text-[#8c6d1f] dark:text-[#e2c06d]" />
                  <span>Frameless Widget Embed URL</span>
                </span>
                <button
                  type="button"
                  onClick={() => handleCopy('embedSrcUrl', embedSrcUrl, 'Embed URL')}
                  className="px-2.5 py-1 rounded-md bg-white dark:bg-[#1e293b] border border-[#cbd5e1] dark:border-[#334155] text-[11px] font-semibold text-[#0f172a] dark:text-[#f8fafc] flex items-center gap-1"
                >
                  {copiedKey === 'embedSrcUrl' ? <Check className="w-3 h-3 text-emerald-500" /> : <Copy className="w-3 h-3" />}
                  <span>{copiedKey === 'embedSrcUrl' ? 'Copied' : 'Copy Embed URL'}</span>
                </button>
              </div>
              <code className="block p-2 rounded-lg bg-white dark:bg-[#0f172a] border border-[#e2e8f0] dark:border-[#1e293b] text-[11px] font-mono text-[#475569] dark:text-[#cbd5e1] select-all break-all">
                {embedSrcUrl}
              </code>
            </div>

            {/* Embed Appearance Settings */}
            <div className="p-4 rounded-xl bg-white dark:bg-[#0f172a] border border-[#e2e8f0] dark:border-[#1e293b] space-y-3">
              <span className="font-bold text-[#0f172a] dark:text-[#f8fafc] block">
                Embed Widget Customization
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-semibold uppercase text-[#475569] dark:text-[#cbd5e1] mb-1">
                    Widget Header Title
                  </label>
                  <input
                    type="text"
                    value={embedSettings.title}
                    onChange={e => setEmbedSettings(prev => ({ ...prev, title: e.target.value }))}
                    className="w-full px-3 py-2 rounded-lg border border-[#e2e8f0] dark:border-[#334155] bg-[#f8fafc] dark:bg-[#0b1220] text-[#0f172a] dark:text-[#f8fafc] text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-semibold uppercase text-[#475569] dark:text-[#cbd5e1] mb-1">
                    Subtitle / Tagline
                  </label>
                  <input
                    type="text"
                    value={embedSettings.subtitle}
                    onChange={e => setEmbedSettings(prev => ({ ...prev, subtitle: e.target.value }))}
                    className="w-full px-3 py-2 rounded-lg border border-[#e2e8f0] dark:border-[#334155] bg-[#f8fafc] dark:bg-[#0b1220] text-[#0f172a] dark:text-[#f8fafc] text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-semibold uppercase text-[#475569] dark:text-[#cbd5e1] mb-1">
                    Layout Style
                  </label>
                  <select
                    value={embedSettings.layout}
                    onChange={e =>
                      setEmbedSettings(prev => ({
                        ...prev,
                        layout: e.target.value as SocialEmbedSettings['layout'],
                      }))
                    }
                    className="w-full px-3 py-2 rounded-lg border border-[#e2e8f0] dark:border-[#334155] bg-[#f8fafc] dark:bg-[#0b1220] text-[#0f172a] dark:text-[#f8fafc] text-xs"
                  >
                    <option value="grid">Executive Card Grid</option>
                    <option value="list">Link-in-Bio Vertical List</option>
                    <option value="compact">Compact Pill / Website Footer Bar</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-semibold uppercase text-[#475569] dark:text-[#cbd5e1] mb-1">
                    Color Theme
                  </label>
                  <select
                    value={embedSettings.theme}
                    onChange={e =>
                      setEmbedSettings(prev => ({
                        ...prev,
                        theme: e.target.value as SocialEmbedSettings['theme'],
                      }))
                    }
                    className="w-full px-3 py-2 rounded-lg border border-[#e2e8f0] dark:border-[#334155] bg-[#f8fafc] dark:bg-[#0b1220] text-[#0f172a] dark:text-[#f8fafc] text-xs"
                  >
                    <option value="auto">Auto (Follows Visitor Mode)</option>
                    <option value="dark">Sovereign Navy Dark</option>
                    <option value="light">Crisp Editorial Light</option>
                    <option value="gold">Executive Brass Accent</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          {/* Copyable Iframe & HTML Snippets */}
          <div className="space-y-4">
            <div className="p-3.5 rounded-xl bg-[#f8fafc] dark:bg-[#0b1220] border border-[#e2e8f0] dark:border-[#1e293b] space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-bold text-[#0f172a] dark:text-[#f8fafc]">
                  1. Website Iframe Embed Code (Hostinger / WordPress / Webflow)
                </span>
                <button
                  type="button"
                  onClick={() => handleCopy('iframeCode', iframeEmbedCode, 'Iframe Embed Code')}
                  className="px-2.5 py-1 rounded-md bg-[#0f172a] dark:bg-[#e2c06d] text-white dark:text-[#070b14] text-[11px] font-bold flex items-center gap-1"
                >
                  {copiedKey === 'iframeCode' ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                  <span>{copiedKey === 'iframeCode' ? 'Copied' : 'Copy Iframe'}</span>
                </button>
              </div>
              <textarea
                readOnly
                rows={3}
                value={iframeEmbedCode}
                onClick={e => (e.target as HTMLTextAreaElement).select()}
                className="w-full p-2.5 rounded-lg bg-white dark:bg-[#0f172a] border border-[#e2e8f0] dark:border-[#1e293b] font-mono text-[11px] text-[#0f172a] dark:text-[#cbd5e1]"
              />
            </div>

            <div className="p-3.5 rounded-xl bg-[#f8fafc] dark:bg-[#0b1220] border border-[#e2e8f0] dark:border-[#1e293b] space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-bold text-[#0f172a] dark:text-[#f8fafc]">
                  2. Standalone HTML Social Bar Snippet (Top {Math.min(activeAccounts.length, 10)} Active Links)
                </span>
                <button
                  type="button"
                  onClick={() => handleCopy('htmlSnippet', htmlBadgeSnippet, 'HTML Social Bar Snippet')}
                  className="px-2.5 py-1 rounded-md bg-white dark:bg-[#1e293b] border border-[#cbd5e1] dark:border-[#334155] text-[11px] font-semibold text-[#0f172a] dark:text-[#f8fafc] flex items-center gap-1"
                >
                  {copiedKey === 'htmlSnippet' ? <Check className="w-3 h-3 text-emerald-500" /> : <Copy className="w-3 h-3" />}
                  <span>{copiedKey === 'htmlSnippet' ? 'Copied' : 'Copy HTML'}</span>
                </button>
              </div>
              <textarea
                readOnly
                rows={4}
                value={htmlBadgeSnippet}
                onClick={e => (e.target as HTMLTextAreaElement).select()}
                className="w-full p-2.5 rounded-lg bg-white dark:bg-[#0f172a] border border-[#e2e8f0] dark:border-[#1e293b] font-mono text-[10px] text-[#475569] dark:text-[#cbd5e1]"
              />
            </div>
          </div>
        </div>
      </div>

      {/* 2. Real 3P OAuth Social API Connections */}
      <div className="card-luxury p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h4 className="font-heading font-bold text-sm text-[#0f172a] dark:text-[#f8fafc] flex items-center gap-2">
              <Plug className="w-4 h-4 text-[#8c6d1f] dark:text-[#e2c06d]" />
              <span>OAuth Account Authorization (Direct Platform Sync)</span>
            </h4>
            <p className="text-xs text-[#475569] dark:text-[#cbd5e1]">
              Authorize your Meta (Facebook/Instagram), LinkedIn, X, Google/YouTube, TikTok, and GitHub accounts via secure OAuth popups.
            </p>
          </div>
          <span className="text-[11px] text-[#8c6d1f] dark:text-[#e2c06d] font-semibold">
            {oauthProviders.filter(p => p.connected).length} / {oauthProviders.length} Connected
          </span>
        </div>

        {oauthSetupTip && (
          <div className="p-4 rounded-xl bg-[#fefce8] dark:bg-[#1e293b] border border-[#b48a32]/50 text-xs space-y-2">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-start gap-2">
                <Info className="w-4 h-4 text-[#8c6d1f] dark:text-[#e2c06d] shrink-0 mt-0.5" />
                <div>
                  <strong className="text-[#0f172a] dark:text-[#f8fafc] block">
                    {oauthSetupTip.label} — App Credentials Needed
                  </strong>
                  <p className="text-[#475569] dark:text-[#cbd5e1] mt-0.5">{oauthSetupTip.message}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOauthSetupTip(null)}
                className="text-[11px] font-bold text-[#475569] dark:text-[#cbd5e1]"
              >
                Dismiss
              </button>
            </div>
            <div className="p-2.5 rounded-lg bg-white dark:bg-[#0f172a] border border-[#e2e8f0] dark:border-[#334155] space-y-1.5">
              <div className="text-[11px] text-[#475569] dark:text-[#cbd5e1]">
                <strong>1.</strong> Register this Authorized Redirect URI in your {oauthSetupTip.label} Developer App:
              </div>
              <div className="flex items-center justify-between gap-2">
                <code className="text-[11px] font-mono text-[#0f172a] dark:text-[#e2c06d] break-all">
                  {oauthSetupTip.callbackUrl}
                </code>
                <button
                  type="button"
                  onClick={() => handleCopy('tipCallback', oauthSetupTip.callbackUrl, 'OAuth Callback URL')}
                  className="px-2 py-1 rounded bg-[#f1f5f9] dark:bg-[#1e293b] text-[10px] font-bold shrink-0"
                >
                  Copy
                </button>
              </div>
              <div className="text-[11px] text-[#475569] dark:text-[#cbd5e1]">
                <strong>2.</strong> Add env vars <code className="font-mono text-[#0f172a] dark:text-[#f8fafc]">{oauthSetupTip.requiredEnvVars.join(', ')}</code> in AI Studio Secrets or Vercel Environment Variables, then click Connect again.
              </div>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5 text-xs">
          {oauthProviders.map(provider => (
            <div
              key={provider.platform}
              className="p-4 rounded-xl bg-[#f8fafc] dark:bg-[#0b1220] border border-[#e2e8f0] dark:border-[#1e293b] flex flex-col justify-between gap-3"
            >
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <strong className="text-[#0f172a] dark:text-[#f8fafc]">{provider.label}</strong>
                  {provider.connected ? (
                    <span className="px-2 py-0.5 rounded-md bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 text-[10px] font-bold flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3" />
                      CONNECTED
                    </span>
                  ) : provider.configured ? (
                    <span className="px-2 py-0.5 rounded-md bg-[#0f172a] dark:bg-[#e2c06d]/20 text-white dark:text-[#e2c06d] text-[10px] font-bold">
                      READY
                    </span>
                  ) : (
                    <span className="px-2 py-0.5 rounded-md bg-amber-500/15 text-amber-700 dark:text-amber-300 text-[10px] font-bold">
                      ENV NEEDED
                    </span>
                  )}
                </div>

                {provider.connected && provider.connectedAccountNames.length > 0 && (
                  <p className="text-[11px] text-emerald-700 dark:text-emerald-300 font-mono">
                    Synced: {provider.connectedAccountNames[0]}
                  </p>
                )}

                <div className="flex items-center justify-between gap-1.5 text-[10px] text-[#475569] dark:text-[#94a3b8]">
                  <span className="truncate font-mono">{provider.callbackUrl}</span>
                  <button
                    type="button"
                    onClick={() => handleCopy(`cb-${provider.platform}`, provider.callbackUrl, `${provider.label} Callback URL`)}
                    className="text-[#8c6d1f] dark:text-[#e2c06d] font-bold shrink-0 hover:underline"
                  >
                    {copiedKey === `cb-${provider.platform}` ? 'Copied' : 'Copy URI'}
                  </button>
                </div>
              </div>

              <div className="flex items-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => handleOAuthConnect(provider.platform)}
                  className="flex-1 py-2 px-3 rounded-lg bg-[#0f172a] dark:bg-[#e2c06d] text-white dark:text-[#070b14] font-bold text-[11px] flex items-center justify-center gap-1.5 hover:opacity-90 transition-opacity"
                >
                  <Plug className="w-3.5 h-3.5" />
                  <span>{provider.connected ? 'Reconnect OAuth' : 'Connect Account'}</span>
                </button>
                {provider.connected && (
                  <button
                    type="button"
                    onClick={() => handleOAuthDisconnect(provider.platform)}
                    title="Disconnect OAuth"
                    className="p-2 rounded-lg border border-red-500/40 text-red-500 hover:bg-red-500/10"
                  >
                    <Unplug className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 3. All 20+ Connected Social Accounts URL & Visibility Manager */}
      <div className="card-luxury p-6 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-[#e2e8f0] dark:border-[#1e293b] pb-4">
          <div>
            <h4 className="font-heading font-bold text-sm text-[#0f172a] dark:text-[#f8fafc] flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#8c6d1f] dark:text-[#e2c06d]" />
              <span>All Connected Platform Links ({activeAccounts.length} Active on Website)</span>
            </h4>
            <p className="text-xs text-[#475569] dark:text-[#cbd5e1]">
              Edit any social URL or username handle below, toggle visibility, or add a custom channel link.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {['ALL', 'Messaging & Direct', 'Social & Video', 'B2B & Developer', 'Freelance & Reviews'].map(cat => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-2.5 py-1.5 rounded-lg text-[11px] font-semibold transition-colors ${
                  selectedCategory === cat
                    ? 'bg-[#0f172a] dark:bg-[#e2c06d] text-white dark:text-[#070b14]'
                    : 'bg-[#f1f5f9] dark:bg-[#1e293b] text-[#475569] dark:text-[#cbd5e1] hover:text-[#0f172a] dark:hover:text-white'
                }`}
              >
                {cat === 'ALL' ? 'All Platforms' : cat}
              </button>
            ))}
            <button
              type="button"
              onClick={() => setShowAddCustom(prev => !prev)}
              className="px-3 py-1.5 rounded-lg border border-[#b48a32]/50 text-[#8c6d1f] dark:text-[#e2c06d] text-[11px] font-bold flex items-center gap-1"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Channel</span>
            </button>
          </div>
        </div>

        {showAddCustom && (
          <form
            onSubmit={handleAddCustomPlatform}
            className="p-4 rounded-xl bg-[#f8fafc] dark:bg-[#0b1220] border border-[#b48a32]/40 grid grid-cols-1 sm:grid-cols-4 gap-3 items-end text-xs"
          >
            <div>
              <label className="block text-[10px] font-bold uppercase text-[#475569] dark:text-[#cbd5e1] mb-1">
                Platform Name *
              </label>
              <input
                type="text"
                required
                value={customName}
                onChange={e => setCustomName(e.target.value)}
                placeholder="e.g. Substack or Calendly"
                className="w-full px-3 py-2 rounded-lg border border-[#e2e8f0] dark:border-[#334155] bg-white dark:bg-[#0f172a] text-[#0f172a] dark:text-[#f8fafc]"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-[10px] font-bold uppercase text-[#475569] dark:text-[#cbd5e1] mb-1">
                Full Profile URL *
              </label>
              <input
                type="url"
                required
                value={customUrl}
                onChange={e => setCustomUrl(e.target.value)}
                placeholder="https://..."
                className="w-full px-3 py-2 rounded-lg border border-[#e2e8f0] dark:border-[#334155] bg-white dark:bg-[#0f172a] text-[#0f172a] dark:text-[#f8fafc]"
              />
            </div>
            <div className="flex items-center gap-2">
              <button
                type="submit"
                className="btn-gold w-full py-2 px-3 rounded-lg text-white dark:text-[#070b14] font-bold text-xs"
              >
                Add Link
              </button>
            </div>
          </form>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 text-xs">
          {filteredAccounts.map(acc => (
            <div
              key={acc.key}
              className={`p-3.5 rounded-xl border transition-colors space-y-2.5 ${
                acc.enabled
                  ? 'bg-white dark:bg-[#0f172a] border-[#e2e8f0] dark:border-[#1e293b]'
                  : 'bg-[#f8fafc]/60 dark:bg-[#0b1220]/50 border-[#e2e8f0]/60 dark:border-[#1e293b]/60 opacity-65'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <strong className="text-[#0f172a] dark:text-[#f8fafc] truncate">{acc.name}</strong>
                  <span className="text-[10px] px-2 py-0.5 rounded bg-[#f1f5f9] dark:bg-[#1e293b] text-[#475569] dark:text-[#cbd5e1]">
                    {acc.category}
                  </span>
                  {acc.oauthConnected && (
                    <span className="text-[10px] px-1.5 py-0.5 rounded bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 font-bold">
                      OAuth
                    </span>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => handleAccountChange(acc.key, { enabled: !acc.enabled })}
                  className={`px-2.5 py-1 rounded-lg text-[10px] font-bold flex items-center gap-1 transition-colors ${
                    acc.enabled
                      ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                      : 'bg-[#e2e8f0] dark:bg-[#1e293b] text-[#475569] dark:text-[#94a3b8]'
                  }`}
                >
                  {acc.enabled ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
                  <span>{acc.enabled ? 'Visible' : 'Hidden'}</span>
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                <div className="sm:col-span-2">
                  <input
                    type="url"
                    value={acc.url}
                    onChange={e => handleAccountChange(acc.key, { url: e.target.value })}
                    placeholder={`https://... (${acc.name})`}
                    className="w-full px-3 py-1.5 rounded-lg border border-[#e2e8f0] dark:border-[#334155] bg-[#f8fafc] dark:bg-[#0b1220] text-[#0f172a] dark:text-[#f8fafc] font-mono text-[11px]"
                  />
                </div>
                <div className="flex items-center gap-1.5">
                  <input
                    type="text"
                    value={acc.handle}
                    onChange={e => handleAccountChange(acc.key, { handle: e.target.value })}
                    placeholder="@handle"
                    className="w-full px-2.5 py-1.5 rounded-lg border border-[#e2e8f0] dark:border-[#334155] bg-[#f8fafc] dark:bg-[#0b1220] text-[#475569] dark:text-[#cbd5e1] text-[11px]"
                  />
                  {acc.url && (
                    <a
                      href={acc.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={`Test ${acc.name} Link`}
                      className="p-1.5 rounded-lg border border-[#e2e8f0] dark:border-[#334155] text-[#475569] dark:text-[#cbd5e1] hover:text-[#8c6d1f] dark:hover:text-[#e2c06d]"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="pt-2 flex items-center justify-between border-t border-[#e2e8f0] dark:border-[#1e293b]">
          <span className="text-[11px] text-[#475569] dark:text-[#cbd5e1] flex items-center gap-1.5">
            <AlertCircle className="w-3.5 h-3.5 text-[#8c6d1f] dark:text-[#e2c06d]" />
            <span>Changes update the Home page, Embed Widget, /social Hub, and Schema.org SEO metadata.</span>
          </span>
          <button
            type="button"
            onClick={handleSaveAll}
            disabled={saving}
            className="btn-gold px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider text-white dark:text-[#070b14] flex items-center gap-2 disabled:opacity-50"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>{saving ? 'Syncing...' : 'Save & Publish Social Links'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
