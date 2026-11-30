import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Shield, Cookie, X } from 'lucide-react';

const COOKIE_STORAGE_KEY = 'gw_cookie_consent_v1';

export function CookieBanner() {
  const [visible, setVisible] = useState(false);
  const [showPreferences, setShowPreferences] = useState(false);
  const [analyticsAllowed, setAnalyticsAllowed] = useState(true);

  useEffect(() => {
    try {
      const consent = localStorage.getItem(COOKIE_STORAGE_KEY);
      if (!consent) {
        // Small delay for smooth entry
        const timer = setTimeout(() => setVisible(true), 1000);
        return () => clearTimeout(timer);
      }
    } catch (e) {
      // ignore
    }
  }, []);

  const handleConsent = (accepted: boolean) => {
    try {
      const record = {
        accepted,
        analytics: accepted ? analyticsAllowed : false,
        timestamp: new Date().toISOString(),
      };
      localStorage.setItem(COOKIE_STORAGE_KEY, JSON.stringify(record));
    } catch (e) {
      // ignore
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="fixed bottom-20 md:bottom-4 left-4 right-4 sm:left-auto sm:right-6 sm:max-w-md z-50 animate-in fade-in slide-in-from-bottom-4 duration-300">
      <div className="bg-white dark:bg-[#0f172a] border border-[#cbd5e1]/40 dark:border-[#334155]/40 rounded-2xl p-5 shadow-2xl backdrop-blur-xl">
        <div className="flex items-start gap-3">
          <div className="w-9 h-9 rounded-xl bg-[#f1f5f9] dark:bg-[#1e293b] border border-[#e2e8f0] dark:border-[#1e293b] flex items-center justify-center flex-none">
            <Cookie className="w-5 h-5 text-[#8c6d1f] dark:text-[#e2c06d]" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-bold text-[#0f172a] dark:text-[#f8fafc] font-heading">
              Cookie &amp; Data Privacy
            </p>
            <p className="text-xs text-[#475569] dark:text-[#cbd5e1] mt-1 leading-relaxed">
              We use necessary cookies to maintain session security and optional analytical signals. See our{' '}
              <Link to="/cookie-policy" className="text-[#8c6d1f] dark:text-[#e2c06d] underline hover:text-[#0f172a] dark:hover:text-white">
                Cookie Policy
              </Link>{' '}
              for full details.
            </p>

            {showPreferences && (
              <div className="mt-3 p-3 bg-[#f8fafc] dark:bg-[#0b1220] rounded-xl border border-[#e2e8f0] dark:border-[#1e293b] space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="font-semibold text-[#0f172a] dark:text-[#f8fafc]">Essential Cookies</span>
                    <p className="text-[10px] text-[#475569] dark:text-[#cbd5e1]">Security, CSRF & Command Center state</p>
                  </div>
                  <span className="text-[11px] font-bold text-[#0f172a] dark:text-[#f8fafc]">Always On</span>
                </div>
                <div className="flex items-center justify-between pt-1 border-t border-[#e2e8f0] dark:border-[#1e293b]">
                  <div>
                    <span className="font-semibold text-[#0f172a] dark:text-[#f8fafc]">Analytics & Signals</span>
                    <p className="text-[10px] text-[#475569] dark:text-[#cbd5e1]">Anonymous visitor navigation flow</p>
                  </div>
                  <input
                    type="checkbox"
                    checked={analyticsAllowed}
                    onChange={e => setAnalyticsAllowed(e.target.checked)}
                    className="accent-[#0f172a] w-4 h-4 rounded cursor-pointer"
                  />
                </div>
              </div>
            )}

            <div className="mt-4 flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => handleConsent(true)}
                className="btn-gold px-4 py-2 rounded-full text-xs font-bold text-white dark:text-[#070b14]"
              >
                Accept All
              </button>
              <button
                type="button"
                onClick={() => handleConsent(false)}
                className="px-4 py-2 rounded-full border border-[#e2e8f0] dark:border-[#1e293b] text-xs font-semibold text-[#0f172a] dark:text-[#f8fafc] hover:bg-[#f1f5f9] dark:hover:bg-[#1e293b] transition-colors"
              >
                Decline
              </button>
              <button
                type="button"
                onClick={() => setShowPreferences(!showPreferences)}
                className="text-[11px] text-[#475569] dark:text-[#cbd5e1] hover:text-[#8c6d1f] dark:hover:text-[#e2c06d] underline ml-auto"
              >
                {showPreferences ? 'Hide Options' : 'Preferences'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
