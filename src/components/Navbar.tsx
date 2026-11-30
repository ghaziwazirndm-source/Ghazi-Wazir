import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Calendar, ChevronDown, Building2, Globe, ShieldCheck, Lock } from 'lucide-react';
import { ThemeToggleButton } from './ThemeToggleButton';

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="sticky top-0 z-40 bg-[var(--bg)]/95 backdrop-blur-md border-b border-[var(--border)] transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Brand Monogram & Wordmark (Clean single-line Top Bar Contract) */}
          <Link to="/" className="flex items-center gap-3 group text-left shrink-0">
            <div className="relative w-10 h-10 rounded-lg bg-[#0f172a] border border-[#b48a32]/85 flex items-center justify-center shadow-sm group-hover:border-[#e2c06d] transition-colors">
              <span className="font-heading font-bold text-base text-[#e2c06d] tracking-tight">GW</span>
            </div>
            <span className="font-heading font-bold text-lg tracking-[0.06em] text-[#0f172a] dark:text-[#f8fafc] group-hover:text-[#0f172a] dark:group-hover:text-white transition-colors whitespace-nowrap">
              GHAZI WAZIR
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-6">
            <Link
              to="/companies"
              className={`text-sm font-medium transition-colors ${
                isActive('/companies') ? 'text-[#8c6d1f] dark:text-[#e2c06d]' : 'text-[#475569] dark:text-[#cbd5e1] hover:text-[#0f172a] dark:hover:text-white'
              }`}
            >
              Companies
            </Link>

            <Link
              to="/start"
              className={`text-sm font-medium transition-colors ${
                isActive('/start') ? 'text-[#8c6d1f] dark:text-[#e2c06d]' : 'text-[#475569] dark:text-[#cbd5e1] hover:text-[#0f172a] dark:hover:text-white'
              }`}
            >
              Start Here
            </Link>

            {/* Services Dropdown */}
            <div className="relative" onMouseLeave={() => setServicesOpen(false)}>
              <button
                type="button"
                onClick={() => setServicesOpen(!servicesOpen)}
                onMouseEnter={() => setServicesOpen(true)}
                className="flex items-center gap-1 text-sm font-medium text-[#475569] dark:text-[#cbd5e1] hover:text-[#0f172a] dark:hover:text-white transition-colors py-2"
              >
                <span>Services</span>
                <ChevronDown className="w-4 h-4" />
              </button>

              {servicesOpen && (
                <div
                  onMouseEnter={() => setServicesOpen(true)}
                  className="absolute top-full left-0 w-80 p-3 bg-[var(--surface)] border border-[var(--border)] rounded-xl shadow-2xl z-50 grid gap-1.5 animate-in fade-in slide-in-from-top-2 duration-150"
                >
                  <div className="px-3 py-1.5 text-[11px] font-bold text-[#64748b] dark:text-[#94a3b8] uppercase tracking-wider">
                    Bab Al-Khaleej (Bahrain)
                  </div>
                  <Link
                    to="/services/business-registration"
                    onClick={() => setServicesOpen(false)}
                    className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm text-[#0f172a] dark:text-[#f8fafc] hover:bg-[#f1f5f9] dark:hover:bg-[#1e293b] hover:text-[#8c6d1f] dark:hover:text-[#e2c06d] transition-colors"
                  >
                    <Building2 className="w-4 h-4 text-[#8c6d1f] dark:text-[#e2c06d]" />
                    <span>Company Registration</span>
                  </Link>
                  <Link
                    to="/services/investor-visa"
                    onClick={() => setServicesOpen(false)}
                    className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm text-[#0f172a] dark:text-[#f8fafc] hover:bg-[#f1f5f9] dark:hover:bg-[#1e293b] hover:text-[#8c6d1f] dark:hover:text-[#e2c06d] transition-colors"
                  >
                    <ShieldCheck className="w-4 h-4 text-[#8c6d1f] dark:text-[#e2c06d]" />
                    <span>Investor & Partner Visa</span>
                  </Link>
                  <Link
                    to="/services/worker-visa"
                    onClick={() => setServicesOpen(false)}
                    className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm text-[#0f172a] dark:text-[#f8fafc] hover:bg-[#f1f5f9] dark:hover:bg-[#1e293b] hover:text-[#8c6d1f] dark:hover:text-[#e2c06d] transition-colors"
                  >
                    <ShieldCheck className="w-4 h-4 text-[#8c6d1f] dark:text-[#e2c06d]" />
                    <span>Worker Visas & LMRA</span>
                  </Link>

                  <div className="mt-2 pt-2 border-t border-[#e2e8f0] dark:border-[#1e293b] px-3 py-1 text-[11px] font-bold text-[#64748b] dark:text-[#94a3b8] uppercase tracking-wider">
                    Back for Brand LLC (Technology)
                  </div>
                  <Link
                    to="/services/geo-aeo"
                    onClick={() => setServicesOpen(false)}
                    className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm text-[#0f172a] dark:text-[#f8fafc] hover:bg-[#f1f5f9] dark:hover:bg-[#1e293b] hover:text-[#8c6d1f] dark:hover:text-[#e2c06d] transition-colors"
                  >
                    <Globe className="w-4 h-4 text-[#8c6d1f] dark:text-[#e2c06d]" />
                    <span>GEO & AEO Optimization</span>
                  </Link>
                  <Link
                    to="/services/ai-agents"
                    onClick={() => setServicesOpen(false)}
                    className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm text-[#0f172a] dark:text-[#f8fafc] hover:bg-[#f1f5f9] dark:hover:bg-[#1e293b] hover:text-[#8c6d1f] dark:hover:text-[#e2c06d] transition-colors"
                  >
                    <Globe className="w-4 h-4 text-[#8c6d1f] dark:text-[#e2c06d]" />
                    <span>Autonomous AI Agents</span>
                  </Link>
                  <Link
                    to="/packages"
                    onClick={() => setServicesOpen(false)}
                    className="mt-1 px-3 py-1.5 rounded-lg text-xs font-semibold text-center text-[#8c6d1f] dark:text-[#e2c06d] bg-[#f1f5f9] dark:bg-[#1e293b] hover:bg-[#e2e8f0] dark:hover:bg-[#334155] transition-colors"
                  >
                    View All 12 Services & Packages &rarr;
                  </Link>
                  <Link
                    to="/top-20-problems"
                    onClick={() => setServicesOpen(false)}
                    className="px-3 py-1.5 rounded-lg text-xs font-semibold text-center text-[#0f172a] dark:text-[#f8fafc] bg-white dark:bg-[#0f172a] hover:bg-[#f1f5f9] dark:hover:bg-[#1e293b] border border-[#e2e8f0] dark:border-[#334155] transition-colors"
                  >
                    Top 20 Problems Solved &rarr;
                  </Link>
                </div>
              )}
            </div>

            <Link
              to="/content-studio"
              className={`text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                isActive('/content-studio') ? 'text-[#8c6d1f] dark:text-[#e2c06d]' : 'text-[#475569] dark:text-[#cbd5e1] hover:text-[#0f172a] dark:hover:text-white'
              }`}
            >
              Content Studio
            </Link>

            <Link
              to="/blog"
              className={`text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                isActive('/blog') ? 'text-[#8c6d1f] dark:text-[#e2c06d]' : 'text-[#475569] dark:text-[#cbd5e1] hover:text-[#0f172a] dark:hover:text-white'
              }`}
            >
              Guides
            </Link>

            <Link
              to="/about"
              className={`text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                isActive('/about') ? 'text-[#8c6d1f] dark:text-[#e2c06d]' : 'text-[#475569] dark:text-[#cbd5e1] hover:text-[#0f172a] dark:hover:text-white'
              }`}
            >
              About
            </Link>

            <Link
              to="/contact"
              className={`text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                isActive('/contact') ? 'text-[#8c6d1f] dark:text-[#e2c06d]' : 'text-[#475569] dark:text-[#cbd5e1] hover:text-[#0f172a] dark:hover:text-white'
              }`}
            >
              Contact
            </Link>
          </nav>

          {/* Header Action CTA, Dark/Light Theme Toggle, Bilingual Switch & Login Portal */}
          <div className="hidden sm:flex items-center gap-2 shrink-0">
            <ThemeToggleButton variant="inline" />

            <Link
              to={location.pathname === '/ar' ? '/' : '/ar'}
              hrefLang={location.pathname === '/ar' ? 'en' : 'ar'}
              className="px-3 py-2 rounded-lg text-xs font-semibold text-[#475569] dark:text-[#cbd5e1] hover:text-[#0f172a] dark:hover:text-white bg-white dark:bg-[#0f172a] hover:bg-[#f8fafc] dark:hover:bg-[#1e293b] border border-[#e2e8f0] dark:border-[#334155] hover:border-[#94a3b8] dark:hover:border-[#e2c06d] transition-colors whitespace-nowrap"
            >
              {location.pathname === '/ar' ? 'EN' : 'العربية'}
            </Link>

            <Link
              to="/login"
              className="px-3.5 py-2 rounded-lg text-xs font-semibold text-[#0f172a] dark:text-[#f8fafc] bg-white dark:bg-[#0f172a] hover:bg-[#f8fafc] dark:hover:bg-[#1e293b] border border-[#e2e8f0] dark:border-[#334155] hover:border-[#94a3b8] dark:hover:border-[#e2c06d] transition-colors flex items-center gap-1.5 whitespace-nowrap"
            >
              <Lock className="w-3.5 h-3.5 text-[#8c6d1f] dark:text-[#e2c06d]" />
              <span>Login</span>
            </Link>

            <Link
              to="/book"
              className="btn-gold px-4 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider text-white dark:text-[#070b14] flex items-center gap-1.5 shadow-sm whitespace-nowrap"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Book Consultation</span>
            </Link>
          </div>

          {/* Mobile Theme Toggle & Hamburger */}
          <div className="flex items-center gap-2 lg:hidden">
            <div className="sm:hidden">
              <ThemeToggleButton variant="compact" />
            </div>
            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg text-[#475569] dark:text-[#cbd5e1] hover:text-[#0f172a] dark:hover:text-white hover:bg-white dark:hover:bg-[#1e293b] focus:outline-none"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden max-h-[calc(100vh-80px)] overflow-y-auto bg-[#f8fafc] dark:bg-[#0b1220] border-b border-[#e2e8f0] dark:border-[#1e293b] px-4 pt-3 pb-24 space-y-1.5">
          <Link
            to="/"
            onClick={() => setMobileOpen(false)}
            className="flex items-center min-h-[44px] px-3 py-2.5 rounded-lg text-base font-medium text-[#0f172a] dark:text-[#f8fafc] hover:bg-white dark:hover:bg-[#1e293b]"
          >
            Home
          </Link>
          <Link
            to="/companies"
            onClick={() => setMobileOpen(false)}
            className="flex items-center min-h-[44px] px-3 py-2.5 rounded-lg text-base font-medium text-[#0f172a] dark:text-[#f8fafc] hover:bg-white dark:hover:bg-[#1e293b]"
          >
            Two Companies
          </Link>
          <Link
            to="/start"
            onClick={() => setMobileOpen(false)}
            className="flex items-center min-h-[44px] px-3 py-2.5 rounded-lg text-base font-medium text-[#0f172a] dark:text-[#f8fafc] hover:bg-white dark:hover:bg-[#1e293b]"
          >
            Start Funnel Hub
          </Link>
          <Link
            to="/packages"
            onClick={() => setMobileOpen(false)}
            className="flex items-center min-h-[44px] px-3 py-2.5 rounded-lg text-base font-medium text-[#0f172a] dark:text-[#f8fafc] hover:bg-white dark:hover:bg-[#1e293b]"
          >
            Services & Packages
          </Link>
          <Link
            to="/formation"
            onClick={() => setMobileOpen(false)}
            className="flex items-center min-h-[44px] px-3 py-2.5 rounded-lg text-base font-medium text-[#8c6d1f] dark:text-[#e2c06d] hover:bg-white dark:hover:bg-[#1e293b]"
          >
            Bahrain Formation Blueprint
          </Link>
          <Link
            to="/blog"
            onClick={() => setMobileOpen(false)}
            className="flex items-center min-h-[44px] px-3 py-2.5 rounded-lg text-base font-medium text-[#0f172a] dark:text-[#f8fafc] hover:bg-white dark:hover:bg-[#1e293b]"
          >
            Strategic Guides
          </Link>
          <Link
            to="/top-20-problems"
            onClick={() => setMobileOpen(false)}
            className="flex items-center min-h-[44px] px-3 py-2.5 rounded-lg text-base font-medium text-[#8c6d1f] dark:text-[#e2c06d] hover:bg-white dark:hover:bg-[#1e293b]"
          >
            Top 20 Problems Solved
          </Link>
          <Link
            to="/about"
            onClick={() => setMobileOpen(false)}
            className="flex items-center min-h-[44px] px-3 py-2.5 rounded-lg text-base font-medium text-[#0f172a] dark:text-[#f8fafc] hover:bg-white dark:hover:bg-[#1e293b]"
          >
            About Ghazi Wazir
          </Link>
          <Link
            to="/content-studio"
            onClick={() => setMobileOpen(false)}
            className="min-h-[44px] px-3 py-2.5 rounded-lg text-base font-medium text-[#8c6d1f] dark:text-[#e2c06d] hover:bg-white dark:hover:bg-[#1e293b] flex items-center justify-between"
          >
            <span>Content Studio</span>
          </Link>
          <Link
            to={location.pathname === '/ar' ? '/' : '/ar'}
            onClick={() => setMobileOpen(false)}
            className="min-h-[44px] px-3 py-2.5 rounded-lg text-base font-medium text-[#8c6d1f] dark:text-[#e2c06d] hover:bg-white dark:hover:bg-[#1e293b] flex items-center justify-between"
          >
            <span>{location.pathname === '/ar' ? 'Switch to English' : 'النسخة العربية (Arabic)'}</span>
          </Link>
          <ThemeToggleButton variant="drawer" />
          <Link
            to="/login"
            onClick={() => setMobileOpen(false)}
            className="min-h-[44px] px-3 py-2.5 rounded-lg text-base font-medium text-[#0f172a] dark:text-[#f8fafc] hover:bg-white dark:hover:bg-[#1e293b] flex items-center gap-2"
          >
            <Lock className="w-4 h-4 text-[#8c6d1f] dark:text-[#e2c06d]" />
            <span>Executive Login Portal</span>
          </Link>
          <div className="pt-3 space-y-2">
            <Link
              to="/book"
              onClick={() => setMobileOpen(false)}
              className="btn-gold min-h-[48px] flex items-center justify-center gap-2 py-3 rounded-full text-sm font-bold uppercase tracking-wider text-white dark:text-[#070b14]"
            >
              <Calendar className="w-4 h-4" />
              <span>Book Free Consultation</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
