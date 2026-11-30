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
  Share2
} from 'lucide-react';

export function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { showToast } = useToast();
  const { signInWithGoogle, firebaseUser, role: firebaseRole, enabled: firebaseEnabled } = useFirebaseAuth();

  const [email, setEmail] = useState('ghaziwazirndm@gmail.com');
  const [password, setPassword] = useState('GhaziWazir2026!');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  // Password Reset Modal / State
  const [showReset, setShowReset] = useState(false);
  const [resetEmail, setResetEmail] = useState('ghaziwazirndm@gmail.com');
  const [resetNewPassword, setResetNewPassword] = useState('');
  const [resetSuccess, setResetSuccess] = useState('');

  const [activeWorkspaceUser, setActiveWorkspaceUser] = useState<{ name: string; email: string; role: string } | null>(null);

  useEffect(() => {
    const redirectedError = (location.state as any)?.authError;
    if (redirectedError) {
      setErrorMessage(redirectedError);
    }
    const existingToken = api.getToken();
    if (existingToken) {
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
    }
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

      // Navigate to admin console or intended destination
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

  const handleInstantQuickLogin = async (role: 'CEO' | 'ADMIN' | 'SALES' | 'FINANCE') => {
    setLoading(true);
    setErrorMessage('');
    try {
      const res = await api.quickLogin(role);
      if (!res?.token || !res?.user) {
        throw new Error('Quick login did not return a valid session.');
      }
      api.setToken(res.token);
      showToast({
        title: 'Executive Session Verified',
        message: `Authenticated as ${res.user.name} [${res.user.role}].`,
        type: 'success',
        theme: 'sapphire'
      });
      navigate('/admin', { replace: true });
    } catch (err: any) {
      const msg = err.message || 'Quick login failed.';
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

  const handlePasswordReset = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!resetNewPassword || resetNewPassword.length < 8) {
      setErrorMessage('New password must be at least 8 characters long.');
      return;
    }
    setErrorMessage('');
    setLoading(true);
    try {
      const res: any = await api.resetPassword(resetEmail, resetNewPassword);
      setResetSuccess(res.message || 'Password successfully updated.');
      setEmail(resetEmail);
      setPassword(resetNewPassword);
      setTimeout(() => {
        setShowReset(false);
        setResetSuccess('');
      }, 2000);
    } catch (err: any) {
      setErrorMessage(err.message || 'Password reset failed.');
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

          {/* Instant Executive Session / Firebase Auth */}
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
                Instant Executive Access
              </span>
              <span className="text-[10px] text-[#475569] dark:text-[#cbd5e1]">HMAC Signed Session</span>
            </div>

            <button
              type="button"
              onClick={() => handleInstantQuickLogin('CEO')}
              disabled={loading}
              className="btn-gold w-full py-3.5 rounded-xl text-white dark:text-[#070b14] font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all disabled:opacity-50"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>{loading ? 'Authorizing Executive Session...' : 'Enter as Ghazi Wazir (CEO)'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            {firebaseUser && firebaseRole && firebaseEnabled ? (
              <button
                type="button"
                onClick={() => navigate('/admin', { replace: true })}
                className="w-full py-3 rounded-xl bg-[#0f172a] dark:bg-[#1e293b] hover:bg-[#1e293b] text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all"
              >
                <ShieldCheck className="w-4 h-4 text-[#e2c06d]" />
                <span>Continue with Google ({firebaseRole})</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={handleGoogleSignIn}
                disabled={loading}
                className="w-full py-3 rounded-xl bg-[#f1f5f9] dark:bg-[#1e293b] hover:bg-[#e2e8f0] dark:hover:bg-[#334155] text-[#0f172a] dark:text-[#f8fafc] border border-[#e2e8f0] dark:border-[#334155] font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all disabled:opacity-50"
              >
                <ShieldCheck className="w-4 h-4 text-[#8c6d1f] dark:text-[#e2c06d]" />
                <span>Sign In with Google (Firebase Auth)</span>
              </button>
            )}

            {/* Quick Role Selectors */}
            <div className="pt-1 flex items-center justify-between text-[11px] text-[#475569] dark:text-[#cbd5e1]">
              <span>1-Click Role Login:</span>
              <div className="flex items-center gap-1.5">
                {(['CEO', 'ADMIN', 'SALES', 'FINANCE'] as const).map(role => (
                  <button
                    key={role}
                    type="button"
                    onClick={() => handleInstantQuickLogin(role)}
                    className="px-2 py-1 rounded-lg bg-white dark:bg-[#0f172a] hover:bg-[#f1f5f9] dark:hover:bg-[#1e293b] text-[#0f172a] dark:text-[#f8fafc] text-[10px] font-bold border border-[#e2e8f0] dark:border-[#1e293b] hover:border-[#cbd5e1] dark:hover:border-[#e2c06d] transition-colors"
                  >
                    {role}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Divider */}
          <div className="relative flex items-center justify-center">
            <div className="w-full border-t border-[#e2e8f0] dark:border-[#1e293b]" />
            <span className="px-3 bg-white dark:bg-[#0f172a] text-[11px] text-[#475569] dark:text-[#cbd5e1] uppercase tracking-wider shrink-0">
              or enter credentials
            </span>
            <div className="w-full border-t border-[#e2e8f0] dark:border-[#1e293b]" />
          </div>

          {/* Standard Credentials Form */}
          <div className="p-6 bg-white dark:bg-[#0f172a] border border-[#e2e8f0] dark:border-[#1e293b] rounded-2xl shadow-xl space-y-4">
            {errorMessage && (
              <div className="p-3.5 bg-[#fef2f2] dark:bg-[#450a0a]/60 border border-[#ff5d5d] rounded-xl text-xs text-[#991b1b] dark:text-[#fca5a5] space-y-2">
                <div className="flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0 text-[#ff5d5d]" />
                  <span className="font-semibold">{errorMessage}</span>
                </div>
                <div className="flex items-center gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => handleInstantQuickLogin('CEO')}
                    className="btn-gold px-3 py-1.5 rounded-lg text-white dark:text-[#070b14] font-bold text-[11px] transition-all"
                  >
                    Instant CEO Login Bypass
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setEmail('ghaziwazirndm@gmail.com');
                      setPassword('GhaziWazir2026!');
                      setErrorMessage('');
                    }}
                    className="px-2.5 py-1.5 rounded-lg bg-[#f1f5f9] dark:bg-[#1e293b] border border-[#e2e8f0] dark:border-[#1e293b] text-[#0f172a] dark:text-[#f8fafc] text-[11px] hover:bg-[#e2e8f0] dark:hover:bg-[#334155]"
                  >
                    Reset Defaults
                  </button>
                </div>
              </div>
            )}

            {/* Default Credentials Helper */}
            <div className="p-3 rounded-xl bg-[#f8fafc] dark:bg-[#0b1220] border border-[#e2e8f0] dark:border-[#1e293b] space-y-2 text-xs">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[10px] uppercase font-bold text-[#8c6d1f] dark:text-[#e2c06d]">Auto-Fill Credentials:</span>
                <div className="flex flex-wrap items-center gap-1">
                  {[
                    { label: 'CEO', email: 'ghaziwazirndm@gmail.com', pass: 'GhaziWazir2026!' },
                    { label: 'Admin', email: 'admin@babalkhaleej.com', pass: 'Admin2026!' },
                    { label: 'Sales', email: 'sales@backforbrand.com', pass: 'Sales2026!' },
                    { label: 'Finance', email: 'finance@babalkhaleej.com', pass: 'Finance2026!' }
                  ].map(preset => (
                    <button
                      key={preset.label}
                      type="button"
                      onClick={() => {
                        setEmail(preset.email);
                        setPassword(preset.pass);
                        setErrorMessage('');
                      }}
                      className="px-2 py-0.5 rounded-md bg-[#f1f5f9] dark:bg-[#1e293b] hover:bg-[#0f172a] hover:text-white text-[#8c6d1f] dark:text-[#e2c06d] font-bold text-[10px] uppercase tracking-wider transition-colors"
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>
              </div>
              <div className="text-[11px] text-[#475569] dark:text-[#cbd5e1] font-mono truncate">
                {email || 'ghaziwazirndm@gmail.com'}
              </div>
            </div>

            {resetSuccess && (
              <div className="p-3 bg-[#f1f5f9] dark:bg-[#1e293b] border border-[#cbd5e1] dark:border-[#334155] rounded-xl text-xs text-[#0f172a] dark:text-[#f8fafc] flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0 text-[#0f172a] dark:text-[#f8fafc]" />
                <span>{resetSuccess}</span>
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
                    placeholder="ghaziwazirndm@gmail.com or admin"
                    className="w-full pl-9 pr-3.5 py-2.5 rounded-xl bg-white dark:bg-[#0f172a] border border-[#e2e8f0] dark:border-[#1e293b] text-xs text-[#0f172a] dark:text-[#f8fafc] placeholder-[#94a3b8] dark:placeholder-[#64748b] focus:border-[#cbd5e1] dark:focus:border-[#e2c06d] focus:outline-none"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-[#0f172a] dark:text-[#f8fafc]">
                    Password
                  </label>
                  <button
                    type="button"
                    onClick={() => setShowReset(!showReset)}
                    className="text-[11px] text-[#8c6d1f] dark:text-[#e2c06d] hover:underline"
                  >
                    Reset Password
                  </button>
                </div>
                <div className="relative">
                  <KeyRound className="w-4 h-4 text-[#475569] dark:text-[#cbd5e1] absolute left-3 top-3" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    placeholder="••••••••••••"
                    className="w-full pl-9 pr-10 py-2.5 rounded-xl bg-white dark:bg-[#0f172a] border border-[#e2e8f0] dark:border-[#1e293b] text-xs text-[#0f172a] dark:text-[#f8fafc] placeholder-[#94a3b8] dark:placeholder-[#64748b] focus:border-[#cbd5e1] dark:focus:border-[#e2c06d] focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-2.5 text-[#475569] dark:text-[#cbd5e1] hover:text-[#0f172a] dark:hover:text-white"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between pt-1">
                <label className="flex items-center gap-2 text-xs text-[#475569] dark:text-[#cbd5e1] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={e => setRememberMe(e.target.checked)}
                    className="rounded border-[#e2e8f0] dark:border-[#1e293b] accent-[#0f172a] focus:ring-0"
                  />
                  <span>Keep session active</span>
                </label>
                <span className="text-[11px] text-[#0f172a] dark:text-[#f8fafc] flex items-center gap-1 font-semibold">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>256-bit Encrypted</span>
                </span>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 rounded-xl bg-[#f1f5f9] dark:bg-[#1e293b] hover:bg-[#0f172a] hover:text-white text-[#0f172a] dark:text-[#f8fafc] font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 border border-[#cbd5e1]/35 dark:border-[#334155]/35 transition-all disabled:opacity-50"
              >
                <Lock className="w-3.5 h-3.5" />
                <span>{loading ? 'Authenticating...' : 'Sign In to Console'}</span>
              </button>
            </form>

            {/* In-Line Reset Form Toggle */}
            {showReset && (
              <div className="pt-4 border-t border-[#e2e8f0] dark:border-[#1e293b] space-y-3 animate-fade-in">
                <span className="text-xs font-bold text-[#0f172a] dark:text-[#f8fafc] block">
                  Reset Corporate Password
                </span>
                <form onSubmit={handlePasswordReset} className="space-y-3">
                  <input
                    type="text"
                    required
                    placeholder="Corporate email or role username (e.g. admin)"
                    value={resetEmail}
                    onChange={e => setResetEmail(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-white dark:bg-[#0f172a] border border-[#e2e8f0] dark:border-[#1e293b] text-xs text-[#0f172a] dark:text-[#f8fafc] focus:border-[#cbd5e1] dark:focus:border-[#e2c06d] focus:outline-none"
                  />
                  <input
                    type="password"
                    required
                    placeholder="Enter new 8+ character password..."
                    value={resetNewPassword}
                    onChange={e => setResetNewPassword(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-white dark:bg-[#0f172a] border border-[#e2e8f0] dark:border-[#1e293b] text-xs text-[#0f172a] dark:text-[#f8fafc] focus:border-[#cbd5e1] dark:focus:border-[#e2c06d] focus:outline-none"
                  />
                  <div className="flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setShowReset(false)}
                      className="px-3 py-1.5 rounded-lg text-xs text-[#475569] dark:text-[#cbd5e1]"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={loading}
                      className="btn-gold px-4 py-1.5 rounded-lg text-white dark:text-[#070b14] font-bold text-xs"
                    >
                      Save Password
                    </button>
                  </div>
                </form>
              </div>
            )}
          </div>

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
