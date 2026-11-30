import { useState, useEffect, useCallback } from 'react';
import { api } from './api';
import { SocialAccountItem, SocialEmbedSettings } from '../types';

export interface PublicSocialState {
  socialMap: Record<string, string>;
  accounts: SocialAccountItem[];
  embedSettings: SocialEmbedSettings;
  loading: boolean;
  refresh: () => Promise<void>;
}

const DEFAULT_SOCIAL_MAP: Record<string, string> = {
  whatsapp: 'https://wa.me/97334398754',
  linkedin: 'https://linkedin.com/in/ghaziwazir',
  facebook: 'https://facebook.com/ghaziwazirndm',
  instagram: 'https://instagram.com/ghaziwazir',
  x: 'https://x.com/ghaziwazir',
  youtube: 'https://youtube.com/@ghaziwazir',
  tiktok: 'https://tiktok.com/@ghaziwazir',
  telegram: 'https://t.me/ghaziwazir',
  threads: 'https://threads.net/@ghaziwazir',
  snapchat: 'https://snapchat.com/add/ghaziwazir',
  medium: 'https://medium.com/@ghaziwazir',
  github: 'https://github.com/ghaziwazir',
  google: 'https://maps.google.com/?q=Bab+Al-Khaleej+Manama+Bahrain',
  upwork: 'https://upwork.com/freelancers/~01ghaziwazir',
  fiverr: 'https://fiverr.com/ghaziwazir',
  freelancer: 'https://freelancer.com/u/ghaziwazir',
  pph: 'https://peopleperhour.com/freelancer/ghaziwazir',
  clutch: 'https://clutch.co/profile/back-brand-llc',
  trustpilot: 'https://trustpilot.com/review/babal-khaleej.com',
  pinterest: 'https://pinterest.com/ghaziwazir',
};

const DEFAULT_EMBED_SETTINGS: SocialEmbedSettings = {
  title: 'Ghazi Wazir — Official Channels & Executive Connect',
  subtitle: 'Bab Al-Khaleej (Bahrain) · Back for Brand LLC (USA)',
  layout: 'grid',
  theme: 'auto',
  showBranding: true,
};

let cachedPayload: {
  socialMap: Record<string, string>;
  accounts: SocialAccountItem[];
  embedSettings: SocialEmbedSettings;
  fetchedAt: number;
} | null = null;

let inflightPromise: Promise<void> | null = null;

export function notifySocialSettingsUpdated() {
  cachedPayload = null;
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('gw-social-updated'));
  }
}

export function useSocialSettings(): PublicSocialState {
  const [socialMap, setSocialMap] = useState<Record<string, string>>(
    () => cachedPayload?.socialMap || DEFAULT_SOCIAL_MAP
  );
  const [accounts, setAccounts] = useState<SocialAccountItem[]>(
    () => cachedPayload?.accounts || []
  );
  const [embedSettings, setEmbedSettings] = useState<SocialEmbedSettings>(
    () => cachedPayload?.embedSettings || DEFAULT_EMBED_SETTINGS
  );
  const [loading, setLoading] = useState<boolean>(() => !cachedPayload);

  const load = useCallback(async (force = false) => {
    if (!force && cachedPayload && Date.now() - cachedPayload.fetchedAt < 60000) {
      setSocialMap(cachedPayload.socialMap);
      setAccounts(cachedPayload.accounts);
      setEmbedSettings(cachedPayload.embedSettings);
      setLoading(false);
      return;
    }

    if (!inflightPromise || force) {
      inflightPromise = (async () => {
        try {
          const data = await api.getPublicSettings();
          const map = data?.social && Object.keys(data.social).length > 0 ? data.social : DEFAULT_SOCIAL_MAP;
          const accs = Array.isArray(data?.socialIntegrations?.accounts)
            ? data.socialIntegrations!.accounts
            : [];
          const embed = data?.socialIntegrations?.embedSettings || DEFAULT_EMBED_SETTINGS;
          cachedPayload = {
            socialMap: map,
            accounts: accs,
            embedSettings: embed,
            fetchedAt: Date.now(),
          };
        } catch {
          // keep fallback values silently on offline/unmounted server
        }
      })();
    }

    await inflightPromise;
    inflightPromise = null;
    if (cachedPayload) {
      setSocialMap(cachedPayload.socialMap);
      setAccounts(cachedPayload.accounts);
      setEmbedSettings(cachedPayload.embedSettings);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    void load(false);
    const handler = () => {
      void load(true);
    };
    window.addEventListener('gw-social-updated', handler);
    return () => window.removeEventListener('gw-social-updated', handler);
  }, [load]);

  return {
    socialMap,
    accounts,
    embedSettings,
    loading,
    refresh: () => load(true),
  };
}
