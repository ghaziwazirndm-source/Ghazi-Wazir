import React, { useEffect, useRef, useState } from 'react';
import { useLocation, Link, Navigate } from 'react-router-dom';
import { ShieldAlert, RefreshCw, LogOut, ArrowLeft, Lock } from 'lucide-react';
import { useFirebaseAuth } from '../context/FirebaseContext';
import { useToast } from '../context/ToastContext';
import { api } from '../services/api';
import { Role, User } from '../types';

interface ProtectedAdminRouteProps {
  children: React.ReactNode;
  allowedRoles?: Role[];
  requireRedirectToLogin?: boolean;
}

const DEFAULT_ADMIN_ROLES: Role[] = [
  'CEO',
  'ADMIN',
  'SALES',
  'SUPPORT',
  'FINANCE',
  'VIEWER',
];

export function ProtectedAdminRoute({
  children,
  allowedRoles = DEFAULT_ADMIN_ROLES,
  requireRedirectToLogin = false,
}: ProtectedAdminRouteProps) {
  const {
    firebaseUser,
    authReady,
    verifying,
    role,
    enabled,
    authError,
    signInWithGoogle,
    signOutFirebase,
    refreshUserRole,
  } = useFirebaseAuth();
  const { error: errorToast } = useToast();
  const location = useLocation();
  const toastedKeyRef = useRef<string | null>(null);

  const [sessionChecking, setSessionChecking] = useState(true);
  const [sessionUser, setSessionUser] = useState<User | null>(null);

  useEffect(() => {
    let active = true;
    setSessionChecking(true);
    api
      .getSession()
      .then((res) => {
        if (!active) return;
        if (res?.user && res.user.enabled !== false) {
          setSessionUser(res.user);
        } else {
          setSessionUser(null);
        }
      })
      .catch(() => {
        if (!active) return;
        setSessionUser(null);
      })
      .finally(() => {
        if (active) setSessionChecking(false);
      });

    return () => {
      active = false;
    };
  }, [location.pathname, firebaseUser?.uid]);

  const isFirebaseAuthorized =
    Boolean(firebaseUser) &&
    enabled &&
    Boolean(role) &&
    allowedRoles.includes(role as Role) &&
    !authError;

  const isWorkspaceSessionAuthorized =
    Boolean(sessionUser) &&
    sessionUser!.enabled !== false &&
    allowedRoles.includes(sessionUser!.role as Role);

  const isAuthorized = isFirebaseAuthorized || isWorkspaceSessionAuthorized;
  const verificationDone = authReady && !verifying && !sessionChecking;

  useEffect(() => {
    if (!verificationDone) return;

    if (isAuthorized || !firebaseUser) {
      toastedKeyRef.current = null;
      return;
    }

    const reason =
      authError ||
      (firebaseUser && !enabled
        ? 'Your account is currently disabled.'
        : `Role "${role || sessionUser?.role || 'NONE'}" is not authorized for /admin access.`);

    const dedupeKey = `${firebaseUser?.uid || sessionUser?.id || 'anon'}:${reason}`;
    if (toastedKeyRef.current !== dedupeKey) {
      toastedKeyRef.current = dedupeKey;
      errorToast('Authentication Required', reason);
    }
  }, [verificationDone, isAuthorized, firebaseUser, sessionUser, enabled, role, authError, errorToast]);

  // Authenticated via Firebase, but explicitly failed role/permissions verification and no valid corporate session exists
  if (verificationDone && firebaseUser && !isAuthorized) {
    return (
      <div className="min-h-screen bg-[#f8fafc] dark:bg-[#070b14] flex items-center justify-center p-4">
        <div className="w-full max-w-md p-8 rounded-2xl bg-white dark:bg-[#0f172a] border border-red-500/40 shadow-2xl space-y-6 text-center">
          <div className="w-14 h-14 rounded-2xl bg-red-500/15 border border-red-500/40 flex items-center justify-center mx-auto text-red-500">
            <ShieldAlert className="w-7 h-7" />
          </div>

          <div className="space-y-2">
            <h1 className="font-heading font-bold text-2xl text-[#0f172a] dark:text-[#f8fafc]">
              Google Account Not Authorized
            </h1>
            <p className="text-xs text-[#475569] dark:text-[#cbd5e1] leading-relaxed">
              {authError ||
                `Signed in as ${firebaseUser?.email || sessionUser?.email || 'this account'}, which does not hold an authorized role (${allowedRoles.join(', ')}).`}
            </p>
          </div>

          <div className="p-3 rounded-xl bg-[#f8fafc] dark:bg-[#0b1220] border border-[#e2e8f0] dark:border-[#1e293b] text-left text-[11px] text-[#475569] dark:text-[#cbd5e1] space-y-1">
            <div className="flex items-center justify-between">
              <span>Google Account:</span>
              <span className="font-mono text-[#0f172a] dark:text-[#f8fafc] truncate max-w-[220px]">
                {firebaseUser?.email || firebaseUser?.uid || sessionUser?.email || 'Workspace Account'}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span>Verified Role:</span>
              <span className="font-bold text-red-500">{role || sessionUser?.role || 'UNASSIGNED'}</span>
            </div>
          </div>

          <div className="space-y-2.5">
            <button
              type="button"
              onClick={async () => {
                api.clearToken();
                setSessionUser(null);
                await signOutFirebase();
              }}
              className="btn-gold w-full py-3 rounded-xl text-white dark:text-[#070b14] font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-colors"
            >
              <Lock className="w-4 h-4" />
              <span>Use Corporate Email or 1-Click CEO Login</span>
            </button>

            <button
              type="button"
              onClick={() => void signInWithGoogle().catch(() => undefined)}
              className="w-full py-2.5 rounded-xl bg-[#f1f5f9] dark:bg-[#1e293b] hover:bg-[#e2e8f0] dark:hover:bg-[#334155] border border-[#e2e8f0] dark:border-[#334155] text-[#0f172a] dark:text-[#f8fafc] font-semibold text-xs flex items-center justify-center gap-2 transition-colors"
            >
              <span>Try a Different Google Account</span>
            </button>

            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => void refreshUserRole()}
                className="py-2.5 rounded-xl bg-[#f1f5f9] dark:bg-[#1e293b] hover:bg-[#e2e8f0] dark:hover:bg-[#334155] border border-[#e2e8f0] dark:border-[#1e293b] text-[#0f172a] dark:text-[#f8fafc] font-semibold text-xs flex items-center justify-center gap-1.5 transition-colors"
              >
                <RefreshCw className="w-3.5 h-3.5 text-[#8c6d1f] dark:text-[#e2c06d]" />
                <span>Re-Verify Role</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  api.clearToken();
                  setSessionUser(null);
                  void signOutFirebase();
                }}
                className="py-2.5 rounded-xl bg-[#fef2f2] dark:bg-[#450a0a]/60 hover:bg-[#fee2e2] border border-red-500/30 text-red-600 dark:text-red-300 font-semibold text-xs flex items-center justify-center gap-1.5 transition-colors"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Sign Out</span>
              </button>
            </div>
          </div>

          <div className="pt-2 border-t border-[#e2e8f0] dark:border-[#1e293b]">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-xs text-[#475569] dark:text-[#cbd5e1] hover:text-[#8c6d1f] dark:hover:text-[#e2c06d] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Return to Public Site</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (requireRedirectToLogin && !verificationDone) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center p-8">
        <div className="w-9 h-9 rounded-full border-2 border-[#e2e8f0] dark:border-[#334155] border-t-[#0f172a] dark:border-t-[#e2c06d] animate-spin" />
      </div>
    );
  }

  if (requireRedirectToLogin && verificationDone && !isAuthorized && !firebaseUser) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return <>{children}</>;
}
