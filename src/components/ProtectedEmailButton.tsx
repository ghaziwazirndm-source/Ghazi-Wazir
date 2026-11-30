import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Lock } from 'lucide-react';

interface ProtectedEmailButtonProps {
  variant?: 'footer' | 'card' | 'inline';
  className?: string;
}

function openProtectedEmailDesk(e: React.MouseEvent) {
  e.preventDefault();
  const userCodes = [103, 104, 97, 122, 105, 119, 97, 122, 105, 114, 110, 100, 109];
  const domainCodes = [103, 109, 97, 105, 108, 46, 99, 111, 109];
  const decodedUser = String.fromCharCode(...userCodes);
  const decodedDomain = String.fromCharCode(...domainCodes);
  window.location.href = ['mai', 'lto:', decodedUser, String.fromCharCode(64), decodedDomain].join('');
}

export function ProtectedEmailButton({ variant = 'footer', className = '' }: ProtectedEmailButtonProps) {
  if (variant === 'card') {
    return (
      <div className={`flex items-start justify-between gap-3 p-3.5 rounded-xl border border-[#e2e8f0] dark:border-[#1e293b] bg-[#f8fafc] dark:bg-[#0b1220] ${className}`}>
        <div className="flex items-start gap-3">
          <Mail className="w-5 h-5 text-[#8c6d1f] dark:text-[#e2c06d] flex-none mt-0.5" />
          <div>
            <span className="font-bold text-[#0f172a] dark:text-[#f8fafc] text-sm block">Executive Email Desk</span>
            <span className="text-[#475569] dark:text-[#cbd5e1] block">Protected against scraper bots</span>
            <div className="flex flex-wrap items-center gap-3 mt-2">
              <button
                type="button"
                onClick={openProtectedEmailDesk}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0f172a] dark:bg-[#e2c06d] text-white dark:text-[#070b14] font-bold text-[11px] hover:bg-[#1e293b] dark:hover:bg-[#f3df9c] transition-colors"
              >
                <Lock className="w-3 h-3" />
                <span>Launch Mail Client</span>
              </button>
              <Link
                to="/contact"
                className="text-[11px] text-[#8c6d1f] dark:text-[#e2c06d] hover:underline font-medium"
              >
                Use Secure Form &rarr;
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (variant === 'inline') {
    return (
      <button
        type="button"
        onClick={openProtectedEmailDesk}
        className={`inline-flex items-center gap-1.5 text-[#8c6d1f] dark:text-[#e2c06d] hover:underline font-medium min-h-[32px] ${className}`}
      >
        <Lock className="w-3.5 h-3.5" />
        <span>Protected Executive Desk</span>
      </button>
    );
  }

  return (
    <div className={`flex flex-wrap items-center gap-2 ${className}`}>
      <button
        type="button"
        onClick={openProtectedEmailDesk}
        className="flex items-center gap-2 text-sm text-white hover:text-[#e2c06d] transition-colors min-h-[36px]"
      >
        <Mail className="w-4 h-4 text-[#e2c06d]" />
        <span>Executive Email Desk (Protected)</span>
      </button>
    </div>
  );
}
