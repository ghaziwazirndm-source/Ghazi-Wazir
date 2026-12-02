import { Link } from 'react-router-dom';
import { Phone, PhoneCall, MapPin, Lock, ShieldAlert } from 'lucide-react';
import { ProtectedEmailButton } from './ProtectedEmailButton';

export function Footer() {
  return (
    <footer className="bg-[#0f172a] border-t border-[#1e293b] text-[#cbd5e1] text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-28 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-[#1e293b] border border-[#b48a32]/80 flex items-center justify-center shadow-sm">
                <span className="font-heading font-bold text-base text-[#e2c06d]">GW</span>
              </div>
              <div>
                <p className="font-heading font-bold text-lg text-white">Ghazi Wazir</p>
                <p className="text-xs text-[#e2c06d] font-semibold tracking-wide">CEO &middot; Founder</p>
              </div>
            </div>

            <p className="text-sm leading-relaxed text-[#cbd5e1] max-w-md">
              Positioning your enterprise in Bahrain, powered by next-generation digital technology.
              Dual executive leadership across <strong className="text-white">Bab Al-Khaleej</strong> (Manama, Bahrain) and <strong className="text-white">Back for Brand LLC</strong> (Florida, USA).
            </p>

            <div className="pt-2 space-y-2">
              <a
                href="https://wa.me/97334398754"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 text-sm text-white hover:text-[#e2c06d] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#e2c06d]" />
                <span>+973 3439 8754 (WhatsApp VIP)</span>
              </a>
              <a
                href="tel:+97334398754"
                className="flex items-center gap-2 text-sm text-white hover:text-[#e2c06d] transition-colors"
              >
                <PhoneCall className="w-4 h-4 text-[#e2c06d]" />
                <span>+973 3439 8754 (Manama Office)</span>
              </a>
              <div className="flex items-start gap-2 text-xs text-[#cbd5e1]">
                <MapPin className="w-4 h-4 text-[#e2c06d] flex-none mt-0.5" />
                <span>The Collective Hub, Yateem Center, Manama, Bahrain</span>
              </div>
              <ProtectedEmailButton variant="footer" />
            </div>
          </div>

          {/* Bahrain Services */}
          <div className="space-y-3">
            <h2 className="text-xs font-bold uppercase tracking-wider text-[#e2c06d]">
              Bab Al-Khaleej (Bahrain)
            </h2>
            <ul className="space-y-2 text-xs">
              <li>
                <Link to="/services/business-registration" className="hover:text-white transition-colors">
                  Business Registration (CR)
                </Link>
              </li>
              <li>
                <Link to="/services/investor-visa" className="hover:text-white transition-colors">
                  Investor & Partner Visa
                </Link>
              </li>
              <li>
                <Link to="/services/worker-visa" className="hover:text-white transition-colors">
                  Worker Visas & LMRA
                </Link>
              </li>
              <li>
                <Link to="/services/document-consultancy" className="hover:text-white transition-colors">
                  Document Consultancy
                </Link>
              </li>
              <li>
                <Link to="/services/application-tracking" className="hover:text-white transition-colors">
                  Application Tracking
                </Link>
              </li>
              <li>
                <Link to="/services/ongoing-support" className="hover:text-white transition-colors">
                  Ongoing Corporate Support
                </Link>
              </li>
              <li>
                <Link to="/formation" className="text-[#e2c06d] font-semibold hover:underline block pt-1">
                  Bahrain Blueprint Funnel &rarr;
                </Link>
              </li>
            </ul>
          </div>

          {/* Technology Services */}
          <div className="space-y-3">
            <h2 className="text-xs font-bold uppercase tracking-wider text-[#e2c06d]">
              Back for Brand LLC (USA)
            </h2>
            <ul className="space-y-2 text-xs">
              <li>
                <Link to="/services/geo-aeo" className="hover:text-white transition-colors">
                  GEO & AEO Optimization
                </Link>
              </li>
              <li>
                <Link to="/services/seo" className="hover:text-white transition-colors">
                  Search Engine Optimization
                </Link>
              </li>
              <li>
                <Link to="/services/ai-agents" className="hover:text-white transition-colors">
                  Autonomous AI Agents
                </Link>
              </li>
              <li>
                <Link to="/services/automation" className="hover:text-white transition-colors">
                  Workflow & CRM Automation
                </Link>
              </li>
              <li>
                <Link to="/services/digital-marketing" className="hover:text-white transition-colors">
                  Digital Performance Marketing &amp; Funnels
                </Link>
              </li>
              <li>
                <Link to="/packages" className="text-[#e2c06d] font-semibold hover:underline block pt-1">
                  View All Packages &rarr;
                </Link>
              </li>
            </ul>
          </div>

          {/* Knowledge, Navigation & Legal */}
          <div className="space-y-3">
            <h2 className="text-xs font-bold uppercase tracking-wider text-[#e2c06d]">
              Navigation &amp; Legal
            </h2>
            <ul className="space-y-2 text-xs">
              <li>
                <Link to="/start" className="hover:text-white transition-colors">
                  Start Here Hub
                </Link>
              </li>
              <li>
                <Link to="/companies" className="hover:text-white transition-colors">
                  Two Companies Overview
                </Link>
              </li>
              <li>
                <Link to="/book" className="text-[#e2c06d] hover:text-white transition-colors font-semibold">
                  Book Consultation
                </Link>
              </li>
              <li>
                <Link to="/blog" className="hover:text-white transition-colors">
                  Strategic Guides &amp; Articles
                </Link>
              </li>
              <li>
                <Link to="/blog#master-100-articles" className="hover:text-[#e2c06d] transition-colors">
                  100-Article Authority Map
                </Link>
              </li>
              <li>
                <Link to="/blog#keywords-100" className="hover:text-[#e2c06d] transition-colors">
                  100-Keyword Research Matrix
                </Link>
              </li>
              <li>
                <Link to="/blog#ecosystem-backlinks" className="hover:text-[#e2c06d] transition-colors">
                  200 Backlinks &amp; Directories
                </Link>
              </li>
              <li>
                <Link to="/top-20-problems" className="hover:text-[#e2c06d] transition-colors">
                  Top 20 Problems Solved
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white transition-colors">
                  About Ghazi Wazir
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition-colors">
                  Contact Executive Office
                </Link>
              </li>
              <li>
                <Link to="/social" className="hover:text-[#e2c06d] transition-colors">
                  All Social Channels
                </Link>
              </li>
              <li>
                <Link to="/ar" className="hover:text-[#e2c06d] transition-colors">
                  النسخة العربية (Arabic)
                </Link>
              </li>
              <li>
                <Link to="/funnels" className="hover:text-white transition-colors">
                  11 VSL Funnels Directory
                </Link>
              </li>
              <li>
                <Link to="/privacy-policy" className="hover:text-white transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms-of-service" className="hover:text-white transition-colors">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link to="/disclaimer" className="hover:text-white transition-colors">
                  Consultancy Disclaimer
                </Link>
              </li>
              <li>
                <Link to="/cookie-policy" className="hover:text-white transition-colors">
                  Cookie Policy
                </Link>
              </li>
              <li className="pt-2">
                {/* Team Login ONLY here as mandated by Section 9 */}
                <Link
                  to="/admin"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#cbd5e1]/60 bg-[#1e293b] text-white hover:border-[#d4af37] hover:text-[#e2c06d] text-[11px] font-semibold transition-colors"
                >
                  <Lock className="w-3.5 h-3.5 text-[#e2c06d]" />
                  <span>Team Login</span>
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Regulatory Disclaimer & Official External Authority Portals */}
        <div className="mt-12 pt-8 border-t border-[#1e293b] text-xs text-[#cbd5e1] leading-relaxed space-y-4">
          <div className="flex items-start gap-2 max-w-4xl">
            <ShieldAlert className="w-4 h-4 text-[#e2c06d] flex-none mt-0.5" />
            <p>
              <strong className="text-white">Legal Notice &amp; Official Source Verification:</strong> We are a private management and technology consultancy, not a government ministry, authority, or law firm. Any summary of Bahraini commercial law, government fees, visa eligibility, or timelines must be verified against official sources (Sijilat, MOIC, NPRA, LMRA). We never guarantee approvals, official timelines, search rankings, or commercial revenues.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[11px]">
            <h3 className="font-bold uppercase tracking-wider text-[#e2c06d]">Official Authorities &amp; Standards:</h3>
            <a href="https://www.sijilat.bh" target="_blank" rel="noopener noreferrer" className="hover:text-[#e2c06d] underline">Sijilat Bahrain</a>
            <a href="https://www.moic.gov.bh" target="_blank" rel="noopener noreferrer" className="hover:text-[#e2c06d] underline">MOIC Bahrain</a>
            <a href="https://www.lmra.gov.bh" target="_blank" rel="noopener noreferrer" className="hover:text-[#e2c06d] underline">LMRA Portal</a>
            <a href="https://www.npra.gov.bh" target="_blank" rel="noopener noreferrer" className="hover:text-[#e2c06d] underline">NPRA Residency</a>
            <a href="https://www.nbr.gov.bh" target="_blank" rel="noopener noreferrer" className="hover:text-[#e2c06d] underline">NBR VAT (10%)</a>
            <a href="https://www.bahrainedb.com" target="_blank" rel="noopener noreferrer" className="hover:text-[#e2c06d] underline">Bahrain EDB</a>
            <a href="https://www.tamkeen.bh" target="_blank" rel="noopener noreferrer" className="hover:text-[#e2c06d] underline">Tamkeen</a>
            <a href="https://www.bahrainchamber.bh" target="_blank" rel="noopener noreferrer" className="hover:text-[#e2c06d] underline">BCCI Chamber</a>
            <a href="https://developers.google.com/search" target="_blank" rel="noopener noreferrer" className="hover:text-[#e2c06d] underline">Google Search Central</a>
            <a href="https://schema.org" target="_blank" rel="noopener noreferrer" className="hover:text-[#e2c06d] underline">Schema.org</a>
            <a href="https://www.nist.gov/itl/ai-risk-management-framework" target="_blank" rel="noopener noreferrer" className="hover:text-[#e2c06d] underline">NIST AI RMF</a>
            <a href="/llms.txt" className="hover:text-[#e2c06d] underline">llms.txt</a>
            <a href="/sitemap.xml" className="hover:text-[#e2c06d] underline">sitemap.xml</a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-8 pt-6 border-t border-[#1e293b] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#cbd5e1]">
          <div>
            &copy; {new Date().getFullYear()} Ghazi Wazir. All rights reserved. Two companies. One standard.
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3 text-[11px]">
            <span>The Collective Hub, Yateem Center, Manama, Bahrain</span>
            <span>&bull;</span>
            <span>Florida, United States</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
