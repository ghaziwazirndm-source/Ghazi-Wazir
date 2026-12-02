import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { SEOHead } from '../components/SEOHead';
import { api } from '../services/api';
import { useToast } from '../context/ToastContext';
import { useFirebaseAuth } from '../context/FirebaseContext';
import {
  Lock,
  Mail,
  KeyRound,
  Eye,
  EyeOff,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  Sparkles,
  Share2,
  UserPlus
} from 'lucide-react';

export function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { showToast } = useToast();
  const { signInWithGoogle, firebaseUser, role: firebaseRole } = useFirebaseAuth();

  const [email, setEmail] = useState('ghaziwazirndm@gmail.com');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  // First-time workspace setup state
  const [needsInitialSetup, setNeedsInitialSetup] = useState(false);
  const [setupName, setSetupName] = useState('Ghazi Wazir');
  const [setupEmail, setSetupEmail] = useState('ghaziwazirndm@gmail.com');
  const [setupPassword, setSetupPassword] = useState('');

  const [activeWorkspaceUser, setActiveWorkspaceUser] = useState<{ name: string; email: string; role: string } | null>(null);

  useEffect(() => {
    const redirectedError = (location.state as any)?.authError;
    if (redirectedError) {
      setErrorMessage(redirectedError);
    }

    api
      .getAuthStatus()
      .then((status) => {
        setNeedsInitialSetup(Boolean(status?.needsInitialSetup));
        if (status?.ceoEmail) {
          setSetupEmail(status.ceoEmail);
        }
      })
      .catch(() => {
        // non-blocking
      });

    api
      .getSession()
      .then((res) => {
        if (res?.user && res.user.enabled !== false) {
          setActiveWorkspaceUser(res.user);
        }
      })
      .catch(() => {
        // keep login screen ready
      });
  }, [location.state]);

  const handleGoogleSignIn = async () => {
    setLoading(true);
    setErrorMessage('');
    try {
      const { role } = await signInWithGoogle();
      if (role) {
        const from = (location.state as any)?.from?.pathname || '/admin';
        navigate(from, { replace: true });
      }
    } catch (err: any) {
      const msg = err?.message || 'Firebase Google authentication failed.';
      setErrorMessage(msg);
      showToast({
        title: 'Authentication Failed',
        message: msg,
        type: 'error',
        theme: 'crimson'
      });
    } finally {
      setLoading(false);
    }
  };

  const handleInitialSetup = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!setupName.trim() || !setupEmail.trim() || setupPassword.length < 8) {
      const msg = 'Provide executive name, email, and a password with at least 8 characters.';
      setErrorMessage(msg);
      showToast({ title: 'Setup Required', message: msg, type: 'error', theme: 'crimson' });
      return;
    }

    setLoading(true);
    setErrorMessage('');
    try {
      const res = await api.setupCEO(setupName.trim(), setupEmail.trim(), setupPassword);
      showToast({
        title: 'Executive Account Claimed',
        message: `Welcome, ${res.user.name} (${res.user.role}). Command Center initialized.`,
        type: 'success',
        theme: 'sapphire'
      });
      const from = (location.state as any)?.from?.pathname || '/admin';
      navigate(from, { replace: true });
    } catch (err: any) {
      const msg = err?.message || 'Unable to complete initial setup.';
      setErrorMessage(msg);
      showToast({ title: 'Setup Failed', message: msg, type: 'error', theme: 'crimson' });
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password) {
      const msg = 'Please provide both corporate email and password.';
      setErrorMessage(msg);
      showToast({ title: 'Authentication Failed', message: msg, type: 'error', theme: 'crimson' });
      return;
    }

    setLoading(true);
    setErrorMessage('');

    try {
      const res = await api.login(email.trim(), password);
      if (!res?.token || !res?.user) {
        throw new Error('Authentication did not return a valid user session.');
      }
      api.setToken(res.token);
      showToast({
        title: 'Authentication Successful',
        message: `Welcome, ${res.user.name} (${res.user.role}). Command Center unlocked.`,
        type: 'success',
        theme: 'sapphire'
      });

      const from = (location.state as any)?.from?.pathname || '/admin';
      navigate(from, { replace: true });
    } catch (err: any) {
      const msg = err.message || 'Login failed. Please verify credentials.';
      setErrorMessage(msg);
      showToast({
        title: 'Authentication Failed',
        message: msg,
        type: 'error',
        theme: 'crimson'
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <SEOHead
        title="Executive Platform Login | Ghazi Wazir"
        description="Secure executive portal for Bab Al-Khaleej and Back for Brand LLC governance, CRM, and Content Studio."
        noindex={true}
      />

      <div className="min-h-[calc(100vh-80px)] flex items-center justify-center pt-10 pb-28 md:py-12 px-4 sm:px-6 lg:px-8">
        <div className="w-full max-w-md space-y-8">
          {/* Brand Header */}
          <div className="text-center space-y-3">
            <div className="w-14 h-14 rounded-2xl bg-[#0f172a] border border-[#b48a32]/85 flex items-center justify-center mx-auto shadow-md">
              <span className="font-heading font-bold text-2xl text-[#e2c06d] tracking-tight">GW</span>
            </div>
            <div>
              <h1 className="font-heading font-bold text-3xl sm:text-4xl text-[#0f172a] dark:text-[#f8fafc] tracking-tight">
                Executive Platform Portal
              </h1>
              <p className="text-xs text-[#475569] dark:text-[#cbd5e1] mt-1">
                Bab Al-Khaleej (Bahrain) &middot; Back for Brand LLC (USA)
              </p>
            </div>
          </div>

          {/* Active Session or Google Sign-In Card */}
          <div className="p-5 bg-white dark:bg-[#0f172a] border border-[#cbd5e1]/50 dark:border-[#334155]/60 rounded-2xl shadow-xl space-y-3.5">
            {activeWorkspaceUser && (
              <div className="p-3 rounded-xl bg-[#f8fafc] dark:bg-[#0b1220] border border-[#b48a32]/50 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-[11px] font-bold text-[#8c6d1f] dark:text-[#e2c06d] uppercase tracking-wider">
                    Active Executive Session
                  </p>
                  <p className="text-xs font-semibold text-[#0f172a] dark:text-[#f8fafc] truncate">
                    {activeWorkspaceUser.name} ({activeWorkspaceUser.role})
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => navigate((location.state as any)?.from?.pathname || '/admin', { replace: true })}
                  className="btn-gold px-3.5 py-2 rounded-lg text-white dark:text-[#070b14] font-bold text-[11px] shrink-0 flex items-center gap-1"
                >
                  <span>Open Console</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            )}

            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold text-[#8c6d1f] dark:text-[#e2c06d] uppercase tracking-wider flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                Verified Identity Access
              </span>
              <span className="text-[10px] text-[#475569] dark:text-[#cbd5e1]">HttpOnly Signed Session</span>
            </div>

            {firebaseUser && firebaseRole ? (
              <button
                type="button"
                onClick={() => navigate((location.state as any)?.from?.pathname || '/admin', { replace: true })}
                className="btn-gold w-full py-3 rounded-xl text-white dark:text-[#070b14] font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all"
              >
                <ShieldCheck className="w-4 h-4" />
                <span>Continue with Google ({firebaseRole})</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={handleGoogleSignIn}
                disabled={loading}
                className="w-full py-3 rounded-xl bg-[#0f172a] dark:bg-[#1e293b] hover:bg-[#1e293b] dark:hover:bg-[#334155] text-white border border-[#334155] font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all disabled:opacity-50"
              >
                <ShieldCheck className="w-4 h-4 text-[#e2c06d]" />
                <span>Sign In with Google (Firebase Auth)</span>
              </button>
            )}
          </div>

          {/* First-Time Executive Setup Form (only before CEO password is set) */}
          {needsInitialSetup ? (
            <div className="p-6 bg-white dark:bg-[#0f172a] border border-[#b48a32]/60 rounded-2xl shadow-xl space-y-4">
              <div className="flex items-center gap-2 text-[#8c6d1f] dark:text-[#e2c06d]">
                <UserPlus className="w-4 h-4" />
                <h2 className="text-sm font-bold uppercase tracking-wider">First-Time Executive Setup</h2>
              </div>
              <p className="text-xs text-[#475569] dark:text-[#cbd5e1] leading-relaxed">
                Claim the root CEO account by choosing your private master password. Once set, standard credential login applies.
              </p>

              {errorMessage && (
                <div className="p-3 bg-[#fef2f2] dark:bg-[#450a0a]/60 border border-[#ff5d5d] rounded-xl text-xs text-[#991b1b] dark:text-[#fca5a5] flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0 text-[#ff5d5d]" />
                  <span>{errorMessage}</span>
                </div>
              )}

              <form onSubmit={handleInitialSetup} className="space-y-3.5">
                <div>
                  <label className="text-xs font-semibold text-[#0f172a] dark:text-[#f8fafc] block mb-1">
                    Executive Name
                  </label>
                  <input
                    type="text"
                    required
                    value={setupName}
                    onChange={e => setSetupName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-[#0b1220] border border-[#e2e8f0] dark:border-[#1e293b] text-xs text-[#0f172a] dark:text-[#f8fafc]"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-[#0f172a] dark:text-[#f8fafc] block mb-1">
                    CEO Email
                  </label>
                  <input
                    type="email"
                    required
                    value={setupEmail}
                    onChange={e => setSetupEmail(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-[#0b1220] border border-[#e2e8f0] dark:border-[#1e293b] text-xs text-[#0f172a] dark:text-[#f8fafc]"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-[#0f172a] dark:text-[#f8fafc] block mb-1">
                    Set Private CEO Password (8+ chars)
                  </label>
                  <input
                    type="password"
                    required
                    minLength={8}
                    value={setupPassword}
                    onChange={e => setSetupPassword(e.target.value)}
                    placeholder="Choose a strong master password"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-[#0b1220] border border-[#e2e8f0] dark:border-[#1e293b] text-xs text-[#0f172a] dark:text-[#f8fafc]"
                  />
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="btn-gold w-full py-3 rounded-xl text-white dark:text-[#070b14] font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{loading ? 'Initializing...' : 'Set CEO Password & Enter'}</span>
                </button>
              </form>
            </div>
          ) : (
            <>
              <div className="relative flex items-center justify-center">
                <div className="w-full border-t border-[#e2e8f0] dark:border-[#1e293b]" />
                <span className="px-3 bg-[var(--bg)] text-[11px] text-[#475569] dark:text-[#cbd5e1] uppercase tracking-wider shrink-0">
                  or sign in with password
                </span>
                <div className="w-full border-t border-[#e2e8f0] dark:border-[#1e293b]" />
              </div>

              <div className="p-6 bg-white dark:bg-[#0f172a] border border-[#e2e8f0] dark:border-[#1e293b] rounded-2xl shadow-xl space-y-4">
                {errorMessage && (
                  <div className="p-3.5 bg-[#fef2f2] dark:bg-[#450a0a]/60 border border-[#ff5d5d] rounded-xl text-xs text-[#991b1b] dark:text-[#fca5a5] flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0 text-[#ff5d5d]" />
                    <span className="font-semibold">{errorMessage}</span>
                  </div>
                )}

                <form onSubmit={handleLogin} className="space-y-4">
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-[#0f172a] dark:text-[#f8fafc] block">
                      Corporate Email or Role Username
                    </label>
                    <div className="relative">
                      <Mail className="w-4 h-4 text-[#475569] dark:text-[#cbd5e1] absolute left-3 top-3" />
                      <input
                        type="text"
                        required
                        autoComplete="username"
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                        placeholder="ghaziwazirndm@gmail.com"
                        className="w-full pl-9 pr-3.5 py-2.5 rounded-xl bg-white dark:bg-[#0f172a] border border-[#e2e8f0] dark:border-[#1e293b] text-xs text-[#0f172a] dark:text-[#f8fafc] placeholder-[#94a3b8] dark:placeholder-[#64748b] focus:border-[#cbd5e1] dark:focus:border-[#e2c06d] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-[#0f172a] dark:text-[#f8fafc] block">
                      Password
                    </label>
                    <div className="relative">
                      <KeyRound className="w-4 h-4 text-[#475569] dark:text-[#cbd5e1] absolute left-3 top-3" />
                      <input
                        type={showPassword ? 'text' : 'password'}
                        required
                        autoComplete="current-password"
                        value={password}
                        onChange={e => setPassword(e.target.value)}
                        placeholder="Enter password or configured passcode"
                        className="w-full pl-9 pr-10 py-2.5 rounded-xl bg-white dark:bg-[#0f172a] border border-[#e2e8f0] dark:border-[#1e293b] text-xs text-[#0f172a] dark:text-[#f8fafc] placeholder-[#94a3b8] dark:placeholder-[#64748b] focus:border-[#cbd5e1] dark:focus:border-[#e2c06d] focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        aria-label={showPassword ? 'Hide password' : 'Show password'}
                        className="absolute right-3 top-2.5 text-[#475569] dark:text-[#cbd5e1] hover:text-[#0f172a] dark:hover:text-white"
                      >
                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="btn-gold w-full py-3 rounded-xl text-white dark:text-[#070b14] font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all disabled:opacity-50"
                  >
                    <Lock className="w-3.5 h-3.5" />
                    <span>{loading ? 'Authenticating...' : 'Sign In to Console'}</span>
                  </button>
                </form>

                <p className="text-[11px] text-[#475569] dark:text-[#cbd5e1] text-center">
                  Need to reset a team password? Sign in with Google Auth or contact the CEO inside Team Governance.
                </p>
              </div>
            </>
          )}

          {/* Quick Shortcuts to Content Studio & Funnels */}
          <div className="grid grid-cols-2 gap-3 text-center text-xs">
            <Link
              to="/content-studio"
              className="p-3 bg-white dark:bg-[#0f172a] border border-[#e2e8f0] dark:border-[#1e293b] hover:border-[#cbd5e1] dark:hover:border-[#e2c06d] rounded-xl text-[#475569] dark:text-[#cbd5e1] hover:text-[#8c6d1f] dark:hover:text-[#e2c06d] transition-colors flex items-center justify-center gap-1.5"
            >
              <Share2 className="w-3.5 h-3.5 text-[#8c6d1f] dark:text-[#e2c06d]" />
              <span>Content Studio</span>
            </Link>

            <Link
              to="/funnels"
              className="p-3 bg-white dark:bg-[#0f172a] border border-[#e2e8f0] dark:border-[#1e293b] hover:border-[#cbd5e1] dark:hover:border-[#e2c06d] rounded-xl text-[#475569] dark:text-[#cbd5e1] hover:text-[#8c6d1f] dark:hover:text-[#e2c06d] transition-colors flex items-center justify-center gap-1.5"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#8c6d1f] dark:text-[#e2c06d]" />
              <span>12 Sales Funnels</span>
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
