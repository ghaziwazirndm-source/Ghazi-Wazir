import { useState, useEffect } from 'react';
import {
  Rocket,
  Globe,
  Share2,
  Mail,
  Bot,
  CheckCircle2,
  Copy,
  ShieldCheck,
  FileText,
  Phone,
  Layers,
  ArrowRight,
  Check,
  Users,
  Lock,
  CheckSquare,
  Square,
  RefreshCw,
  FileCode,
  Sparkles,
  KeyRound,
} from 'lucide-react';
import { api } from '../services/api';

interface PlatformLaunchGuideProps {
  onNavigateModule?: (moduleKey: string) => void;
  summary?: Awaited<ReturnType<typeof api.getIntegrationsSummary>> | null;
}

const CHECKLIST_STORAGE_KEY = 'gw_team_integration_checklist_v1';

interface TeamStep {
  id: string;
  stepNum: number;
  title: string;
  roleTag: string;
  summary: string;
  instructions: string[];
  moduleKey: string;
  buttonLabel: string;
}

const TEAM_QUICKSTART_STEPS: TeamStep[] = [
  {
    id: 'step-auth-team',
    stepNum: 1,
    title: 'Team Login & Role Accounts Ready',
    roleTag: 'CEO / Admin',
    summary: 'Make sure every team member can log into /login or /admin with their own role.',
    instructions: [
      'Share /login with your team. Members can sign in using their corporate email, role username (ceo, admin, sales, finance), 1-Click Role Login, or Google Sign-In.',
      'Invite new staff under Team Governance — the system generates a one-time temporary password cleanly.',
      'Reset any forgotten password anytime right on the login screen via "Reset Password".',
    ],
    moduleKey: 'team',
    buttonLabel: 'Open Team Governance',
  },
  {
    id: 'step-social-embed',
    stepNum: 2,
    title: 'Connect All 20 Social Accounts & Website Embed',
    roleTag: 'Admin / Marketing',
    summary: 'Connect WhatsApp, LinkedIn, Instagram, Facebook, TikTok, YouTube & review profiles to one hub.',
    instructions: [
      'Open Integrations Hub and review all 20 official social, messaging, and review links.',
      'Toggle platforms ON/OFF, paste updated profile links or handles, and click "Save & Sync All Channels".',
      'Copy the 1-line Embed Iframe snippet to display live connected channels on your Hostinger or main website (/social).',
    ],
    moduleKey: 'integrations',
    buttonLabel: 'Open Social & Embed Hub',
  },
  {
    id: 'step-oauth-sync',
    stepNum: 3,
    title: 'Connect 1-Click OAuth Social Apps (Optional)',
    roleTag: 'CEO / Tech Admin',
    summary: 'Authorize direct Meta, Google/YouTube, LinkedIn, X, TikTok & GitHub OAuth connections.',
    instructions: [
      'In Integrations Hub -> Live OAuth Connections, copy each platform Callback URL.',
      'Paste the Callback URL in the developer app (Meta, Google Cloud, LinkedIn, X, TikTok, GitHub) and set its Client ID & Secret in server environment variables.',
      'Click "Connect" inside Integrations Hub to authorize the account in a secure popup.',
    ],
    moduleKey: 'integrations',
    buttonLabel: 'Configure OAuth Connections',
  },
  {
    id: 'step-hostinger-domain',
    stepNum: 4,
    title: 'Point Hostinger Domain & Verify Email DNS (SPF/DMARC)',
    roleTag: 'CEO / Tech Admin',
    summary: 'Connect your Hostinger custom domain with instant SSL and verified business email delivery.',
    instructions: [
      'Log in to Hostinger hPanel -> Domains -> DNS / Nameservers.',
      'Add A Record (@ -> 76.76.21.21) and CNAME Record (www -> cname.vercel-dns.com), then add SPF & DMARC TXT records.',
      'Use the Live Domain DNS Checker in Tab 1 below to confirm propagation.',
    ],
    moduleKey: 'launch_guide',
    buttonLabel: 'Check DNS Tab Below',
  },
  {
    id: 'step-ads-webhooks',
    stepNum: 5,
    title: 'Hook Up Meta, Google, TikTok & Snapchat Lead Webhooks',
    roleTag: 'Marketing / Growth',
    summary: 'Send paid ad leads and form submissions straight into your Central CRM in real time.',
    instructions: [
      'Open Ads & Domain Launchpad and copy the webhook URL for Meta, Google Lead Forms, TikTok, or Snapchat.',
      'Use Tab 3 (Campaign URL Builder) below before launching any ad so every lead is tagged with UTM source & ROI.',
      'Run a 1-click Test Event inside Ads & Domain Launchpad to confirm leads arrive in Leads Directory.',
    ],
    moduleKey: 'ads_attribution',
    buttonLabel: 'Open Ads Launchpad',
  },
  {
    id: 'step-ai-email-daily',
    stepNum: 6,
    title: 'Enable AI Sales Agent, Email Sequences & Daily CRM Flow',
    roleTag: 'Sales / Support',
    summary: 'Keep answers accurate in EN/AR/UR and follow the daily Inbox -> Booking -> Proposal -> Payment flow.',
    instructions: [
      'Review approved answers in Knowledge Base and test trilingual replies in AI Sales Agent Sandbox.',
      'Check Email Drip Sequences to test blueprint delivery & booking confirmation emails.',
      'Process new leads daily from Unified Inbox -> Bookings Queue -> Proposals Engine -> Payment Ledger.',
    ],
    moduleKey: 'agent',
    buttonLabel: 'Open AI Agent Sandbox',
  },
];

const DEV_ORIGIN = 'https://ais-dev-6u7hz36v7jlztky7ehrk3e-377619237809.europe-west2.run.app';
const SHARED_ORIGIN = 'https://ais-pre-6u7hz36v7jlztky7ehrk3e-377619237809.europe-west2.run.app';

export function PlatformLaunchGuide({ onNavigateModule, summary }: PlatformLaunchGuideProps) {
  const [activeTab, setActiveTab] = useState<
    'team_quickstart' | 'launch' | 'ads' | 'agent' | 'operations' | 'utm_builder'
  >('team_quickstart');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [completedSteps, setCompletedSteps] = useState<Record<string, boolean>>(() => {
    try {
      const saved = typeof window !== 'undefined' ? window.localStorage.getItem(CHECKLIST_STORAGE_KEY) : null;
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  // Live DNS Checker state
  const [dnsDomainInput, setDnsDomainInput] = useState('ghaziwazir.com');
  const [dnsResult, setDnsResult] = useState<Awaited<ReturnType<typeof api.checkDomainDnsStatus>> | null>(null);
  const [checkingDns, setCheckingDns] = useState(false);

  // UTM Generator State
  const [utmPage, setUtmPage] = useState('/');
  const [utmSource, setUtmSource] = useState('facebook');
  const [utmMedium, setUtmMedium] = useState('cpc');
  const [utmCampaign, setUtmCampaign] = useState('bahrain_cr_fasttrack');
  const [utmContent, setUtmContent] = useState('video_vsl_investor');

  const origin = typeof window !== 'undefined' ? window.location.origin : 'https://ghazi-wazir.vercel.app';
  const generatedUrl = `${origin}${utmPage}?utm_source=${utmSource}&utm_medium=${utmMedium}&utm_campaign=${utmCampaign}&utm_content=${utmContent}`;

  useEffect(() => {
    try {
      if (typeof window !== 'undefined') {
        window.localStorage.setItem(CHECKLIST_STORAGE_KEY, JSON.stringify(completedSteps));
      }
    } catch {
      // ignore storage failure
    }
  }, [completedSteps]);

  const toggleStepDone = (id: string) => {
    setCompletedSteps(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const completedCount = TEAM_QUICKSTART_STEPS.filter(s => completedSteps[s.id]).length;
  const progressPct = Math.round((completedCount / TEAM_QUICKSTART_STEPS.length) * 100);

  const copyToClipboard = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2500);
  };

  const handleCheckDns = async () => {
    setCheckingDns(true);
    try {
      const res = await api.checkDomainDnsStatus(dnsDomainInput);
      setDnsResult(res);
    } catch {
      setDnsResult(null);
    } finally {
      setCheckingDns(false);
    }
  };

  return (
    <div className="space-y-6 max-w-5xl">
      {/* Header Banner */}
      <div className="card-luxury p-6 sm:p-8 bg-gradient-to-r from-[#f8fafc] dark:from-[#0b1220] via-white dark:via-[#0f172a] to-[#f1f5f9] dark:to-[#1e293b] border border-[#cbd5e1]/40 dark:border-[#334155]/40 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0f172a]/10 dark:bg-[#1e293b] border border-[#cbd5e1]/30 dark:border-[#334155]/50 text-xs font-bold text-[#0f172a] dark:text-[#f8fafc]">
              <Rocket className="w-3.5 h-3.5 text-[#8c6d1f] dark:text-[#e2c06d]" />
              <span>Team Integration Guide & Executive Launch Manual</span>
            </div>
            <h2 className="font-heading font-black text-2xl sm:text-3xl text-[#0f172a] dark:text-[#f8fafc]">
              Easy Team Setup & Central Dashboard Playbook
            </h2>
            <p className="text-xs sm:text-sm text-[#475569] dark:text-[#cbd5e1] max-w-2xl leading-relaxed">
              Simple step-by-step instructions so anyone on your team can sign in, connect social channels &amp; OAuth, configure Hostinger DNS, hook up ad webhooks, and manage leads in one place.
            </p>
          </div>

          <div className="flex flex-col sm:items-end gap-2 text-xs">
            <span className="text-[11px] text-[#475569] dark:text-[#cbd5e1]">Live Environment Origin:</span>
            <code className="px-3 py-1.5 bg-white dark:bg-[#0f172a] border border-[#e2e8f0] dark:border-[#1e293b] rounded-xl font-mono text-[#0f172a] dark:text-[#f8fafc] font-bold select-all max-w-[280px] truncate">
              {origin}
            </code>
          </div>
        </div>

        {/* Live System Status Strip */}
        {summary && (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-2">
            <div className="p-3 rounded-xl bg-white dark:bg-[#0f172a] border border-[#e2e8f0] dark:border-[#1e293b]">
              <span className="text-[10px] text-[#475569] dark:text-[#cbd5e1] uppercase font-semibold block">
                Social Channels
              </span>
              <span className="text-sm font-black text-[#0f172a] dark:text-[#f8fafc]">
                {summary.socialHub.activeCount} / {summary.socialHub.totalCount} Active
              </span>
            </div>
            <div className="p-3 rounded-xl bg-white dark:bg-[#0f172a] border border-[#e2e8f0] dark:border-[#1e293b]">
              <span className="text-[10px] text-[#475569] dark:text-[#cbd5e1] uppercase font-semibold block">
                OAuth Providers
              </span>
              <span className="text-sm font-black text-[#8c6d1f] dark:text-[#e2c06d]">
                {summary.socialHub.oauthConnectedCount} Connected / {summary.socialHub.oauthTotalProviders}
              </span>
            </div>
            <div className="p-3 rounded-xl bg-white dark:bg-[#0f172a] border border-[#e2e8f0] dark:border-[#1e293b]">
              <span className="text-[10px] text-[#475569] dark:text-[#cbd5e1] uppercase font-semibold block">
                AI Agent &amp; KB
              </span>
              <span className="text-sm font-black text-[#0f172a] dark:text-[#f8fafc]">
                {summary.aiAgent.configured ? 'Live Gemini' : 'Fallback Mode'} &middot; {summary.aiAgent.kbApprovedCount} KB
              </span>
            </div>
            <div className="p-3 rounded-xl bg-white dark:bg-[#0f172a] border border-[#e2e8f0] dark:border-[#1e293b]">
              <span className="text-[10px] text-[#475569] dark:text-[#cbd5e1] uppercase font-semibold block">
                Team &amp; CRM
              </span>
              <span className="text-sm font-black text-[#0f172a] dark:text-[#f8fafc]">
                {summary.governance.activeTeamCount} Staff &middot; {summary.governance.leadsCount} Leads
              </span>
            </div>
          </div>
        )}

        {/* Tab Navigation */}
        <div className="flex flex-wrap gap-2 pt-2 border-t border-[#e2e8f0] dark:border-[#1e293b]">
          {[
            { id: 'team_quickstart', label: '0. Team Quick-Start Checklist', icon: Sparkles },
            { id: 'launch', label: '1. Hostinger & Domain DNS', icon: Globe },
            { id: 'ads', label: '2. Multi-Platform Ads & Webhooks', icon: Share2 },
            { id: 'utm_builder', label: '3. Tracked Campaign URL Builder', icon: FileCode },
            { id: 'agent', label: '4. Trilingual AI Agent & Closer', icon: Bot },
            { id: 'operations', label: '5. Daily Business Operations', icon: Layers }
          ].map(tab => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-all ${
                  isActive
                    ? 'bg-[#0f172a] text-white shadow-md dark:bg-[#e2c06d] dark:text-[#070b14]'
                    : 'bg-white dark:bg-[#0f172a] text-[#475569] dark:text-[#cbd5e1] hover:text-[#0f172a] dark:hover:text-white border border-[#e2e8f0] dark:border-[#1e293b]'
                }`}
              >
                <Icon className="w-4 h-4 flex-none" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ------------------------------------------------------------- */}
      {/* TAB 0: TEAM QUICK-START INTERACTIVE CHECKLIST                 */}
      {/* ------------------------------------------------------------- */}
      {activeTab === 'team_quickstart' && (
        <div className="space-y-6">
          {/* Progress Card */}
          <div className="card-luxury p-6 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h3 className="font-heading font-bold text-base text-[#0f172a] dark:text-[#f8fafc] flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                  <span>6-Step Team Onboarding &amp; System Integration Checklist</span>
                </h3>
                <p className="text-xs text-[#475569] dark:text-[#cbd5e1]">
                  Check off each step as your team finishes setup. Every step opens the exact Central Dashboard tool directly.
                </p>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <span className="text-xs font-bold text-[#8c6d1f] dark:text-[#e2c06d]">
                  {completedCount} of {TEAM_QUICKSTART_STEPS.length} Completed ({progressPct}%)
                </span>
              </div>
            </div>

            <div className="w-full h-2.5 rounded-full bg-[#e2e8f0] dark:bg-[#1e293b] overflow-hidden">
              <div
                className="h-full bg-[#8c6d1f] dark:bg-[#e2c06d] transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>

            <div className="space-y-3 pt-2">
              {TEAM_QUICKSTART_STEPS.map(step => {
                const isDone = Boolean(completedSteps[step.id]);
                return (
                  <div
                    key={step.id}
                    className={`p-4 sm:p-5 rounded-2xl border transition-colors ${
                      isDone
                        ? 'bg-emerald-500/5 border-emerald-500/30'
                        : 'bg-white dark:bg-[#0f172a] border-[#e2e8f0] dark:border-[#1e293b]'
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                      <div className="flex items-start gap-3 flex-1 min-w-0">
                        <button
                          type="button"
                          onClick={() => toggleStepDone(step.id)}
                          aria-label={`Mark Step ${step.stepNum} ${isDone ? 'incomplete' : 'complete'}`}
                          className="mt-0.5 text-[#8c6d1f] dark:text-[#e2c06d] shrink-0"
                        >
                          {isDone ? (
                            <CheckSquare className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                          ) : (
                            <Square className="w-5 h-5" />
                          )}
                        </button>

                        <div className="space-y-2 min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="px-2 py-0.5 rounded-full bg-[#0f172a] text-white dark:bg-[#1e293b] dark:text-[#e2c06d] text-[10px] font-bold">
                              Step {step.stepNum}
                            </span>
                            <span className="px-2 py-0.5 rounded-full bg-[#f1f5f9] dark:bg-[#1e293b] text-[#475569] dark:text-[#cbd5e1] text-[10px] font-semibold">
                              {step.roleTag}
                            </span>
                            <h4
                              className={`font-heading font-bold text-sm ${
                                isDone
                                  ? 'line-through text-[#64748b] dark:text-[#94a3b8]'
                                  : 'text-[#0f172a] dark:text-[#f8fafc]'
                              }`}
                            >
                              {step.title}
                            </h4>
                          </div>

                          <p className="text-xs text-[#475569] dark:text-[#cbd5e1]">{step.summary}</p>

                          <ul className="space-y-1 text-[11px] text-[#475569] dark:text-[#cbd5e1] list-disc pl-4">
                            {step.instructions.map((line, i) => (
                              <li key={i}>{line}</li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      <div className="flex sm:flex-col items-center sm:items-end gap-2 shrink-0">
                        {step.moduleKey === 'launch_guide' ? (
                          <button
                            type="button"
                            onClick={() => setActiveTab('launch')}
                            className="px-3.5 py-2 rounded-xl bg-[#0f172a] text-white dark:bg-[#e2c06d] dark:text-[#070b14] text-xs font-bold flex items-center gap-1.5 hover:opacity-90 transition-opacity"
                          >
                            <span>{step.buttonLabel}</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        ) : (
                          onNavigateModule && (
                            <button
                              type="button"
                              onClick={() => onNavigateModule(step.moduleKey)}
                              className="px-3.5 py-2 rounded-xl bg-[#0f172a] text-white dark:bg-[#e2c06d] dark:text-[#070b14] text-xs font-bold flex items-center gap-1.5 hover:opacity-90 transition-opacity"
                            >
                              <span>{step.buttonLabel}</span>
                              <ArrowRight className="w-3.5 h-3.5" />
                            </button>
                          )
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Role Quick-Reference Matrix */}
          <div className="card-luxury p-6 space-y-4">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <div>
                <h3 className="font-heading font-bold text-base text-[#0f172a] dark:text-[#f8fafc] flex items-center gap-2">
                  <Users className="w-5 h-5 text-[#8c6d1f] dark:text-[#e2c06d]" />
                  <span>Team Role &amp; Login Cheat Sheet</span>
                </h3>
                <p className="text-xs text-[#475569] dark:text-[#cbd5e1]">
                  Tell each staff member which username alias and dashboard sections belong to their role.
                </p>
              </div>
              {onNavigateModule && (
                <button
                  type="button"
                  onClick={() => onNavigateModule('team')}
                  className="px-3 py-1.5 rounded-lg border border-[#e2e8f0] dark:border-[#334155] text-xs font-bold text-[#0f172a] dark:text-[#f8fafc] hover:border-[#e2c06d]"
                >
                  Manage Team Accounts &rarr;
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
              {[
                {
                  role: 'CEO (Ghazi Wazir)',
                  alias: 'ceo / ghaziwazirndm@gmail.com',
                  access: 'All 25+ modules, Approvals, Security Center, Emergency Stop, Finance & Team Governance.',
                },
                {
                  role: 'Operations Admin',
                  alias: 'admin / admin@babalkhaleej.com',
                  access: 'Social Hub, OAuth Connections, Content Studio, Funnels, Leads, Team Setup (below CEO).',
                },
                {
                  role: 'Sales Associate',
                  alias: 'sales / sales@backforbrand.com',
                  access: 'Unified Inbox, Leads Directory, CRM Details, Pipeline, Meeting Agenda & Draft Proposals.',
                },
                {
                  role: 'Finance Controller',
                  alias: 'finance / finance@babalkhaleej.com',
                  access: 'Payment Ledger, Invoice Approvals, Weighted Forecast & Tax/VAT Summaries.',
                },
              ].map(item => (
                <div
                  key={item.role}
                  className="p-4 rounded-xl bg-white dark:bg-[#0f172a] border border-[#e2e8f0] dark:border-[#1e293b] space-y-2"
                >
                  <div className="flex items-center gap-1.5 font-bold text-[#0f172a] dark:text-[#f8fafc]">
                    <Lock className="w-3.5 h-3.5 text-[#8c6d1f] dark:text-[#e2c06d]" />
                    <span>{item.role}</span>
                  </div>
                  <code className="block text-[10px] font-mono bg-[#f8fafc] dark:bg-[#0b1220] px-2 py-1 rounded border border-[#e2e8f0] dark:border-[#1e293b] text-[#8c6d1f] dark:text-[#e2c06d] break-all">
                    {item.alias}
                  </code>
                  <p className="text-[11px] text-[#475569] dark:text-[#cbd5e1] leading-relaxed">{item.access}</p>
                </div>
              ))}
            </div>
          </div>

          {/* OAuth Callback URLs Helper for Non-Technical Staff */}
          <div className="card-luxury p-6 space-y-4">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <div>
                <h3 className="font-heading font-bold text-base text-[#0f172a] dark:text-[#f8fafc] flex items-center gap-2">
                  <KeyRound className="w-5 h-5 text-[#8c6d1f] dark:text-[#e2c06d]" />
                  <span>OAuth Redirect URLs to Whitelist in Social Developer Consoles</span>
                </h3>
                <p className="text-xs text-[#475569] dark:text-[#cbd5e1]">
                  Copy both the Dev &amp; Shared Callback URLs when registering an OAuth Client App for Meta, LinkedIn, Google, X, TikTok, or GitHub.
                </p>
              </div>
              {onNavigateModule && (
                <button
                  type="button"
                  onClick={() => onNavigateModule('integrations')}
                  className="px-3 py-1.5 rounded-lg bg-[#0f172a] text-white dark:bg-[#e2c06d] dark:text-[#070b14] text-xs font-bold"
                >
                  Open Social &amp; OAuth Hub &rarr;
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
              {(['google', 'meta', 'linkedin', 'x', 'tiktok', 'github'] as const).map(platform => {
                const devCb = `${DEV_ORIGIN}/api/integrations/oauth/${platform}/callback`;
                const sharedCb = `${SHARED_ORIGIN}/api/integrations/oauth/${platform}/callback`;
                const currentCb = `${origin}/api/integrations/oauth/${platform}/callback`;
                return (
                  <div
                    key={platform}
                    className="p-3.5 rounded-xl bg-white dark:bg-[#0f172a] border border-[#e2e8f0] dark:border-[#1e293b] space-y-2"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-bold uppercase text-[11px] text-[#8c6d1f] dark:text-[#e2c06d]">
                        {platform} OAuth Callback
                      </span>
                      <button
                        type="button"
                        onClick={() => copyToClipboard(currentCb, `cb-curr-${platform}`)}
                        className="px-2 py-0.5 rounded bg-[#f1f5f9] dark:bg-[#1e293b] text-[10px] font-bold text-[#0f172a] dark:text-[#f8fafc] inline-flex items-center gap-1"
                      >
                        {copiedKey === `cb-curr-${platform}` ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                        <span>{copiedKey === `cb-curr-${platform}` ? 'Copied' : 'Copy Current'}</span>
                      </button>
                    </div>
                    <div className="space-y-1 font-mono text-[10px] text-[#475569] dark:text-[#cbd5e1]">
                      <div className="flex items-center justify-between gap-2 bg-[#f8fafc] dark:bg-[#0b1220] p-1.5 rounded border border-[#e2e8f0] dark:border-[#1e293b]">
                        <span className="truncate select-all">Dev: {devCb}</span>
                        <button
                          type="button"
                          onClick={() => copyToClipboard(devCb, `cb-dev-${platform}`)}
                          className="text-[#8c6d1f] dark:text-[#e2c06d] font-sans font-bold shrink-0"
                        >
                          {copiedKey === `cb-dev-${platform}` ? 'Copied' : 'Copy'}
                        </button>
                      </div>
                      <div className="flex items-center justify-between gap-2 bg-[#f8fafc] dark:bg-[#0b1220] p-1.5 rounded border border-[#e2e8f0] dark:border-[#1e293b]">
                        <span className="truncate select-all">Shared: {sharedCb}</span>
                        <button
                          type="button"
                          onClick={() => copyToClipboard(sharedCb, `cb-shr-${platform}`)}
                          className="text-[#8c6d1f] dark:text-[#e2c06d] font-sans font-bold shrink-0"
                        >
                          {copiedKey === `cb-shr-${platform}` ? 'Copied' : 'Copy'}
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* ------------------------------------------------------------- */}
      {/* TAB 1: HOSTINGER & CUSTOM DOMAIN LAUNCH + LIVE DNS CHECKER    */}
      {/* ------------------------------------------------------------- */}
      {activeTab === 'launch' && (
        <div className="space-y-6">
          <div className="card-luxury p-6 space-y-4 border border-[#cbd5e1]/30 dark:border-[#334155]/30">
            <div className="flex items-center justify-between flex-wrap gap-3">
              <div className="flex items-center gap-2">
                <span className="w-7 h-7 rounded-full bg-[#0f172a]/10 dark:bg-[#1e293b] border border-[#cbd5e1]/40 dark:border-[#334155]/40 flex items-center justify-center font-bold text-xs text-[#0f172a] dark:text-[#f8fafc]">
                  1
                </span>
                <h3 className="font-heading font-bold text-base text-[#0f172a] dark:text-[#f8fafc]">
                  Connecting Your Hostinger Domain to Production (SSL + Routing)
                </h3>
              </div>

              {/* Live DNS Check Bar */}
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={dnsDomainInput}
                  onChange={e => setDnsDomainInput(e.target.value)}
                  placeholder="yourdomain.com"
                  className="px-3 py-1.5 rounded-xl bg-white dark:bg-[#0f172a] border border-[#e2e8f0] dark:border-[#334155] text-xs text-[#0f172a] dark:text-[#f8fafc] focus:outline-none focus:border-[#e2c06d]"
                />
                <button
                  type="button"
                  onClick={handleCheckDns}
                  disabled={checkingDns}
                  className="px-3.5 py-1.5 rounded-xl bg-[#0f172a] text-white dark:bg-[#e2c06d] dark:text-[#070b14] text-xs font-bold flex items-center gap-1.5 disabled:opacity-50"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${checkingDns ? 'animate-spin' : ''}`} />
                  <span>{checkingDns ? 'Checking...' : 'Test Live DNS'}</span>
                </button>
              </div>
            </div>

            {dnsResult && (
              <div
                className={`p-4 rounded-xl border text-xs space-y-1.5 ${
                  dnsResult.liveDns.pointsToVercel
                    ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-800 dark:text-emerald-200'
                    : 'bg-amber-500/10 border-amber-500/40 text-amber-900 dark:text-amber-200'
                }`}
              >
                <div className="font-bold flex items-center justify-between">
                  <span>
                    DNS Lookup for {dnsResult.liveDns.checkedDomain}:{' '}
                    {dnsResult.liveDns.pointsToVercel ? 'CONNECTED TO VERCEL EDGE' : 'WAITING FOR DNS PROPAGATION'}
                  </span>
                </div>
                <p className="font-mono text-[11px]">
                  A Records: {dnsResult.liveDns.aRecords.length ? dnsResult.liveDns.aRecords.join(', ') : 'None found'} &middot;
                  WWW CNAME: {dnsResult.liveDns.wwwCname.length ? dnsResult.liveDns.wwwCname.join(', ') : 'None found'}
                </p>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
              <div className="p-4 rounded-xl bg-white dark:bg-[#0f172a] border border-[#e2e8f0] dark:border-[#1e293b] space-y-1.5">
                <span className="text-[10px] font-black text-[#8c6d1f] dark:text-[#e2c06d] uppercase">Step 1.1</span>
                <strong className="block text-[#0f172a] dark:text-[#f8fafc]">Add Domain in Vercel</strong>
                <p className="text-[11px] text-[#475569] dark:text-[#cbd5e1]">
                  Open Vercel Project Settings &rarr; <strong>Domains</strong> &rarr; Add your root domain and <code className="text-[#0f172a] dark:text-[#f8fafc]">www</code> subdomain.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-white dark:bg-[#0f172a] border border-[#e2e8f0] dark:border-[#1e293b] space-y-1.5">
                <span className="text-[10px] font-black text-[#8c6d1f] dark:text-[#e2c06d] uppercase">Step 1.2</span>
                <strong className="block text-[#0f172a] dark:text-[#f8fafc]">Update DNS in Hostinger</strong>
                <p className="text-[11px] text-[#475569] dark:text-[#cbd5e1]">
                  Open <strong>Hostinger hPanel &rarr; Domains &rarr; DNS Zone Editor</strong> and add the A, CNAME, SPF, and DMARC records listed below.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-white dark:bg-[#0f172a] border border-[#e2e8f0] dark:border-[#1e293b] space-y-1.5">
                <span className="text-[10px] font-black text-[#8c6d1f] dark:text-[#e2c06d] uppercase">Step 1.3</span>
                <strong className="block text-[#0f172a] dark:text-[#f8fafc]">Embed Socials &amp; Authorize Firebase</strong>
                <p className="text-[11px] text-[#475569] dark:text-[#cbd5e1]">
                  Add your custom domain in Firebase Console &rarr; Authentication &rarr; Authorized domains, and embed <code className="text-[#0f172a] dark:text-[#f8fafc]">/embed/social</code> on any Hostinger page.
                </p>
              </div>
            </div>
          </div>

          {/* DNS Records Reference Table */}
          <div className="card-luxury p-6 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-heading font-bold text-sm text-[#0f172a] dark:text-[#f8fafc]">Exact Hostinger DNS Zone Records to Copy</h4>
                <p className="text-xs text-[#475569] dark:text-[#cbd5e1]">Copy each value directly into Hostinger DNS Zone Editor (or Cloudflare).</p>
              </div>
              <span className="tag text-[10px]">7 Mandatory Records</span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs font-mono">
                <thead>
                  <tr className="border-b border-[#e2e8f0] dark:border-[#1e293b] text-[#475569] dark:text-[#cbd5e1] uppercase text-[10px]">
                    <th className="p-3">Type</th>
                    <th className="p-3">Host / Name</th>
                    <th className="p-3">Value</th>
                    <th className="p-3 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#e2e8f0] dark:divide-[#1e293b] text-xs">
                  {[
                    { type: 'A', host: '@', val: '76.76.21.21', desc: 'Root domain routing to Vercel Edge' },
                    { type: 'CNAME', host: 'www', val: 'cname.vercel-dns.com', desc: 'WWW Subdomain Alias' },
                    { type: 'TXT', host: '@', val: 'v=spf1 include:_spf.google.com include:resend.com ~all', desc: 'SPF Email Authenticity' },
                    { type: 'TXT', host: '_dmarc', val: 'v=DMARC1; p=quarantine; rua=mailto:dmarc@ghaziwazir.com; pct=100', desc: 'DMARC Email Protection' },
                    { type: 'TXT', host: '@', val: 'facebook-domain-verification=[OWNER TO PROVIDE: Meta domain token]', desc: 'Meta Ads Domain Ownership' },
                    { type: 'TXT', host: '@', val: 'google-site-verification=[OWNER TO PROVIDE: GSC token]', desc: 'Google Search Console Verification' },
                    { type: 'TXT', host: '@', val: 'tiktok-developers-site-verification=[OWNER TO PROVIDE: TikTok token]', desc: 'TikTok Ads Domain Clearance' }
                  ].map((rec, i) => (
                    <tr key={i} className="hover:bg-white dark:hover:bg-[#1e293b]">
                      <td className="p-3 font-bold text-[#0f172a] dark:text-[#f8fafc]">{rec.type}</td>
                      <td className="p-3 text-[#0f172a] dark:text-[#f8fafc]">{rec.host}</td>
                      <td className="p-3 text-[#475569] dark:text-[#cbd5e1] select-all max-w-md truncate">
                        <span className="text-[#0f172a] dark:text-[#f8fafc]">{rec.val}</span>
                        <span className="block text-[10px] text-[#475569] dark:text-[#cbd5e1] font-sans">{rec.desc}</span>
                      </td>
                      <td className="p-3 text-right">
                        <button
                          type="button"
                          onClick={() => copyToClipboard(rec.val, `rec-${i}`)}
                          className="px-2.5 py-1 rounded-lg bg-white dark:bg-[#0f172a] border border-[#e2e8f0] dark:border-[#1e293b] hover:border-[#cbd5e1] dark:hover:border-[#e2c06d] text-[11px] font-sans font-bold text-[#0f172a] dark:text-[#f8fafc] inline-flex items-center gap-1"
                        >
                          {copiedKey === `rec-${i}` ? <Check className="w-3 h-3 text-emerald-500" /> : <Copy className="w-3 h-3" />}
                          <span>{copiedKey === `rec-${i}` ? 'Copied' : 'Copy'}</span>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* ------------------------------------------------------------- */}
      {/* TAB 2: MULTI-PLATFORM ADS & WEBHOOKS                          */}
      {/* ------------------------------------------------------------- */}
      {activeTab === 'ads' && (
        <div className="space-y-6">
          <div className="card-luxury p-6 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h3 className="font-heading font-bold text-base text-[#0f172a] dark:text-[#f8fafc] flex items-center gap-2">
                  <Share2 className="w-5 h-5 text-[#8c6d1f] dark:text-[#e2c06d]" />
                  <span>How to Connect Meta, Google, TikTok &amp; Snapchat Ads to Central CRM</span>
                </h3>
                <p className="text-xs text-[#475569] dark:text-[#cbd5e1] leading-relaxed">
                  Real-time browser pixel tracking + server-side Conversions API (CAPI) + direct Instant Form webhooks.
                </p>
              </div>
              {onNavigateModule && (
                <button
                  type="button"
                  onClick={() => onNavigateModule('ads_attribution')}
                  className="px-3.5 py-2 rounded-xl bg-[#0f172a] text-white dark:bg-[#e2c06d] dark:text-[#070b14] text-xs font-bold flex items-center gap-1.5 shrink-0"
                >
                  <span>Open Live Ads Launchpad</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div className="p-5 rounded-2xl bg-white dark:bg-[#0f172a] border border-[#e2e8f0] dark:border-[#1e293b] space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-sm text-[#0f172a] dark:text-[#f8fafc]">1. Meta Ads (Facebook &amp; Instagram)</span>
                  <span className="tag grn text-[10px]">PIXEL + CAPI READY</span>
                </div>
                <div className="space-y-1.5 text-[#475569] dark:text-[#cbd5e1]">
                  <p><strong className="text-[#0f172a] dark:text-[#f8fafc]">&bull; Objective:</strong> Select <strong>Leads</strong> (Website or Instant Forms).</p>
                  <p><strong className="text-[#0f172a] dark:text-[#f8fafc]">&bull; Pixel ID:</strong> <code className="text-[#0f172a] dark:text-[#f8fafc] select-all">984710293812034</code></p>
                  <p><strong className="text-[#0f172a] dark:text-[#f8fafc]">&bull; Webhook URL:</strong> <code className="text-[#0f172a] dark:text-[#f8fafc] select-all break-all">{origin}/api/webhooks/meta-lead-gen</code></p>
                  <p><strong className="text-[#0f172a] dark:text-[#f8fafc]">&bull; Verify Token:</strong> <code className="text-[#8c6d1f] dark:text-[#e2c06d] select-all">ghazi_wazir_meta_webhook_2026</code></p>
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-white dark:bg-[#0f172a] border border-[#e2e8f0] dark:border-[#1e293b] space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-sm text-[#0f172a] dark:text-[#f8fafc]">2. Google Ads (Search &amp; Performance Max)</span>
                  <span className="tag grn text-[10px]">GCLID SYNC READY</span>
                </div>
                <div className="space-y-1.5 text-[#475569] dark:text-[#cbd5e1]">
                  <p><strong className="text-[#0f172a] dark:text-[#f8fafc]">&bull; Keywords:</strong> [Bahrain company formation], [Bahrain CR], [Bab Al-Khaleej], [investor visa Bahrain].</p>
                  <p><strong className="text-[#0f172a] dark:text-[#f8fafc]">&bull; Google Measurement ID:</strong> <code className="text-[#0f172a] dark:text-[#f8fafc] select-all">G-GWCEO2026</code></p>
                  <p><strong className="text-[#0f172a] dark:text-[#f8fafc]">&bull; Lead Form Webhook:</strong> <code className="text-[#0f172a] dark:text-[#f8fafc] select-all break-all">{origin}/api/webhooks/google-lead-form</code></p>
                  <p><strong className="text-[#0f172a] dark:text-[#f8fafc]">&bull; Key:</strong> <code className="text-[#8c6d1f] dark:text-[#e2c06d] select-all">ghazi_wazir_google_ads_key</code></p>
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-white dark:bg-[#0f172a] border border-[#e2e8f0] dark:border-[#1e293b] space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-sm text-[#0f172a] dark:text-[#f8fafc]">3. TikTok Ads (Short-Form Video)</span>
                  <span className="tag grn text-[10px]">TTCLID READY</span>
                </div>
                <div className="space-y-1.5 text-[#475569] dark:text-[#cbd5e1]">
                  <p><strong className="text-[#0f172a] dark:text-[#f8fafc]">&bull; Objective:</strong> Select <strong>Lead Generation</strong>.</p>
                  <p><strong className="text-[#0f172a] dark:text-[#f8fafc]">&bull; Creative:</strong> 15-30s video covering 100% foreign ownership in Bahrain &amp; Sijilat fast-track.</p>
                  <p><strong className="text-[#0f172a] dark:text-[#f8fafc]">&bull; Webhook URL:</strong> <code className="text-[#0f172a] dark:text-[#f8fafc] select-all break-all">{origin}/api/webhooks/tiktok-lead-gen</code></p>
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-white dark:bg-[#0f172a] border border-[#e2e8f0] dark:border-[#1e293b] space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-sm text-[#0f172a] dark:text-[#f8fafc]">4. Snapchat Ads (GCC Video Reach)</span>
                  <span className="tag grn text-[10px]">SC_CLICK_ID READY</span>
                </div>
                <div className="space-y-1.5 text-[#475569] dark:text-[#cbd5e1]">
                  <p><strong className="text-[#0f172a] dark:text-[#f8fafc]">&bull; Geo-Targeting:</strong> GCC investors (Bahrain, Saudi Arabia, UAE, Kuwait, Qatar).</p>
                  <p><strong className="text-[#0f172a] dark:text-[#f8fafc]">&bull; Conversion Event:</strong> Optimize for <strong>SIGN_UP</strong> or <strong>RESERVE</strong>.</p>
                  <p><strong className="text-[#0f172a] dark:text-[#f8fafc]">&bull; Webhook URL:</strong> <code className="text-[#0f172a] dark:text-[#f8fafc] select-all break-all">{origin}/api/webhooks/snapchat-lead-gen</code></p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ------------------------------------------------------------- */}
      {/* TAB 3: TRACKED CAMPAIGN URL BUILDER                           */}
      {/* ------------------------------------------------------------- */}
      {activeTab === 'utm_builder' && (
        <div className="card-luxury p-6 space-y-5">
          <div>
            <h3 className="font-heading font-bold text-base text-[#0f172a] dark:text-[#f8fafc] flex items-center gap-2">
              <FileCode className="w-5 h-5 text-[#8c6d1f] dark:text-[#e2c06d]" />
              <span>Omni-Channel Tracked Campaign URL Builder</span>
            </h3>
            <p className="text-xs text-[#475569] dark:text-[#cbd5e1]">
              Generate trackable links with UTM attribution so every click, lead, meeting, and sale reports into your Central Dashboard analytics.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 text-xs">
            <div>
              <label className="block text-[#475569] dark:text-[#cbd5e1] font-bold mb-1">Landing Page</label>
              <select
                value={utmPage}
                onChange={e => setUtmPage(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-white dark:bg-[#0f172a] border border-[#e2e8f0] dark:border-[#1e293b] text-[#0f172a] dark:text-[#f8fafc] focus:outline-none focus:border-[#e2c06d]"
              >
                <option value="/">Home Page (Hero + AI Drawer)</option>
                <option value="/formation">Bahrain CR Formation Funnel</option>
                <option value="/formation/blueprint">Download CR Blueprint</option>
                <option value="/funnels/business-registration">VSL: Company Formation</option>
                <option value="/funnels/investor-visa">VSL: Investor Golden Visa</option>
                <option value="/funnels/geo-aeo">VSL: GEO &amp; AEO AI</option>
                <option value="/book">Consultation Booking Page</option>
                <option value="/social">Social Links Hub (/social)</option>
              </select>
            </div>

            <div>
              <label className="block text-[#475569] dark:text-[#cbd5e1] font-bold mb-1">Ad Platform</label>
              <select
                value={utmSource}
                onChange={e => setUtmSource(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-white dark:bg-[#0f172a] border border-[#e2e8f0] dark:border-[#1e293b] text-[#0f172a] dark:text-[#f8fafc] focus:outline-none focus:border-[#e2c06d]"
              >
                <option value="facebook">Meta (Facebook Ads)</option>
                <option value="instagram">Meta (Instagram Ads)</option>
                <option value="google">Google Ads (Search / PMax)</option>
                <option value="tiktok">TikTok Ads</option>
                <option value="snapchat">Snapchat Ads</option>
                <option value="linkedin">LinkedIn Ads (B2B)</option>
                <option value="whatsapp">WhatsApp Direct Campaign</option>
              </select>
            </div>

            <div>
              <label className="block text-[#475569] dark:text-[#cbd5e1] font-bold mb-1">Medium</label>
              <input
                type="text"
                value={utmMedium}
                onChange={e => setUtmMedium(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-white dark:bg-[#0f172a] border border-[#e2e8f0] dark:border-[#1e293b] text-[#0f172a] dark:text-[#f8fafc] focus:outline-none focus:border-[#e2c06d]"
              />
            </div>

            <div>
              <label className="block text-[#475569] dark:text-[#cbd5e1] font-bold mb-1">Campaign Name</label>
              <input
                type="text"
                value={utmCampaign}
                onChange={e => setUtmCampaign(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-white dark:bg-[#0f172a] border border-[#e2e8f0] dark:border-[#1e293b] text-[#0f172a] dark:text-[#f8fafc] focus:outline-none focus:border-[#e2c06d]"
              />
            </div>

            <div>
              <label className="block text-[#475569] dark:text-[#cbd5e1] font-bold mb-1">Ad Creative</label>
              <input
                type="text"
                value={utmContent}
                onChange={e => setUtmContent(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-white dark:bg-[#0f172a] border border-[#e2e8f0] dark:border-[#1e293b] text-[#0f172a] dark:text-[#f8fafc] focus:outline-none focus:border-[#e2c06d]"
              />
            </div>
          </div>

          <div className="p-4 rounded-xl bg-white dark:bg-[#0f172a] border border-[#cbd5e1]/40 dark:border-[#334155]/40 space-y-2">
            <span className="text-[10px] font-bold text-[#8c6d1f] dark:text-[#e2c06d] uppercase tracking-wider block">
              Generated Ready-to-Run Ad URL:
            </span>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <code className="text-xs font-mono text-[#0f172a] dark:text-[#f8fafc] select-all break-all">
                {generatedUrl}
              </code>
              <button
                type="button"
                onClick={() => copyToClipboard(generatedUrl, 'utm-gen')}
                className="px-4 py-2 rounded-xl bg-[#0f172a] text-white dark:bg-[#e2c06d] dark:text-[#070b14] font-bold text-xs flex items-center justify-center gap-1.5 flex-none"
              >
                {copiedKey === 'utm-gen' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedKey === 'utm-gen' ? 'Copied URL!' : 'Copy Ad URL'}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ------------------------------------------------------------- */}
      {/* TAB 4: TRILINGUAL AI AGENT & DEAL CLOSER                     */}
      {/* ------------------------------------------------------------- */}
      {activeTab === 'agent' && (
        <div className="card-luxury p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="font-heading font-bold text-base text-[#0f172a] dark:text-[#f8fafc] flex items-center gap-2">
                <Bot className="w-5 h-5 text-[#8c6d1f] dark:text-[#e2c06d]" />
                <span>Trilingual Autonomous AI Sales Agent Engine</span>
              </h3>
              <p className="text-xs text-[#475569] dark:text-[#cbd5e1]">
                Qualifies prospects in English, Arabic (العربية), and Urdu (اردو) and routes hot deals directly to WhatsApp or bookings.
              </p>
            </div>
            {onNavigateModule && (
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => onNavigateModule('kb')}
                  className="px-3.5 py-1.5 rounded-xl bg-white dark:bg-[#0f172a] border border-[#e2e8f0] dark:border-[#334155] text-xs font-bold text-[#0f172a] dark:text-[#f8fafc]"
                >
                  Edit Knowledge Base &rarr;
                </button>
                <button
                  type="button"
                  onClick={() => onNavigateModule('agent')}
                  className="px-3.5 py-1.5 rounded-xl bg-[#0f172a] text-white dark:bg-[#e2c06d] dark:text-[#070b14] text-xs font-bold"
                >
                  Open Agent Sandbox &rarr;
                </button>
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
            <div className="p-4 rounded-xl bg-white dark:bg-[#0f172a] border border-[#e2e8f0] dark:border-[#1e293b] space-y-2">
              <div className="flex items-center gap-2 text-[#0f172a] dark:text-[#f8fafc]">
                <Globe className="w-4 h-4 text-[#8c6d1f] dark:text-[#e2c06d]" />
                <strong className="text-sm">Trilingual Mastery</strong>
              </div>
              <p className="text-[#475569] dark:text-[#cbd5e1] leading-relaxed">
                Detects customer language automatically and responds fluently in English, Arabic (RTL), and Urdu using approved Knowledge Base facts.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-white dark:bg-[#0f172a] border border-[#e2e8f0] dark:border-[#1e293b] space-y-2">
              <div className="flex items-center gap-2 text-[#0f172a] dark:text-[#f8fafc]">
                <FileText className="w-4 h-4 text-[#8c6d1f] dark:text-[#e2c06d]" />
                <strong className="text-sm">Knowledge Governance</strong>
              </div>
              <p className="text-[#475569] dark:text-[#cbd5e1] leading-relaxed">
                Any new FAQ added under Knowledge Base must be set to APPROVED by the CEO or Admin before the AI shares it publicly.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-white dark:bg-[#0f172a] border border-[#e2e8f0] dark:border-[#1e293b] space-y-2">
              <div className="flex items-center gap-2 text-[#0f172a] dark:text-[#f8fafc]">
                <Phone className="w-4 h-4 text-[#8c6d1f] dark:text-[#e2c06d]" />
                <strong className="text-sm">Embedded Deal Closer</strong>
              </div>
              <p className="text-[#475569] dark:text-[#cbd5e1] leading-relaxed">
                Triggers 1-click booking (<code className="text-[#0f172a] dark:text-[#f8fafc]">/book</code>) and direct VIP WhatsApp dispatch (<code className="text-[#0f172a] dark:text-[#f8fafc]">+973 3439 8754</code>).
              </p>
            </div>
          </div>
        </div>
      )}

      {/* ------------------------------------------------------------- */}
      {/* TAB 5: COMPLETE BUSINESS OPERATIONS WORKFLOW                  */}
      {/* ------------------------------------------------------------- */}
      {activeTab === 'operations' && (
        <div className="card-luxury p-6 space-y-5">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <div>
              <h3 className="font-heading font-bold text-base text-[#0f172a] dark:text-[#f8fafc] flex items-center gap-2">
                <Layers className="w-5 h-5 text-[#8c6d1f] dark:text-[#e2c06d]" />
                <span>Daily Team Workflow (Inbound Lead &rarr; Revenue Settlement)</span>
              </h3>
              <p className="text-xs text-[#475569] dark:text-[#cbd5e1]">
                Follow these 5 connected steps inside your Central Dashboard every morning.
              </p>
            </div>
            {onNavigateModule && (
              <button
                type="button"
                onClick={() => onNavigateModule('command')}
                className="px-3.5 py-1.5 rounded-xl bg-[#0f172a] text-white dark:bg-[#e2c06d] dark:text-[#070b14] text-xs font-bold"
              >
                Return to CEO Command Center &rarr;
              </button>
            )}
          </div>

          <div className="space-y-3">
            {[
              {
                step: 'Phase 1',
                title: 'Review Inbound Leads & Messages',
                mod: 'inbox',
                desc: 'Ad form webhooks, website inquiries, and AI chat transcripts arrive in Unified Inbox and Leads Directory with automatic 7-factor intent scoring.'
              },
              {
                step: 'Phase 2',
                title: 'Confirm Consultations & Meeting Agenda',
                mod: 'bookings',
                desc: 'Lock 30-minute client slots inside Bookings Queue and sync automated preparation emails via Email Drip Sequences.'
              },
              {
                step: 'Phase 3',
                title: 'Publish Multi-Platform Campaigns & Content',
                mod: 'content',
                desc: 'Generate bilingual content across 14 platforms from Content Studio and keep social profile links synced inside Integrations Hub.'
              },
              {
                step: 'Phase 4',
                title: 'Send Proposals & Clear Approvals',
                mod: 'proposals',
                desc: 'Create corporate engagement proposals for Bab Al-Khaleej or Back for Brand LLC. Discounts exceeding policy route to the CEO Approval Engine.'
              },
              {
                step: 'Phase 5',
                title: 'Record Verified Payments & Audit Trail',
                mod: 'payments',
                desc: 'Log BenefitPay, bank wires, or card settlements in Payment Ledger; deals transition automatically to WON with tamper-evident audit logging.'
              }
            ].map(ph => (
              <div
                key={ph.step}
                className="p-4 rounded-xl bg-white dark:bg-[#0f172a] border border-[#e2e8f0] dark:border-[#1e293b] flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded-full bg-[#0f172a]/10 dark:bg-[#1e293b] text-[#8c6d1f] dark:text-[#e2c06d] font-mono text-[10px] font-bold">
                      {ph.step}
                    </span>
                    <strong className="text-xs text-[#0f172a] dark:text-[#f8fafc]">{ph.title}</strong>
                  </div>
                  <p className="text-xs text-[#475569] dark:text-[#cbd5e1]">{ph.desc}</p>
                </div>

                {onNavigateModule && (
                  <button
                    type="button"
                    onClick={() => onNavigateModule(ph.mod)}
                    className="px-3.5 py-2 rounded-lg bg-white dark:bg-[#0f172a] border border-[#e2e8f0] dark:border-[#1e293b] hover:border-[#e2c06d] text-[11px] font-bold text-[#0f172a] dark:text-[#f8fafc] flex items-center gap-1 flex-none"
                  >
                    <span>Open Module</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
