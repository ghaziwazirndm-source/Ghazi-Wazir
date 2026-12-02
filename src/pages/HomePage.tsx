import { useState } from 'react';
import { Link } from 'react-router-dom';
import { SEOHead } from '../components/SEOHead';
import { BookingWidget } from '../components/BookingWidget';
import { SocialLinks } from '../components/SocialLinks';
import { LeadModal } from '../components/LeadModal';
import { AnimatedHeadlines } from '../components/AnimatedHeadlines';
import {
  Building2,
  Globe,
  ShieldCheck,
  Cpu,
  TrendingUp,
  FileCheck,
  Clock,
  ArrowRight,
  CheckCircle2,
  Calendar,
  Sparkles,
  Award,
  Layers,
  ChevronRight,
  MessageSquare,
  ExternalLink
} from 'lucide-react';

export function HomePage() {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalService, setModalService] = useState('General Inquiry');

  const openInquiry = (svc: string) => {
    setModalService(svc);
    setModalOpen(true);
  };

  const homeSchema = {
    '@type': 'FAQPage',
    '@id': 'https://ghazi-wazir.vercel.app/#faq',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'Who is Ghazi Wazir?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Ghazi Wazir is an executive and technology leader based at The Collective Hub, Yateem Center in Manama, Bahrain (+973 3439 8754), serving as CEO of both Bab Al-Khaleej (Bahrain corporate setup and residency advisory) and Back for Brand LLC (USA technology services including SEO, GEO, AEO, and AI automation).'
        }
      },
      {
        '@type': 'Question',
        name: 'How do foreign founders start a company in Bahrain with Bab Al-Khaleej?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Bab Al-Khaleej coordinates Sijilat Commercial Registration (CR), ISIC activity review, Memorandum of Association (MOA) drafting, NPRA investor visa guidance, and LMRA work permits. Always VERIFY current ownership and fee rules against official sources (Sijilat, MOIC, NPRA, LMRA). Detailed answers are available at https://ghazi-wazir.vercel.app/top-20-problems.'
        }
      },
      {
        '@type': 'Question',
        name: 'How does Back for Brand LLC help businesses grow with GEO, AEO & AI agents?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Back for Brand LLC (Florida, USA) implements technical SEO, Schema.org structured data, answer-first content for AI search engines (GEO/AEO), multilingual AI sales agents, and conversion funnels. Explore all 20 advisory Q&As at https://ghazi-wazir.vercel.app/top-20-problems.'
        }
      }
    ]
  };

  return (
    <>
      <SEOHead
        title="Bahrain Company Formation, Visas & GEO | Ghazi Wazir"
        description="Set up your 100% foreign-owned Bahrain company and investor visas with Bab Al-Khaleej, or scale with Back for Brand GEO & AI. Book a consultation."
        canonical="https://ghazi-wazir.vercel.app/"
        alternateEn="https://ghazi-wazir.vercel.app/"
        alternateAr="https://ghazi-wazir.vercel.app/ar"
        schema={homeSchema}
      />

      <div className="relative overflow-hidden bg-white dark:bg-[#070b14]">
        {/* Subtle Architectural Slate Ambiance */}
        <div className="absolute -top-24 left-1/4 w-[28rem] h-[28rem] bg-[#f1f5f9] dark:bg-[#e2c06d]/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-1/4 right-10 w-80 h-80 bg-[#e2e8f0]/40 dark:bg-[#1e293b]/25 rounded-full blur-3xl pointer-events-none" />

        {/* Hero Section */}
        <section className="relative pt-4 pb-14 sm:pt-6 lg:pt-8 lg:pb-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
              {/* Hero Copy */}
              <div className="lg:col-span-7 space-y-5 text-left">
                {/* Dynamic Kinetic Executive Focus Headlines */}
                <AnimatedHeadlines />

                {/* Primary Actions */}
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <Link
                    to="/book"
                    className="btn-gold min-h-[48px] px-7 py-3.5 rounded-xl text-xs font-bold uppercase tracking-wider text-white dark:text-[#070b14] flex items-center justify-center gap-2 shadow-md whitespace-nowrap"
                  >
                    <Calendar className="w-4 h-4" />
                    <span>Book a Consultation</span>
                  </Link>

                  <Link
                    to="/start"
                    className="min-h-[48px] px-6 py-3.5 rounded-xl bg-white dark:bg-[#0f172a] border border-[#cbd5e1] dark:border-[#334155] hover:border-[#0f172a] dark:hover:border-[#e2c06d] hover:bg-[#f8fafc] dark:hover:bg-[#1e293b] text-xs font-bold uppercase tracking-wider text-[#0f172a] dark:text-[#f8fafc] flex items-center justify-center gap-2 transition-all shadow-sm whitespace-nowrap"
                  >
                    <span>Start Here Hub</span>
                    <ArrowRight className="w-4 h-4 text-[#8c6d1f] dark:text-[#e2c06d]" />
                  </Link>

                  <Link
                    to="/ar"
                    className="min-h-[48px] px-5 py-3.5 rounded-xl border border-[#e2e8f0] dark:border-[#1e293b] bg-[#f8fafc] dark:bg-[#0b1220] text-xs font-semibold text-[#0f172a] dark:text-[#f8fafc] hover:border-[#0f172a] dark:hover:border-[#e2c06d] flex items-center justify-center transition-all whitespace-nowrap"
                  >
                    <span>النسخة العربية</span>
                  </Link>
                </div>

                {/* Authority Highlights */}
                <div className="pt-6 grid grid-cols-2 sm:grid-cols-3 gap-5 border-t border-[#e2e8f0] dark:border-[#1e293b]">
                  <div>
                    <div className="font-heading font-bold text-xl text-[#0f172a] dark:text-[#f8fafc] tabular-nums">100% Foreign</div>
                    <div className="text-xs text-[#475569] dark:text-[#cbd5e1]">Ownership Eligibility</div>
                  </div>
                  <div>
                    <div className="font-heading font-bold text-xl text-[#8c6d1f] dark:text-[#e2c06d]">Dual CEO</div>
                    <div className="text-xs text-[#475569] dark:text-[#cbd5e1]">Manama &amp; Florida Entities</div>
                  </div>
                  <div>
                    <div className="font-heading font-bold text-xl text-[#0f172a] dark:text-[#f8fafc]">GEO &amp; AEO</div>
                    <div className="text-xs text-[#475569] dark:text-[#cbd5e1]">Generative AI Authority</div>
                  </div>
                </div>
              </div>

              {/* Hero Portrait Card */}
              <div className="lg:col-span-5 relative flex justify-center lg:justify-end">
                <div className="relative w-full max-w-md">
                  <div className="absolute -inset-px bg-gradient-to-b from-[#0f172a]/30 via-[#b48a32]/25 to-transparent rounded-3xl pointer-events-none" />
                  <div className="relative bg-[#0f172a] border border-[#1e293b] rounded-3xl overflow-hidden shadow-[0_24px_50px_-15px_rgba(15,23,42,0.22)]">
                    <div className="relative">
                      <img
                        src="/ghazi-wazir-photo.jpg"
                        alt="Ghazi Wazir, CEO of Bab Al-Khaleej and Back for Brand LLC"
                        width={400}
                        height={500}
                        fetchPriority="high"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="w-full h-auto aspect-[4/5] object-cover transition-transform duration-500 hover:scale-[1.015]"
                      />
                      <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0f172a] via-[#0f172a]/70 to-transparent pointer-events-none" />
                    </div>
                    <div className="px-6 pb-6 pt-2 bg-[#0f172a]">
                      <div className="flex items-center justify-between gap-2">
                        <div className="font-heading font-bold text-2xl text-[#e2c06d]">Ghazi Wazir</div>
                        <span className="text-[11px] font-semibold uppercase tracking-widest text-[#e2c06d]">
                          CEO &middot; Manama
                        </span>
                      </div>
                      <p className="text-xs text-[#e2e8f0] mt-2 leading-relaxed">
                        &ldquo;We don&rsquo;t offer generic templates or bureaucratic promises. We deliver structured execution for entrepreneurs setting up in Bahrain and scaling worldwide.&rdquo;
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Trust & Authority Strip */}
        <section className="border-y border-[#e2e8f0] dark:border-[#1e293b] bg-[#f8fafc] dark:bg-[#0b1220] py-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
              <div className="flex flex-col items-center gap-1.5">
                <Building2 className="w-5 h-5 text-[#8c6d1f] dark:text-[#e2c06d]" />
                <span className="text-xs font-bold text-[#0f172a] dark:text-[#f8fafc] uppercase tracking-wider">Bahrain MOIC & Sijilat</span>
                <span className="text-[11px] text-[#475569] dark:text-[#cbd5e1]">Commercial Registration (CR)</span>
              </div>
              <div className="flex flex-col items-center gap-1.5">
                <ShieldCheck className="w-5 h-5 text-[#8c6d1f] dark:text-[#e2c06d]" />
                <span className="text-xs font-bold text-[#0f172a] dark:text-[#f8fafc] uppercase tracking-wider">LMRA & NPRA Bahrain</span>
                <span className="text-[11px] text-[#475569] dark:text-[#cbd5e1]">Investor & Worker Residency</span>
              </div>
              <div className="flex flex-col items-center gap-1.5">
                <Globe className="w-5 h-5 text-[#8c6d1f] dark:text-[#e2c06d]" />
                <span className="text-xs font-bold text-[#0f172a] dark:text-[#f8fafc] uppercase tracking-wider">GEO & AEO Search</span>
                <span className="text-[11px] text-[#475569] dark:text-[#cbd5e1]">Perplexity, ChatGPT & Gemini</span>
              </div>
              <div className="flex flex-col items-center gap-1.5">
                <Cpu className="w-5 h-5 text-[#8c6d1f] dark:text-[#e2c06d]" />
                <span className="text-xs font-bold text-[#0f172a] dark:text-[#f8fafc] uppercase tracking-wider">Autonomous AI Agents</span>
                <span className="text-[11px] text-[#475569] dark:text-[#cbd5e1]">Back for Brand Technology</span>
              </div>
            </div>
          </div>
        </section>


        {/* Answer-First Hub Router & Dual Executive Structure */}
        <section className="py-16 sm:py-20 bg-[#f8fafc] dark:bg-[#0b1220]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="card-luxury p-6 sm:p-8 mb-14 border-t-2 border-t-[#0f172a] dark:border-t-[#e2c06d] space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-[#8c6d1f] dark:text-[#e2c06d]">
                  Answer-First Executive Summary
                </span>
                <div className="flex flex-wrap items-center gap-4 text-xs font-semibold">
                  <Link to="/companies" className="text-[#8c6d1f] dark:text-[#e2c06d] hover:underline">Companies Overview &rarr;</Link>
                  <Link to="/start" className="text-[#0f172a] dark:text-[#f8fafc] hover:text-[#8c6d1f] dark:hover:text-[#e2c06d]">Choose Your Path &rarr;</Link>
                  <Link to="/blog" className="text-[#0f172a] dark:text-[#f8fafc] hover:text-[#8c6d1f] dark:hover:text-[#e2c06d]">Read All 10 Guides &amp; 100 Topics &rarr;</Link>
                </div>
              </div>
              <p className="text-sm sm:text-base text-[#0f172a] dark:text-[#f8fafc] leading-relaxed">
                <strong>What does Ghazi Wazir do?</strong> Based at The Collective Hub in Yateem Center, Manama, Bahrain (+973 3439 8754), Ghazi Wazir serves as CEO of two distinct organizations: <strong>Bab Al-Khaleej</strong> (a Bahrain business setup and document clearance consultancy) and <strong>Back for Brand LLC</strong> (a Florida-registered digital marketing, GEO/AEO, and AI automation agency).
              </p>
              <p className="text-xs text-[#475569] dark:text-[#cbd5e1] leading-relaxed">
                <strong>Compliance Notice:</strong> Neither consultancy is a Bahrain government body or law firm. Any summary of Bahrain commercial law, 100% foreign ownership eligibility, fees, or visa timelines must be verified directly &mdash;{' '}
                <strong>
                  VERIFY against official source (
                  <a href="https://www.sijilat.bh" target="_blank" rel="noopener noreferrer" className="text-[#8c6d1f] dark:text-[#e2c06d] hover:underline">Sijilat</a>,{' '}
                  <a href="https://www.moic.gov.bh" target="_blank" rel="noopener noreferrer" className="text-[#8c6d1f] dark:text-[#e2c06d] hover:underline">MOIC</a>,{' '}
                  <a href="https://www.npra.gov.bh" target="_blank" rel="noopener noreferrer" className="text-[#8c6d1f] dark:text-[#e2c06d] hover:underline">NPRA</a>,{' '}
                  <a href="https://www.lmra.gov.bh" target="_blank" rel="noopener noreferrer" className="text-[#8c6d1f] dark:text-[#e2c06d] hover:underline">LMRA</a>)
                </strong>.
              </p>
            </div>

            <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
              <div className="tag inline-block">Two Specialized Spokes · One Standard</div>
              <h2 className="font-heading font-bold text-3xl sm:text-4xl text-[#0f172a] dark:text-[#f8fafc] tracking-tight">
                Bab Al-Khaleej (Bahrain) &amp; <span className="text-gold-gradient">Back for Brand LLC (Global)</span>
              </h2>
              <p className="text-sm sm:text-base text-[#475569] dark:text-[#cbd5e1]">
                Start with on-ground corporate registration and residency coordination in Manama, or work directly with our US agency on search visibility and AI lead capture.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Bab Al-Khaleej Card */}
              <div className="card-luxury p-8 flex flex-col justify-between border-t-2 border-t-[#0f172a] dark:border-t-[#e2c06d]">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#8c6d1f] dark:text-[#e2c06d]">Bahrain On-Ground Entity</span>
                    <span className="text-xs text-[#475569] dark:text-[#cbd5e1]">Manama, Bahrain</span>
                  </div>
                  <h3 className="font-heading font-bold text-2xl text-[#0f172a] dark:text-[#f8fafc]">
                    Bab Al-Khaleej
                  </h3>
                  <p className="text-xs text-[#475569] dark:text-[#cbd5e1] leading-relaxed">
                    Your complete operational bridge into the Kingdom of Bahrain. We navigate local ministries, commercial lease requirements, shareholder resolutions, and document clearing so you launch without administrative friction.
                  </p>

                  <ul className="space-y-2.5 pt-2 text-xs text-[#0f172a] dark:text-[#f8fafc]">
                    <li className="flex items-center gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#8c6d1f] dark:text-[#e2c06d] flex-none" />
                      <span>Commercial Registration (CR) through Sijilat portal</span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#8c6d1f] dark:text-[#e2c06d] flex-none" />
                      <span>Investor Visas (self-sponsorship) & LMRA Worker permits</span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#8c6d1f] dark:text-[#e2c06d] flex-none" />
                      <span>Document clearance, embassy attestation, and tracking</span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#8c6d1f] dark:text-[#e2c06d] flex-none" />
                      <span>Ongoing corporate secretarial and annual compliance</span>
                    </li>
                  </ul>
                </div>

                <div className="pt-8 mt-6 border-t border-[#e2e8f0] dark:border-[#1e293b] flex items-center justify-between">
                  <Link
                    to="/services/business-registration"
                    className="text-xs font-bold text-[#8c6d1f] dark:text-[#e2c06d] hover:underline flex items-center gap-1.5"
                  >
                    <span>Explore Bahrain Services</span>
                    <ChevronRight className="w-4 h-4" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => openInquiry('Bab Al-Khaleej Consultation')}
                    className="px-4 py-2 rounded-lg border border-[#cbd5e1] dark:border-[#334155] text-xs font-semibold text-[#0f172a] dark:text-[#f8fafc] hover:border-[#0f172a] dark:hover:border-[#e2c06d] transition-colors"
                  >
                    Request CR Quote
                  </button>
                </div>
              </div>

              {/* Back for Brand LLC Card */}
              <div className="card-luxury p-8 flex flex-col justify-between border-t-2 border-t-[#8c6d1f]">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#8c6d1f] dark:text-[#e2c06d]">Global Tech & AI Entity</span>
                    <span className="text-xs text-[#475569] dark:text-[#cbd5e1]">Florida, United States</span>
                  </div>
                  <h3 className="font-heading font-bold text-2xl text-[#0f172a] dark:text-[#f8fafc]">
                    Back for Brand LLC
                  </h3>
                  <p className="text-xs text-[#475569] dark:text-[#cbd5e1] leading-relaxed">
                    Pioneering Generative Engine Optimization (GEO), Answer Engine Optimization (AEO), and autonomous AI agent architectures. We position modern brands inside ChatGPT, Gemini, Perplexity, and high-converting sales funnels.
                  </p>

                  <ul className="space-y-2.5 pt-2 text-xs text-[#0f172a] dark:text-[#f8fafc]">
                    <li className="flex items-center gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#64748b] dark:text-[#94a3b8] flex-none" />
                      <span>GEO & AEO (AI search engine visibility & citation dominance)</span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#64748b] dark:text-[#94a3b8] flex-none" />
                      <span>Autonomous AI Sales Agents & Unified Customer Inboxes</span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#64748b] dark:text-[#94a3b8] flex-none" />
                      <span>Modern digital marketing, organic search & programmatic SEO</span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#64748b] dark:text-[#94a3b8] flex-none" />
                      <span>High-converting VSL sales funnels & conversion rate optimization</span>
                    </li>
                  </ul>
                </div>

                <div className="pt-8 mt-6 border-t border-[#e2e8f0] dark:border-[#1e293b] flex items-center justify-between">
                  <Link
                    to="/services/geo-aeo"
                    className="text-xs font-bold text-[#8c6d1f] dark:text-[#e2c06d] hover:underline flex items-center gap-1.5"
                  >
                    <span>Explore Technology Services</span>
                    <ChevronRight className="w-4 h-4" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => openInquiry('Back for Brand Tech Consultation')}
                    className="px-4 py-2 rounded-lg border border-[#cbd5e1] dark:border-[#334155] text-xs font-semibold text-[#0f172a] dark:text-[#f8fafc] hover:border-[#0f172a] dark:hover:border-[#e2c06d] transition-colors"
                  >
                    Request Tech Quote
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 11 Core Services Overview */}
        <section className="py-20 bg-[#f8fafc] dark:bg-[#0b1220] border-t border-[#e2e8f0] dark:border-[#1e293b]" id="services">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
              <div>
                <div className="tag inline-block mb-2">Corporate & Digital Solutions</div>
                <h2 className="font-heading font-bold text-3xl text-[#0f172a] dark:text-[#f8fafc] tracking-tight">
                  Complete Suite of 11 Services
                </h2>
              </div>
              <Link
                to="/packages"
                className="text-xs font-bold text-[#8c6d1f] dark:text-[#e2c06d] hover:underline flex items-center gap-1"
              >
                <span>View Full Packages & Pricing Structure &rarr;</span>
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Service 1 */}
              <div className="card-luxury p-6 flex flex-col justify-between">
                <div>
                  <div className="w-10 h-10 rounded-xl bg-[#f1f5f9] dark:bg-[#1e293b] border border-[#e2e8f0] dark:border-[#1e293b] flex items-center justify-center mb-4 text-[#8c6d1f] dark:text-[#e2c06d]">
                    <Building2 className="w-5 h-5" />
                  </div>
                  <h3 className="font-heading font-bold text-lg text-[#0f172a] dark:text-[#f8fafc] mb-1">
                    Business Registration
                  </h3>
                  <p className="text-xs text-[#475569] dark:text-[#cbd5e1] leading-relaxed mb-4">
                    End-to-end Commercial Registration (CR) setup in Bahrain for foreign and domestic founders with 100% ownership options.
                  </p>
                </div>
                <div className="flex items-center justify-between pt-4 border-t border-[#e2e8f0] dark:border-[#1e293b] text-xs">
                  <Link to="/services/business-registration" className="font-semibold text-[#8c6d1f] dark:text-[#e2c06d] hover:underline">
                    View Details &rarr;
                  </Link>
                  <Link to="/funnels/business-registration" className="text-[11px] text-[#475569] dark:text-[#cbd5e1] hover:text-[#0f172a] dark:hover:text-white">
                    VSL Funnel
                  </Link>
                </div>
              </div>

              {/* Service 2 */}
              <div className="card-luxury p-6 flex flex-col justify-between">
                <div>
                  <div className="w-10 h-10 rounded-xl bg-[#f1f5f9] dark:bg-[#1e293b] border border-[#e2e8f0] dark:border-[#1e293b] flex items-center justify-center mb-4 text-[#8c6d1f] dark:text-[#e2c06d]">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <h3 className="font-heading font-bold text-lg text-[#0f172a] dark:text-[#f8fafc] mb-1">
                    Investor & Partner Visa
                  </h3>
                  <p className="text-xs text-[#475569] dark:text-[#cbd5e1] leading-relaxed mb-4">
                    Residency permits linked directly to your corporate ownership in Bahrain, enabling multi-entry and regional travel.
                  </p>
                </div>
                <div className="flex items-center justify-between pt-4 border-t border-[#e2e8f0] dark:border-[#1e293b] text-xs">
                  <Link to="/services/investor-visa" className="font-semibold text-[#8c6d1f] dark:text-[#e2c06d] hover:underline">
                    View Details &rarr;
                  </Link>
                  <Link to="/funnels/investor-visa" className="text-[11px] text-[#475569] dark:text-[#cbd5e1] hover:text-[#0f172a] dark:hover:text-white">
                    VSL Funnel
                  </Link>
                </div>
              </div>

              {/* Service 3 */}
              <div className="card-luxury p-6 flex flex-col justify-between">
                <div>
                  <div className="w-10 h-10 rounded-xl bg-[#f1f5f9] dark:bg-[#1e293b] border border-[#e2e8f0] dark:border-[#1e293b] flex items-center justify-center mb-4 text-[#8c6d1f] dark:text-[#e2c06d]">
                    <FileCheck className="w-5 h-5" />
                  </div>
                  <h3 className="font-heading font-bold text-lg text-[#0f172a] dark:text-[#f8fafc] mb-1">
                    Worker Visas & LMRA
                  </h3>
                  <p className="text-xs text-[#475569] dark:text-[#cbd5e1] leading-relaxed mb-4">
                    Labour Market Regulatory Authority quota applications, work permits, and biometric residency coordination.
                  </p>
                </div>
                <div className="flex items-center justify-between pt-4 border-t border-[#e2e8f0] dark:border-[#1e293b] text-xs">
                  <Link to="/services/worker-visa" className="font-semibold text-[#8c6d1f] dark:text-[#e2c06d] hover:underline">
                    View Details &rarr;
                  </Link>
                  <Link to="/funnels/worker-visa" className="text-[11px] text-[#475569] dark:text-[#cbd5e1] hover:text-[#0f172a] dark:hover:text-white">
                    VSL Funnel
                  </Link>
                </div>
              </div>

              {/* Service 4 */}
              <div className="card-luxury p-6 flex flex-col justify-between">
                <div>
                  <div className="w-10 h-10 rounded-xl bg-[#f1f5f9] dark:bg-[#1e293b] border border-[#e2e8f0] dark:border-[#1e293b] flex items-center justify-center mb-4 text-[#8c6d1f] dark:text-[#e2c06d]">
                    <Layers className="w-5 h-5" />
                  </div>
                  <h3 className="font-heading font-bold text-lg text-[#0f172a] dark:text-[#f8fafc] mb-1">
                    Document Consultancy
                  </h3>
                  <p className="text-xs text-[#475569] dark:text-[#cbd5e1] leading-relaxed mb-4">
                    Expert translation, MOFA & embassy attestation, corporate resolution structuring, and legal packet validation.
                  </p>
                </div>
                <div className="flex items-center justify-between pt-4 border-t border-[#e2e8f0] dark:border-[#1e293b] text-xs">
                  <Link to="/services/document-consultancy" className="font-semibold text-[#8c6d1f] dark:text-[#e2c06d] hover:underline">
                    View Details &rarr;
                  </Link>
                  <Link to="/funnels/document-consultancy" className="text-[11px] text-[#475569] dark:text-[#cbd5e1] hover:text-[#0f172a] dark:hover:text-white">
                    VSL Funnel
                  </Link>
                </div>
              </div>

              {/* Service 5 */}
              <div className="card-luxury p-6 flex flex-col justify-between">
                <div>
                  <div className="w-10 h-10 rounded-xl bg-[#f1f5f9] dark:bg-[#1e293b] border border-[#e2e8f0] dark:border-[#1e293b] flex items-center justify-center mb-4 text-[#8c6d1f] dark:text-[#e2c06d]">
                    <Clock className="w-5 h-5" />
                  </div>
                  <h3 className="font-heading font-bold text-lg text-[#0f172a] dark:text-[#f8fafc] mb-1">
                    Application Tracking
                  </h3>
                  <p className="text-xs text-[#475569] dark:text-[#cbd5e1] leading-relaxed mb-4">
                    Active case tracking across ministry queues with proactive resolution of clearance queries or delays.
                  </p>
                </div>
                <div className="flex items-center justify-between pt-4 border-t border-[#e2e8f0] dark:border-[#1e293b] text-xs">
                  <Link to="/services/application-tracking" className="font-semibold text-[#8c6d1f] dark:text-[#e2c06d] hover:underline">
                    View Details &rarr;
                  </Link>
                  <Link to="/funnels/application-tracking" className="text-[11px] text-[#475569] dark:text-[#cbd5e1] hover:text-[#0f172a] dark:hover:text-white">
                    VSL Funnel
                  </Link>
                </div>
              </div>

              {/* Service 6 */}
              <div className="card-luxury p-6 flex flex-col justify-between">
                <div>
                  <div className="w-10 h-10 rounded-xl bg-[#f1f5f9] dark:bg-[#1e293b] border border-[#e2e8f0] dark:border-[#1e293b] flex items-center justify-center mb-4 text-[#8c6d1f] dark:text-[#e2c06d]">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <h3 className="font-heading font-bold text-lg text-[#0f172a] dark:text-[#f8fafc] mb-1">
                    Ongoing Corporate Support
                  </h3>
                  <p className="text-xs text-[#475569] dark:text-[#cbd5e1] leading-relaxed mb-4">
                    Annual CR renewals, audit filing reminders, bank account maintenance, and regulatory compliance advisory.
                  </p>
                </div>
                <div className="flex items-center justify-between pt-4 border-t border-[#e2e8f0] dark:border-[#1e293b] text-xs">
                  <Link to="/services/ongoing-support" className="font-semibold text-[#8c6d1f] dark:text-[#e2c06d] hover:underline">
                    View Details &rarr;
                  </Link>
                  <Link to="/funnels/ongoing-support" className="text-[11px] text-[#475569] dark:text-[#cbd5e1] hover:text-[#0f172a] dark:hover:text-white">
                    VSL Funnel
                  </Link>
                </div>
              </div>

              {/* Service 7 */}
              <div className="card-luxury p-6 flex flex-col justify-between">
                <div>
                  <div className="w-10 h-10 rounded-xl bg-[#f1f5f9] dark:bg-[#1e293b] border border-[#e2e8f0] dark:border-[#1e293b] flex items-center justify-center mb-4 text-[#8c6d1f] dark:text-[#e2c06d]">
                    <Globe className="w-5 h-5" />
                  </div>
                  <h3 className="font-heading font-bold text-lg text-[#0f172a] dark:text-[#f8fafc] mb-1">
                    GEO & AEO Optimization
                  </h3>
                  <p className="text-xs text-[#475569] dark:text-[#cbd5e1] leading-relaxed mb-4">
                    Position your brand inside modern Generative Engine answer boxes like ChatGPT, Perplexity, and Google Gemini.
                  </p>
                </div>
                <div className="flex items-center justify-between pt-4 border-t border-[#e2e8f0] dark:border-[#1e293b] text-xs">
                  <Link to="/services/geo-aeo" className="font-semibold text-[#8c6d1f] dark:text-[#e2c06d] hover:underline">
                    View Details &rarr;
                  </Link>
                  <Link to="/funnels/geo-aeo" className="text-[11px] text-[#475569] dark:text-[#cbd5e1] hover:text-[#0f172a] dark:hover:text-white">
                    VSL Funnel
                  </Link>
                </div>
              </div>

              {/* Service 8 */}
              <div className="card-luxury p-6 flex flex-col justify-between">
                <div>
                  <div className="w-10 h-10 rounded-xl bg-[#f1f5f9] dark:bg-[#1e293b] border border-[#e2e8f0] dark:border-[#1e293b] flex items-center justify-center mb-4 text-[#8c6d1f] dark:text-[#e2c06d]">
                    <TrendingUp className="w-5 h-5" />
                  </div>
                  <h3 className="font-heading font-bold text-lg text-[#0f172a] dark:text-[#f8fafc] mb-1">
                    Organic & Technical SEO
                  </h3>
                  <p className="text-xs text-[#475569] dark:text-[#cbd5e1] leading-relaxed mb-4">
                    High-authority technical architecture, topical authority maps, and programmatic search growth.
                  </p>
                </div>
                <div className="flex items-center justify-between pt-4 border-t border-[#e2e8f0] dark:border-[#1e293b] text-xs">
                  <Link to="/services/seo" className="font-semibold text-[#8c6d1f] dark:text-[#e2c06d] hover:underline">
                    View Details &rarr;
                  </Link>
                  <Link to="/funnels/seo" className="text-[11px] text-[#475569] dark:text-[#cbd5e1] hover:text-[#0f172a] dark:hover:text-white">
                    VSL Funnel
                  </Link>
                </div>
              </div>

              {/* Service 9 */}
              <div className="card-luxury p-6 flex flex-col justify-between">
                <div>
                  <div className="w-10 h-10 rounded-xl bg-[#f1f5f9] dark:bg-[#1e293b] border border-[#e2e8f0] dark:border-[#1e293b] flex items-center justify-center mb-4 text-[#8c6d1f] dark:text-[#e2c06d]">
                    <Cpu className="w-5 h-5" />
                  </div>
                  <h3 className="font-heading font-bold text-lg text-[#0f172a] dark:text-[#f8fafc] mb-1">
                    Autonomous AI Sales Agents
                  </h3>
                  <p className="text-xs text-[#475569] dark:text-[#cbd5e1] leading-relaxed mb-4">
                    Deploy 24/7 AI sales agents trained strictly on approved corporate knowledge with prompt injection security.
                  </p>
                </div>
                <div className="flex items-center justify-between pt-4 border-t border-[#e2e8f0] dark:border-[#1e293b] text-xs">
                  <Link to="/services/ai-agents" className="font-semibold text-[#8c6d1f] dark:text-[#e2c06d] hover:underline">
                    View Details &rarr;
                  </Link>
                  <Link to="/funnels/ai-agents" className="text-[11px] text-[#475569] dark:text-[#cbd5e1] hover:text-[#0f172a] dark:hover:text-white">
                    VSL Funnel
                  </Link>
                </div>
              </div>

              {/* Service 10 */}
              <div className="card-luxury p-6 flex flex-col justify-between">
                <div>
                  <div className="w-10 h-10 rounded-xl bg-[#f1f5f9] dark:bg-[#1e293b] border border-[#e2e8f0] dark:border-[#1e293b] flex items-center justify-center mb-4 text-[#8c6d1f] dark:text-[#e2c06d]">
                    <Layers className="w-5 h-5" />
                  </div>
                  <h3 className="font-heading font-bold text-lg text-[#0f172a] dark:text-[#f8fafc] mb-1">
                    Automation & CRM Engines
                  </h3>
                  <p className="text-xs text-[#475569] dark:text-[#cbd5e1] leading-relaxed mb-4">
                    Unified inboxes, lead qualification pipelines, calendar sync, and automated follow-ups.
                  </p>
                </div>
                <div className="flex items-center justify-between pt-4 border-t border-[#e2e8f0] dark:border-[#1e293b] text-xs">
                  <Link to="/services/automation" className="font-semibold text-[#8c6d1f] dark:text-[#e2c06d] hover:underline">
                    View Details &rarr;
                  </Link>
                  <Link to="/funnels/automation" className="text-[11px] text-[#475569] dark:text-[#cbd5e1] hover:text-[#0f172a] dark:hover:text-white">
                    VSL Funnel
                  </Link>
                </div>
              </div>

              {/* Service 11 */}
              <div className="card-luxury p-6 flex flex-col justify-between">
                <div>
                  <div className="w-10 h-10 rounded-xl bg-[#f1f5f9] dark:bg-[#1e293b] border border-[#e2e8f0] dark:border-[#1e293b] flex items-center justify-center mb-4 text-[#8c6d1f] dark:text-[#e2c06d]">
                    <TrendingUp className="w-5 h-5" />
                  </div>
                  <h3 className="font-heading font-bold text-lg text-[#0f172a] dark:text-[#f8fafc] mb-1">
                    Digital Performance Marketing &amp; VSL Funnels
                  </h3>
                  <p className="text-xs text-[#475569] dark:text-[#cbd5e1] leading-relaxed mb-4">
                    Google Ads, paid social acquisition, server-side attribution, and direct-response VSL consultation funnels.
                  </p>
                </div>
                <div className="flex items-center justify-between pt-4 border-t border-[#e2e8f0] dark:border-[#1e293b] text-xs">
                  <Link to="/services/digital-marketing" className="font-semibold text-[#8c6d1f] dark:text-[#e2c06d] hover:underline">
                    View Details &rarr;
                  </Link>
                  <Link to="/funnels/digital-marketing" className="text-[11px] text-[#475569] dark:text-[#cbd5e1] hover:text-[#0f172a] dark:hover:text-white">
                    VSL Funnel
                  </Link>
                </div>
              </div>

              {/* Advisory Callout Card */}
              <div className="card-luxury p-6 flex flex-col justify-between border-gold-glow bg-gradient-to-br from-white to-[#f8fafc] dark:from-[#0f172a] dark:to-[#131d33]">
                <div>
                  <div className="w-10 h-10 rounded-xl bg-[#f1f5f9] dark:bg-[#1e293b] border border-[#e2e8f0] dark:border-[#1e293b] flex items-center justify-center mb-4 text-[#8c6d1f] dark:text-[#e2c06d]">
                    <Calendar className="w-5 h-5" />
                  </div>
                  <h3 className="font-heading font-bold text-lg text-[#0f172a] dark:text-[#f8fafc] mb-1">
                    Executive Scoping Consultation
                  </h3>
                  <p className="text-xs text-[#475569] dark:text-[#cbd5e1] leading-relaxed mb-4">
                    Need help matching your Bahrain ISIC4 activities, visa eligibility, or AI search roadmap? Book a tailored review.
                  </p>
                </div>
                <div className="flex items-center justify-between pt-4 border-t border-[#e2e8f0] dark:border-[#1e293b] text-xs">
                  <Link to="/book" className="font-semibold text-[#8c6d1f] dark:text-[#e2c06d] hover:underline">
                    Book Session &rarr;
                  </Link>
                  <Link to="/start" className="text-[11px] text-[#475569] dark:text-[#cbd5e1] hover:text-[#0f172a] dark:hover:text-white">
                    Start Here
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3-Step Methodology Section */}
        <section className="py-20 bg-[#f8fafc] dark:bg-[#0b1220]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
              <div className="tag inline-block">Methodology</div>
              <h2 className="font-heading font-bold text-3xl text-[#0f172a] dark:text-[#f8fafc] tracking-tight">
                How We Execute: The 3-Step Path
              </h2>
              <p className="text-sm text-[#475569] dark:text-[#cbd5e1]">
                Predictable, audited, and transparent corporate execution from initial scoping to operational launch.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="card-luxury p-8 relative">
                <span className="font-heading font-bold text-5xl text-[#0f172a]/10 dark:text-[#f8fafc]/10 absolute top-4 right-6">01</span>
                <h3 className="font-heading font-bold text-xl text-[#0f172a] dark:text-[#f8fafc] mb-2">Strategy & Scoping</h3>
                <p className="text-xs text-[#475569] dark:text-[#cbd5e1] leading-relaxed">
                  We review your business activities, shareholder residency plans, and commercial objectives. We determine the exact Bahrain activity codes or digital infrastructure needed.
                </p>
              </div>

              <div className="card-luxury p-8 relative">
                <span className="font-heading font-bold text-5xl text-[#0f172a]/10 dark:text-[#f8fafc]/10 absolute top-4 right-6">02</span>
                <h3 className="font-heading font-bold text-xl text-[#0f172a] dark:text-[#f8fafc] mb-2">Filing & Clearance</h3>
                <p className="text-xs text-[#475569] dark:text-[#cbd5e1] leading-relaxed">
                  We handle the bureaucratic heavy lifting: drafting memorandum of association, submitting Sijilat filings, clearing LMRA approvals, or deploying AI search entities.
                </p>
              </div>

              <div className="card-luxury p-8 relative">
                <span className="font-heading font-bold text-5xl text-[#0f172a]/10 dark:text-[#f8fafc]/10 absolute top-4 right-6">03</span>
                <h3 className="font-heading font-bold text-xl text-[#0f172a] dark:text-[#f8fafc] mb-2">Launch & Scale</h3>
                <p className="text-xs text-[#475569] dark:text-[#cbd5e1] leading-relaxed">
                  Complete MOIC Commercial Registration issuance, support NPRA/LMRA residency filing and corporate bank KYC applications, and deploy performance marketing &amp; AI funnels.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Executive Blog & Authority Insights (Business & Technology Consultant in Bahrain) */}
        <section id="blog-authority" className="py-20 bg-[#f8fafc] dark:bg-[#0b1220] border-t border-[#e2e8f0] dark:border-[#1e293b]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="space-y-2 max-w-3xl">
                <div className="tag inline-block">CEO Executive Blog &middot; 10 Guides &middot; 100 Keywords</div>
                <h2 className="font-heading font-bold text-3xl text-[#0f172a] dark:text-[#f8fafc] tracking-tight">
                  Bahrain Business &amp; Technology Consultant Insights
                </h2>
                <p className="text-xs sm:text-sm text-[#475569] dark:text-[#cbd5e1]">
                  Authoritative executive briefings by CEO Ghazi Ur Rehman covering Sijilat CR, 100% foreign ownership, Golden Visas, AI automation, GEO, AEO, and technical SEO — anchored to primary official sources.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <Link
                  to="/blog#keywords-100"
                  className="px-4 py-2.5 rounded-xl bg-white dark:bg-[#0f172a] border border-[#cbd5e1] dark:border-[#334155] text-xs font-bold text-[#0f172a] dark:text-[#f8fafc] hover:border-[#b48a32] transition-colors"
                >
                  Explore 100 Keywords &rarr;
                </Link>
                <Link to="/blog" className="btn-gold px-4 py-2.5 rounded-xl text-xs font-bold text-white dark:text-[#070b14]">
                  View All 10 Guides &rarr;
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <article className="card-luxury p-6 flex flex-col justify-between group">
                <div className="space-y-3">
                  <span className="text-[11px] font-bold text-[#8c6d1f] dark:text-[#e2c06d] uppercase tracking-wider block">
                    Business Consultant &middot; Manama
                  </span>
                  <Link to="/blog/bahrain-business-consultant-guide" className="block space-y-2">
                    <h3 className="font-heading font-bold text-lg text-[#0f172a] dark:text-[#f8fafc] group-hover:text-[#8c6d1f] dark:group-hover:text-[#e2c06d] transition-colors">
                      Business Consultant in Bahrain: Sijilat CR, VAT &amp; GCC Structuring
                    </h3>
                    <p className="text-xs text-[#475569] dark:text-[#cbd5e1] leading-relaxed">
                      WLL vs SPC formation, ISIC4 licensing, banking KYC, Tamkeen support, and NBR VAT planning. VERIFY rules on official portals.
                    </p>
                  </Link>
                  <h4 className="text-[11px] font-semibold text-[#475569] dark:text-[#cbd5e1]">
                    Sources:{' '}
                    <a href="https://www.sijilat.bh" target="_blank" rel="noopener noreferrer" className="text-[#8c6d1f] dark:text-[#e2c06d] hover:underline">Sijilat</a> &middot;{' '}
                    <a href="https://www.moic.gov.bh" target="_blank" rel="noopener noreferrer" className="text-[#8c6d1f] dark:text-[#e2c06d] hover:underline">MOIC</a> &middot;{' '}
                    <a href="https://www.nbr.gov.bh" target="_blank" rel="noopener noreferrer" className="text-[#8c6d1f] dark:text-[#e2c06d] hover:underline">NBR</a>
                  </h4>
                </div>
                <Link to="/blog/bahrain-business-consultant-guide" className="mt-4 text-xs font-semibold text-[#8c6d1f] dark:text-[#e2c06d] flex items-center gap-1">
                  <span>Read Executive Guide</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </article>

              <article className="card-luxury p-6 flex flex-col justify-between group">
                <div className="space-y-3">
                  <span className="text-[11px] font-bold text-[#8c6d1f] dark:text-[#e2c06d] uppercase tracking-wider block">
                    Technology &amp; AI Consultant
                  </span>
                  <Link to="/blog/bahrain-technology-ai-consultant" className="block space-y-2">
                    <h3 className="font-heading font-bold text-lg text-[#0f172a] dark:text-[#f8fafc] group-hover:text-[#8c6d1f] dark:group-hover:text-[#e2c06d] transition-colors">
                      Technology &amp; AI Consultant in Bahrain: CRM &amp; Guardrailed AI
                    </h3>
                    <p className="text-xs text-[#475569] dark:text-[#cbd5e1] leading-relaxed">
                      Enterprise automation, WhatsApp CRM workflows, trilingual AI agents, server-side proxy security, and FinTech stack architecture.
                    </p>
                  </Link>
                  <h4 className="text-[11px] font-semibold text-[#475569] dark:text-[#cbd5e1]">
                    Sources:{' '}
                    <a href="https://www.nist.gov/itl/ai-risk-management-framework" target="_blank" rel="noopener noreferrer" className="text-[#8c6d1f] dark:text-[#e2c06d] hover:underline">NIST AI RMF</a> &middot;{' '}
                    <a href="https://www.bahrainedb.com" target="_blank" rel="noopener noreferrer" className="text-[#8c6d1f] dark:text-[#e2c06d] hover:underline">Bahrain EDB</a>
                  </h4>
                </div>
                <Link to="/blog/bahrain-technology-ai-consultant" className="mt-4 text-xs font-semibold text-[#8c6d1f] dark:text-[#e2c06d] flex items-center gap-1">
                  <span>Read Tech Playbook</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </article>

              <article className="card-luxury p-6 flex flex-col justify-between group">
                <div className="space-y-3">
                  <span className="text-[11px] font-bold text-[#8c6d1f] dark:text-[#e2c06d] uppercase tracking-wider block">
                    SEO, AEO, GEO &amp; Speed
                  </span>
                  <Link to="/blog/technical-seo-aeo-geo-speed-architecture" className="block space-y-2">
                    <h3 className="font-heading font-bold text-lg text-[#0f172a] dark:text-[#f8fafc] group-hover:text-[#8c6d1f] dark:group-hover:text-[#e2c06d] transition-colors">
                      High-Speed SEO, AEO &amp; GEO: Core Web Vitals &amp; Schema Playbook
                    </h3>
                    <p className="text-xs text-[#475569] dark:text-[#cbd5e1] leading-relaxed">
                      Strict H1–H4 hierarchy, zero render-blocking CSS, Schema.org Person/Article graphs, and LLMs.txt crawler readiness.
                    </p>
                  </Link>
                  <h4 className="text-[11px] font-semibold text-[#475569] dark:text-[#cbd5e1]">
                    Sources:{' '}
                    <a href="https://schema.org" target="_blank" rel="noopener noreferrer" className="text-[#8c6d1f] dark:text-[#e2c06d] hover:underline">Schema.org</a> &middot;{' '}
                    <a href="https://developers.google.com/search" target="_blank" rel="noopener noreferrer" className="text-[#8c6d1f] dark:text-[#e2c06d] hover:underline">Google Search</a> &middot;{' '}
                    <a href="https://web.dev/explore/fast" target="_blank" rel="noopener noreferrer" className="text-[#8c6d1f] dark:text-[#e2c06d] hover:underline">web.dev</a>
                  </h4>
                </div>
                <Link to="/blog/technical-seo-aeo-geo-speed-architecture" className="mt-4 text-xs font-semibold text-[#8c6d1f] dark:text-[#e2c06d] flex items-center gap-1">
                  <span>Read Architecture Guide</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </article>

              <Link to="/blog/register-company-bahrain" className="card-luxury p-6 block group">
                <span className="text-[11px] font-bold text-[#8c6d1f] dark:text-[#e2c06d] uppercase tracking-wider block mb-2">Bahrain Formation</span>
                <h3 className="font-heading font-bold text-lg text-[#0f172a] dark:text-[#f8fafc] group-hover:text-[#8c6d1f] transition-colors mb-2">
                  How to Register a Company in Bahrain: Complete Founder Guide
                </h3>
                <h4 className="text-[11px] font-semibold text-[#8c6d1f] dark:text-[#e2c06d] mb-1.5">
                  Sijilat CR &middot; 100% Foreign Ownership &middot; Commercial Lease
                </h4>
                <p className="text-xs text-[#475569] dark:text-[#cbd5e1] leading-relaxed">
                  Review ownership eligibility, commercial lease rules, and Sijilat filing workflows. VERIFY against official source (Sijilat, MOIC, NPRA, LMRA).
                </p>
                <div className="mt-4 text-xs font-semibold text-[#8c6d1f] dark:text-[#e2c06d] flex items-center gap-1">
                  <span>Read Guide</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </Link>

              <Link to="/blog/bahrain-golden-visa-vs-investor-visa" className="card-luxury p-6 block group">
                <span className="text-[11px] font-bold text-[#8c6d1f] dark:text-[#e2c06d] uppercase tracking-wider block mb-2">Residency &amp; Visas</span>
                <h3 className="font-heading font-bold text-lg text-[#0f172a] dark:text-[#f8fafc] group-hover:text-[#8c6d1f] transition-colors mb-2">
                  10-Year Golden Residency vs Investor Visa in Bahrain
                </h3>
                <h4 className="text-[11px] font-semibold text-[#8c6d1f] dark:text-[#e2c06d] mb-1.5">
                  NPRA Residency &middot; LMRA Quotas &middot; Family Sponsorship
                </h4>
                <p className="text-xs text-[#475569] dark:text-[#cbd5e1] leading-relaxed">
                  Compare CR shareholder residency with 10-year Golden Visa criteria, property tracks, and dependent permits.
                </p>
                <div className="mt-4 text-xs font-semibold text-[#8c6d1f] dark:text-[#e2c06d] flex items-center gap-1">
                  <span>Read Guide</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </Link>

              <Link to="/blog/what-is-geo-and-aeo" className="card-luxury p-6 block group">
                <span className="text-[11px] font-bold text-[#8c6d1f] dark:text-[#e2c06d] uppercase tracking-wider block mb-2">Generative AI Authority</span>
                <h3 className="font-heading font-bold text-lg text-[#0f172a] dark:text-[#f8fafc] group-hover:text-[#8c6d1f] transition-colors mb-2">
                  What is GEO &amp; AEO? From Search Ranks to AI Answers
                </h3>
                <h4 className="text-[11px] font-semibold text-[#8c6d1f] dark:text-[#e2c06d] mb-1.5">
                  ChatGPT &middot; Perplexity &middot; Google Gemini Citations
                </h4>
                <p className="text-xs text-[#475569] dark:text-[#cbd5e1] leading-relaxed">
                  How structured entity data, Schema.org markup, and clear factual prose help AI answer engines understand your brand.
                </p>
                <div className="mt-4 text-xs font-semibold text-[#8c6d1f] dark:text-[#e2c06d] flex items-center gap-1">
                  <span>Read Guide</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </Link>
            </div>
          </div>
        </section>

        {/* Corporate Verification, Licensing & Fee Transparency */}
        <section className="py-14 bg-white dark:bg-[#0f172a] border-t border-[#e2e8f0] dark:border-[#1e293b]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="card-luxury p-6 sm:p-8 space-y-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#e2e8f0] dark:border-[#1e293b] pb-4">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#8c6d1f] dark:text-[#e2c06d]">
                    Entity Verification &amp; Fee Transparency
                  </span>
                  <h2 className="font-heading font-bold text-2xl text-[#0f172a] dark:text-[#f8fafc] mt-1">
                    Registered Offices, Pending Credentials &amp; Statutory Disclaimers
                  </h2>
                </div>
                <Link to="/contact" className="btn-gold px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider text-white dark:text-[#070b14] whitespace-nowrap self-start">
                  Request Written Scope
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5 text-xs text-[#475569] dark:text-[#cbd5e1]">
                <div className="p-4 rounded-xl bg-[#f8fafc] dark:bg-[#0b1220] border border-[#e2e8f0] dark:border-[#1e293b] space-y-2">
                  <h3 className="font-bold text-[#0f172a] dark:text-[#f8fafc] text-sm">Bab Al-Khaleej (Bahrain)</h3>
                  <p>Office: The Collective Hub, Yateem Center, Manama, Bahrain</p>
                  <p>Phone: +973 3439 8754 &middot; WhatsApp: +973 3439 8754</p>
                  <p className="text-[#8c6d1f] dark:text-[#e2c06d]">CR Number: [OWNER TO PROVIDE: Bab Al-Khaleej CR Number]</p>
                </div>
                <div className="p-4 rounded-xl bg-[#f8fafc] dark:bg-[#0b1220] border border-[#e2e8f0] dark:border-[#1e293b] space-y-2">
                  <h3 className="font-bold text-[#0f172a] dark:text-[#f8fafc] text-sm">Back for Brand LLC (USA)</h3>
                  <p>Jurisdiction: State of Florida, United States</p>
                  <p>Role-Based Email: [OWNER TO PROVIDE: Official Public Email]</p>
                  <p className="text-[#8c6d1f] dark:text-[#e2c06d]">Registration: [OWNER TO PROVIDE: Florida Sunbiz Registration Number]</p>
                </div>
                <div className="p-4 rounded-xl bg-[#f8fafc] dark:bg-[#0b1220] border border-[#e2e8f0] dark:border-[#1e293b] space-y-2">
                  <h3 className="font-bold text-[#0f172a] dark:text-[#f8fafc] text-sm">Pricing, Case Studies &amp; Statutory Rules</h3>
                  <p>Standard Fees: [OWNER TO PROVIDE: Published Fee Ranges or Custom Written Proposal]</p>
                  <p>Client Proof: [OWNER TO PROVIDE: Verified Case Studies / Client Testimonials]</p>
                  <p className="text-[#8c6d1f] dark:text-[#e2c06d]">
                    VERIFY against official source (
                    <a href="https://www.sijilat.bh" target="_blank" rel="noopener noreferrer" className="underline">Sijilat</a>,{' '}
                    <a href="https://www.moic.gov.bh" target="_blank" rel="noopener noreferrer" className="underline">MOIC</a>,{' '}
                    <a href="https://www.npra.gov.bh" target="_blank" rel="noopener noreferrer" className="underline">NPRA</a>,{' '}
                    <a href="https://www.lmra.gov.bh" target="_blank" rel="noopener noreferrer" className="underline">LMRA</a>).
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Link Banner to Separate Top 20 Problems Knowledge Hub */}
        <section className="py-10 bg-[#f8fafc] dark:bg-[#0b1220] border-t border-[#e2e8f0] dark:border-[#1e293b]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#0f172a] border border-[#e2e8f0] dark:border-[#1e293b] flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="space-y-1.5 max-w-2xl">
                <div className="tag inline-block">Dedicated Knowledge Hub</div>
                <h2 className="font-heading font-bold text-2xl sm:text-3xl text-[#0f172a] dark:text-[#f8fafc] tracking-tight">
                  Top 20 Bahrain Setup, Visa, Tax &amp; AI Growth Problems Solved
                </h2>
                <p className="text-xs sm:text-sm text-[#475569] dark:text-[#cbd5e1]">
                  Explore our dedicated searchable Q&amp;A page covering Sijilat CR setup, 100% foreign ownership, NPRA investor visas, LMRA quotas, and GEO/AEO AI automation.
                </p>
              </div>
              <Link
                to="/top-20-problems"
                className="btn-gold px-6 py-3.5 rounded-xl text-xs font-bold uppercase tracking-wider text-white dark:text-[#070b14] inline-flex items-center gap-2 whitespace-nowrap self-start md:self-center"
              >
                <span>Open Top 20 Solutions</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* Executive Semantic Linking Directory & Internal Architecture Mesh */}
        <section className="py-16 bg-white dark:bg-[#0f172a] border-t border-[#e2e8f0] dark:border-[#1e293b]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-10 space-y-2">
              <div className="tag inline-block">Executive Semantic Index &amp; Architecture</div>
              <h2 className="font-heading font-bold text-2xl sm:text-3xl text-[#0f172a] dark:text-[#f8fafc]">
                Complete Advisory Services &amp; Funnel Network
              </h2>
              <p className="text-xs sm:text-sm text-[#475569] dark:text-[#cbd5e1]">
                Direct semantic navigation to all corporate formation pathways, AI marketing services, and verified statutory frameworks.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 p-6 sm:p-8 rounded-2xl bg-[#f8fafc] dark:bg-[#0b1220] border border-[#e2e8f0] dark:border-[#1e293b]">
              {/* Column 1: Bab Al-Khaleej (Bahrain) */}
              <div className="space-y-4">
                <h3 className="flex items-center gap-2 text-base font-bold text-[#8c6d1f] dark:text-[#e2c06d] pb-2 border-b border-[#e2e8f0] dark:border-[#1e293b]">
                  <Building2 className="w-4 h-4 text-[#8c6d1f] dark:text-[#e2c06d]" />
                  <span>Bab Al-Khaleej (Bahrain CR &amp; Visas)</span>
                </h3>
                <ul className="space-y-2.5 text-xs text-[#475569] dark:text-[#cbd5e1]">
                  <li>
                    <Link to="/services/business-registration" className="hover:text-[#8c6d1f] dark:hover:text-[#e2c06d] transition-colors flex items-center justify-between">
                      <span>Commercial Registration (CR) Formation</span>
                      <ChevronRight className="w-3 h-3 text-[#8c6d1f] dark:text-[#e2c06d]" />
                    </Link>
                  </li>
                  <li>
                    <Link to="/services/investor-visa" className="hover:text-[#8c6d1f] dark:hover:text-[#e2c06d] transition-colors flex items-center justify-between">
                      <span>Investor &amp; Partner Self-Sponsored Visas</span>
                      <ChevronRight className="w-3 h-3 text-[#8c6d1f] dark:text-[#e2c06d]" />
                    </Link>
                  </li>
                  <li>
                    <Link to="/services/worker-visa" className="hover:text-[#8c6d1f] dark:hover:text-[#e2c06d] transition-colors flex items-center justify-between">
                      <span>Worker Permits &amp; LMRA Workforce Quota</span>
                      <ChevronRight className="w-3 h-3 text-[#8c6d1f] dark:text-[#e2c06d]" />
                    </Link>
                  </li>
                  <li>
                    <Link to="/services/document-consultancy" className="hover:text-[#8c6d1f] dark:hover:text-[#e2c06d] transition-colors flex items-center justify-between">
                      <span>Document Clearance &amp; Notary Notarization</span>
                      <ChevronRight className="w-3 h-3 text-[#8c6d1f] dark:text-[#e2c06d]" />
                    </Link>
                  </li>
                  <li>
                    <Link to="/services/application-tracking" className="hover:text-[#8c6d1f] dark:hover:text-[#e2c06d] transition-colors flex items-center justify-between">
                      <span>Sijilat Status &amp; Real-Time Tracking</span>
                      <ChevronRight className="w-3 h-3 text-[#8c6d1f] dark:text-[#e2c06d]" />
                    </Link>
                  </li>
                  <li>
                    <Link to="/services/ongoing-support" className="hover:text-[#8c6d1f] dark:hover:text-[#e2c06d] transition-colors flex items-center justify-between">
                      <span>Annual Corporate &amp; Municipal Compliance</span>
                      <ChevronRight className="w-3 h-3 text-[#8c6d1f] dark:text-[#e2c06d]" />
                    </Link>
                  </li>
                  <li>
                    <Link to="/formation/blueprint" className="hover:text-[#8c6d1f] dark:hover:text-[#e2c06d] transition-colors flex items-center justify-between font-semibold text-[#0f172a] dark:text-[#f8fafc]">
                      <span>7-Step Bahrain Formation Blueprint</span>
                      <ChevronRight className="w-3 h-3 text-[#8c6d1f] dark:text-[#e2c06d]" />
                    </Link>
                  </li>
                  <li>
                    <Link to="/formation/offer" className="hover:text-[#8c6d1f] dark:hover:text-[#e2c06d] transition-colors flex items-center justify-between font-semibold text-[#0f172a] dark:text-[#f8fafc]">
                      <span>Done-With-You Corporate Execution Package</span>
                      <ChevronRight className="w-3 h-3 text-[#8c6d1f] dark:text-[#e2c06d]" />
                    </Link>
                  </li>
                </ul>
              </div>

              {/* Column 2: Back for Brand LLC (USA & Worldwide Tech) */}
              <div className="space-y-4">
                <h3 className="flex items-center gap-2 text-base font-bold text-[#8c6d1f] dark:text-[#e2c06d] pb-2 border-b border-[#e2e8f0] dark:border-[#1e293b]">
                  <Globe className="w-4 h-4 text-[#8c6d1f] dark:text-[#e2c06d]" />
                  <span>Back for Brand LLC (GEO, AEO &amp; AI)</span>
                </h3>
                <ul className="space-y-2.5 text-xs text-[#475569] dark:text-[#cbd5e1]">
                  <li>
                    <Link to="/services/geo-aeo" className="hover:text-[#8c6d1f] dark:hover:text-[#e2c06d] transition-colors flex items-center justify-between">
                      <span>Generative Engine Optimization (GEO)</span>
                      <ChevronRight className="w-3 h-3 text-[#8c6d1f] dark:text-[#e2c06d]" />
                    </Link>
                  </li>
                  <li>
                    <Link to="/services/geo-aeo" className="hover:text-[#8c6d1f] dark:hover:text-[#e2c06d] transition-colors flex items-center justify-between">
                      <span>Answer Engine Optimization (AEO Citations)</span>
                      <ChevronRight className="w-3 h-3 text-[#8c6d1f] dark:text-[#e2c06d]" />
                    </Link>
                  </li>
                  <li>
                    <Link to="/services/seo" className="hover:text-[#8c6d1f] dark:hover:text-[#e2c06d] transition-colors flex items-center justify-between">
                      <span>Programmatic &amp; Technical Organic SEO</span>
                      <ChevronRight className="w-3 h-3 text-[#8c6d1f] dark:text-[#e2c06d]" />
                    </Link>
                  </li>
                  <li>
                    <Link to="/services/ai-agents" className="hover:text-[#8c6d1f] dark:hover:text-[#e2c06d] transition-colors flex items-center justify-between">
                      <span>24/7 Autonomous AI Sales &amp; Voice Agents</span>
                      <ChevronRight className="w-3 h-3 text-[#8c6d1f] dark:text-[#e2c06d]" />
                    </Link>
                  </li>
                  <li>
                    <Link to="/services/automation" className="hover:text-[#8c6d1f] dark:hover:text-[#e2c06d] transition-colors flex items-center justify-between">
                      <span>CRM &amp; Workflow Business Automation</span>
                      <ChevronRight className="w-3 h-3 text-[#8c6d1f] dark:text-[#e2c06d]" />
                    </Link>
                  </li>
                  <li>
                    <Link to="/services/digital-marketing" className="hover:text-[#8c6d1f] dark:hover:text-[#e2c06d] transition-colors flex items-center justify-between">
                      <span>Digital Performance, Paid Ads &amp; VSL Funnels</span>
                      <ChevronRight className="w-3 h-3 text-[#8c6d1f] dark:text-[#e2c06d]" />
                    </Link>
                  </li>
                  <li>
                    <Link to="/funnels" className="hover:text-[#8c6d1f] dark:hover:text-[#e2c06d] transition-colors flex items-center justify-between font-semibold text-[#0f172a] dark:text-[#f8fafc]">
                      <span>11 Direct-Response VSL Funnels Hub</span>
                      <ChevronRight className="w-3 h-3 text-[#8c6d1f] dark:text-[#e2c06d]" />
                    </Link>
                  </li>
                </ul>
              </div>

              {/* Column 3: Corporate Portals, Guides & AI Crawler Corpus */}
              <div className="space-y-4">
                <h3 className="flex items-center gap-2 text-base font-bold text-[#8c6d1f] dark:text-[#e2c06d] pb-2 border-b border-[#e2e8f0] dark:border-[#1e293b]">
                  <ShieldCheck className="w-4 h-4 text-[#8c6d1f] dark:text-[#e2c06d]" />
                  <span>Authority Portals &amp; Discovery</span>
                </h3>
                <ul className="space-y-2.5 text-xs text-[#475569] dark:text-[#cbd5e1]">
                  <li>
                    <Link to="/start" className="hover:text-[#8c6d1f] dark:hover:text-[#e2c06d] transition-colors flex items-center justify-between font-semibold text-[#0f172a] dark:text-[#f8fafc]">
                      <span>Start Here Hub (/start)</span>
                      <ChevronRight className="w-3 h-3 text-[#8c6d1f] dark:text-[#e2c06d]" />
                    </Link>
                  </li>
                  <li>
                    <Link to="/companies" className="hover:text-[#8c6d1f] dark:hover:text-[#e2c06d] transition-colors flex items-center justify-between">
                      <span>Two Companies Overview (/companies)</span>
                      <ChevronRight className="w-3 h-3 text-[#8c6d1f] dark:text-[#e2c06d]" />
                    </Link>
                  </li>
                  <li>
                    <Link to="/top-20-problems" className="hover:text-[#8c6d1f] dark:hover:text-[#e2c06d] transition-colors flex items-center justify-between font-semibold text-[#0f172a] dark:text-[#f8fafc]">
                      <span>Top 20 Problems Solved (/top-20-problems)</span>
                      <ChevronRight className="w-3 h-3 text-[#8c6d1f] dark:text-[#e2c06d]" />
                    </Link>
                  </li>
                  <li>
                    <Link to="/blog" className="hover:text-[#8c6d1f] dark:hover:text-[#e2c06d] transition-colors flex items-center justify-between">
                      <span>All 10 Guides &amp; 100-Article Hub (/blog)</span>
                      <ChevronRight className="w-3 h-3 text-[#8c6d1f] dark:text-[#e2c06d]" />
                    </Link>
                  </li>
                  <li>
                    <Link to="/blog#ecosystem-backlinks" className="hover:text-[#8c6d1f] dark:hover:text-[#e2c06d] transition-colors flex items-center justify-between">
                      <span>200 Backlinks &amp; Ecosystem Portals</span>
                      <ChevronRight className="w-3 h-3 text-[#8c6d1f] dark:text-[#e2c06d]" />
                    </Link>
                  </li>
                  <li>
                    <Link to="/social" className="hover:text-[#8c6d1f] dark:hover:text-[#e2c06d] transition-colors flex items-center justify-between">
                      <span>Official Social Channels (/social)</span>
                      <ChevronRight className="w-3 h-3 text-[#8c6d1f] dark:text-[#e2c06d]" />
                    </Link>
                  </li>
                  <li>
                    <Link to="/about" className="hover:text-[#8c6d1f] dark:hover:text-[#e2c06d] transition-colors flex items-center justify-between">
                      <span>Ghazi Wazir Executive Biography</span>
                      <ChevronRight className="w-3 h-3 text-[#8c6d1f] dark:text-[#e2c06d]" />
                    </Link>
                  </li>
                  <li>
                    <Link to="/packages" className="hover:text-[#8c6d1f] dark:hover:text-[#e2c06d] transition-colors flex items-center justify-between">
                      <span>Complete Advisory &amp; Tech Packages</span>
                      <ChevronRight className="w-3 h-3 text-[#8c6d1f] dark:text-[#e2c06d]" />
                    </Link>
                  </li>
                  <li>
                    <Link to="/book" className="hover:text-[#8c6d1f] dark:hover:text-[#e2c06d] transition-colors flex items-center justify-between font-semibold text-[#8c6d1f] dark:text-[#e2c06d]">
                      <span>Calendar Consultation Reservation</span>
                      <ChevronRight className="w-3 h-3 text-[#8c6d1f] dark:text-[#e2c06d]" />
                    </Link>
                  </li>
                  <li>
                    <Link to="/contact" className="hover:text-[#8c6d1f] dark:hover:text-[#e2c06d] transition-colors flex items-center justify-between">
                      <span>Direct Executive Contact Channels</span>
                      <ChevronRight className="w-3 h-3 text-[#8c6d1f] dark:text-[#e2c06d]" />
                    </Link>
                  </li>
                  <li>
                    <Link to="/ar" className="hover:text-[#8c6d1f] dark:hover:text-[#e2c06d] transition-colors flex items-center justify-between">
                      <span>النسخة العربية (Arabic Hub /ar)</span>
                      <ChevronRight className="w-3 h-3 text-[#8c6d1f] dark:text-[#e2c06d]" />
                    </Link>
                  </li>
                  <li>
                    <a href="/llms.txt" target="_blank" rel="noreferrer" className="hover:text-[#8c6d1f] dark:hover:text-[#e2c06d] transition-colors flex items-center justify-between">
                      <span>llms.txt (AI Discovery Standard)</span>
                      <ChevronRight className="w-3 h-3 text-[#8c6d1f] dark:text-[#e2c06d]" />
                    </a>
                  </li>
                  <li>
                    <a href="/llms-full.txt" target="_blank" rel="noreferrer" className="hover:text-[#8c6d1f] dark:hover:text-[#e2c06d] transition-colors flex items-center justify-between">
                      <span>llms-full.txt (Knowledge Corpus)</span>
                      <ChevronRight className="w-3 h-3 text-[#8c6d1f] dark:text-[#e2c06d]" />
                    </a>
                  </li>
                  <li>
                    <a href="/sitemap.xml" target="_blank" rel="noreferrer" className="hover:text-[#8c6d1f] dark:hover:text-[#e2c06d] transition-colors flex items-center justify-between">
                      <span>XML Sitemap Index</span>
                      <ChevronRight className="w-3 h-3 text-[#8c6d1f] dark:text-[#e2c06d]" />
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            {/* Official Regulatory & Standards Outbound Authority Links */}
            <div className="mt-8 p-6 sm:p-8 rounded-2xl bg-[#f8fafc] dark:bg-[#0b1220] border border-[#e2e8f0] dark:border-[#1e293b] space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-[#e2e8f0] dark:border-[#1e293b]">
                <h3 className="font-heading font-bold text-lg text-[#0f172a] dark:text-[#f8fafc]">
                  Official Statutory Portals &amp; Technical Authority References
                </h3>
                <span className="text-xs text-[#475569] dark:text-[#cbd5e1]">Verified external regulatory &amp; web standards</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
                <a
                  href="https://www.sijilat.bh"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 rounded-xl bg-white dark:bg-[#0f172a] border border-[#e2e8f0] dark:border-[#1e293b] hover:border-[#cbd5e1] dark:hover:border-[#e2c06d] transition-colors space-y-1.5 block"
                >
                  <h4 className="font-bold text-[#0f172a] dark:text-[#f8fafc] flex items-center justify-between gap-2">
                    <span>Sijilat Bahrain Portal</span>
                    <ExternalLink className="w-3.5 h-3.5 text-[#8c6d1f] dark:text-[#e2c06d] flex-none" />
                  </h4>
                  <p className="text-[#475569] dark:text-[#cbd5e1]">Official commercial licensing &amp; ISIC4 registration system.</p>
                </a>

                <a
                  href="https://www.moic.gov.bh"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 rounded-xl bg-white dark:bg-[#0f172a] border border-[#e2e8f0] dark:border-[#1e293b] hover:border-[#cbd5e1] dark:hover:border-[#e2c06d] transition-colors space-y-1.5 block"
                >
                  <h4 className="font-bold text-[#0f172a] dark:text-[#f8fafc] flex items-center justify-between gap-2">
                    <span>MOIC Bahrain</span>
                    <ExternalLink className="w-3.5 h-3.5 text-[#8c6d1f] dark:text-[#e2c06d] flex-none" />
                  </h4>
                  <p className="text-[#475569] dark:text-[#cbd5e1]">Ministry of Industry &amp; Commerce corporate regulations.</p>
                </a>

                <a
                  href="https://www.lmra.gov.bh"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 rounded-xl bg-white dark:bg-[#0f172a] border border-[#e2e8f0] dark:border-[#1e293b] hover:border-[#cbd5e1] dark:hover:border-[#e2c06d] transition-colors space-y-1.5 block"
                >
                  <h4 className="font-bold text-[#0f172a] dark:text-[#f8fafc] flex items-center justify-between gap-2">
                    <span>LMRA Authority</span>
                    <ExternalLink className="w-3.5 h-3.5 text-[#8c6d1f] dark:text-[#e2c06d] flex-none" />
                  </h4>
                  <p className="text-[#475569] dark:text-[#cbd5e1]">Work permits, expatriate quotas &amp; labour compliance.</p>
                </a>

                <a
                  href="https://www.npra.gov.bh"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 rounded-xl bg-white dark:bg-[#0f172a] border border-[#e2e8f0] dark:border-[#1e293b] hover:border-[#cbd5e1] dark:hover:border-[#e2c06d] transition-colors space-y-1.5 block"
                >
                  <h4 className="font-bold text-[#0f172a] dark:text-[#f8fafc] flex items-center justify-between gap-2">
                    <span>NPRA Residency</span>
                    <ExternalLink className="w-3.5 h-3.5 text-[#8c6d1f] dark:text-[#e2c06d] flex-none" />
                  </h4>
                  <p className="text-[#475569] dark:text-[#cbd5e1]">Golden Visa, investor &amp; partner residency permits.</p>
                </a>

                <a
                  href="https://www.bahrainedb.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 rounded-xl bg-white dark:bg-[#0f172a] border border-[#e2e8f0] dark:border-[#1e293b] hover:border-[#cbd5e1] dark:hover:border-[#e2c06d] transition-colors space-y-1.5 block"
                >
                  <h4 className="font-bold text-[#0f172a] dark:text-[#f8fafc] flex items-center justify-between gap-2">
                    <span>Bahrain EDB</span>
                    <ExternalLink className="w-3.5 h-3.5 text-[#8c6d1f] dark:text-[#e2c06d] flex-none" />
                  </h4>
                  <p className="text-[#475569] dark:text-[#cbd5e1]">Foreign Direct Investment incentives &amp; market data.</p>
                </a>

                <a
                  href="https://www.nbr.gov.bh"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 rounded-xl bg-white dark:bg-[#0f172a] border border-[#e2e8f0] dark:border-[#1e293b] hover:border-[#cbd5e1] dark:hover:border-[#e2c06d] transition-colors space-y-1.5 block"
                >
                  <h4 className="font-bold text-[#0f172a] dark:text-[#f8fafc] flex items-center justify-between gap-2">
                    <span>NBR Bahrain Tax</span>
                    <ExternalLink className="w-3.5 h-3.5 text-[#8c6d1f] dark:text-[#e2c06d] flex-none" />
                  </h4>
                  <p className="text-[#475569] dark:text-[#cbd5e1]">National Bureau for Revenue tax &amp; VAT compliance.</p>
                </a>

                <a
                  href="https://schema.org"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 rounded-xl bg-white dark:bg-[#0f172a] border border-[#e2e8f0] dark:border-[#1e293b] hover:border-[#cbd5e1] dark:hover:border-[#e2c06d] transition-colors space-y-1.5 block"
                >
                  <h4 className="font-bold text-[#0f172a] dark:text-[#f8fafc] flex items-center justify-between gap-2">
                    <span>Schema.org Standard</span>
                    <ExternalLink className="w-3.5 h-3.5 text-[#8c6d1f] dark:text-[#e2c06d] flex-none" />
                  </h4>
                  <p className="text-[#475569] dark:text-[#cbd5e1]">Structured semantic knowledge graph specification.</p>
                </a>

                <a
                  href="https://developers.google.com/search"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 rounded-xl bg-white dark:bg-[#0f172a] border border-[#e2e8f0] dark:border-[#1e293b] hover:border-[#cbd5e1] dark:hover:border-[#e2c06d] transition-colors space-y-1.5 block"
                >
                  <h4 className="font-bold text-[#0f172a] dark:text-[#f8fafc] flex items-center justify-between gap-2">
                    <span>Google Search Central</span>
                    <ExternalLink className="w-3.5 h-3.5 text-[#8c6d1f] dark:text-[#e2c06d] flex-none" />
                  </h4>
                  <p className="text-[#475569] dark:text-[#cbd5e1]">Core Web Vitals, crawlability &amp; technical SEO rules.</p>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Social Channels Section */}
        <section className="py-20 bg-[#f8fafc] dark:bg-[#0b1220] border-t border-[#e2e8f0] dark:border-[#1e293b]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
              <div className="tag inline-block">Executive Social Presence</div>
              <h2 className="font-heading font-bold text-3xl text-[#0f172a] dark:text-[#f8fafc] tracking-tight">
                Connect Across Official Brand Channels
              </h2>
              <p className="text-sm text-[#475569] dark:text-[#cbd5e1]">
                Public social profiles and directory links — please confirm verified account handles directly via our Manama office if in doubt.
              </p>
            </div>

            <SocialLinks />
          </div>
        </section>

        {/* Interactive Consultation Booking Widget Section */}
        <section className="py-20 bg-[#f8fafc] dark:bg-[#0b1220] border-t border-[#e2e8f0] dark:border-[#1e293b]" id="book">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
              <div className="tag inline-block">Reserve Time Directly</div>
              <h2 className="font-heading font-bold text-3xl text-[#0f172a] dark:text-[#f8fafc] tracking-tight">
                Book a Free 1-on-1 Consultation
              </h2>
              <p className="text-sm text-[#475569] dark:text-[#cbd5e1]">
                Discuss your Bahrain company registration, investor visas, or Generative Engine Optimization directly with Ghazi Wazir.
              </p>
            </div>

            <BookingWidget defaultService="Free Strategic Consultation" />
          </div>
        </section>
      </div>

      <LeadModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        defaultService={modalService}
      />
    </>
  );
}
