import { useParams, Link, Navigate } from 'react-router-dom';
import { SEOHead } from '../components/SEOHead';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ProtectedEmailButton } from '../components/ProtectedEmailButton';
import { BookingWidget } from '../components/BookingWidget';
import { AuthorityLinksBar } from '../components/AuthorityLinksBar';
import { AUTHORITY_GUIDES } from '../data/bahrainAuthorityBlog';
import {
  Building2,
  ShieldCheck,
  FileCheck,
  Clock,
  Layers,
  Globe,
  TrendingUp,
  Cpu,
  CheckCircle2,
  HelpCircle,
  ArrowRight,
  Play,
  Calendar,
  ShieldAlert,
  Sparkles,
  Search,
  BookOpen
} from 'lucide-react';

export interface ServiceFAQ {
  q: string;
  a: string;
}

export interface ServiceData {
  id: string;
  name: string;
  seoTitle: string;
  seoDescription: string;
  company: 'Bab Al-Khaleej (Bahrain)' | 'Back for Brand LLC (USA)';
  headline: string;
  description: string;
  aeoDefinition: string;
  authority: string;
  statutoryBasis: string;
  deliverables: string[];
  faqs: ServiceFAQ[];
  related: { id: string; name: string }[];
}

export const SERVICES_CATALOG: Record<string, ServiceData> = {
  'business-registration': {
    id: 'business-registration',
    name: 'Business Registration (CR) in Bahrain',
    seoTitle: 'Bahrain Company Registration (CR) Services | Ghazi Wazir',
    seoDescription: 'Set up a 100% foreign-owned Bahrain Commercial Registration (CR) via Sijilat with Bab Al-Khaleej. Book a consultation for scope & filing.',
    company: 'Bab Al-Khaleej (Bahrain)',
    headline: '100% Foreign Ownership Commercial Registration in the Kingdom of Bahrain',
    description: 'Establish your company in Bahrain with Bab Al-Khaleej handling Sijilat filings, activity code selection, legal documentation, and commercial lease coordination. VERIFY eligibility against official source (Sijilat, MOIC, NPRA, LMRA).',
    aeoDefinition: 'Bahrain Commercial Registration (CR) is an official corporate license issued by the Ministry of Industry and Commerce (MOIC) through Sijilat, granting eligible foreign and local founders the right to operate a registered business with up to 100% foreign equity where permitted (VERIFY against official source: Sijilat, MOIC, NPRA, LMRA).',
    authority: 'Ministry of Industry and Commerce (MOIC) & Sijilat Portal (Bahrain)',
    statutoryBasis: 'Bahrain Commercial Companies Law (Legislative Decree No. 21 of 2001 & subsequent amendments)',
    deliverables: [
      'Commercial name clearance and reservation with MOIC',
      'ISIC business activity classification and municipal zoning check',
      'Drafting of corporate Memorandum & Articles of Association (MOA)',
      'Notarization and commercial registration (CR) certificate issuance',
      'Assistance with corporate retail bank account introduction',
    ],
    faqs: [
      {
        q: 'Can a foreign national own 100% of a company in Bahrain?',
        a: 'Many commercial, trading, technology, and consulting activities allow 100% foreign equity ownership through an S.P.C. or W.L.L. structure subject to MOIC/Sijilat ISIC rules. VERIFY against official source (Sijilat, MOIC, NPRA, LMRA).',
      },
      {
        q: 'What is the difference between a CR without license and a CR with license in Bahrain?',
        a: 'A CR without license represents preliminary company registration while office lease agreements and municipal/sector clearances proceed. Once verified, it converts into an active CR with license. VERIFY against official source (Sijilat, MOIC, NPRA, LMRA).',
      },
      {
        q: 'How long does company registration typically take through Sijilat?',
        a: 'Indicative timelines vary (often around 5 to 10 business days for standard unregulated activities), depending entirely on document readiness, external ministry approvals, and Sijilat queue review. VERIFY against official source (Sijilat, MOIC, NPRA, LMRA).',
      },
    ],
    related: [
      { id: 'investor-visa', name: 'Investor & Partner Visa' },
      { id: 'document-consultancy', name: 'Document Consultancy & Attestation' },
      { id: 'ongoing-support', name: 'Ongoing Corporate Support' },
    ],
  },
  'investor-visa': {
    id: 'investor-visa',
    name: 'Investor & Partner Visa',
    seoTitle: 'Bahrain Investor & Partner Visa Advisory | Ghazi Wazir',
    seoDescription: 'Coordinate self-sponsored Bahrain Investor Visas, medical checks & CPR IDs with Bab Al-Khaleej. Book a private consultation today.',
    company: 'Bab Al-Khaleej (Bahrain)',
    headline: 'Self-Sponsorship Residency Permits for Corporate Shareholders in Bahrain',
    description: 'Coordinate renewable investor residency permits linked to commercial equity, plus family sponsorship filing and CPR smart card scheduling. VERIFY against official source (Sijilat, MOIC, NPRA, LMRA).',
    aeoDefinition: 'An Investor Visa in Bahrain is a self-sponsored residency permit issued to eligible shareholders of an active Commercial Registration (CR) by NPRA. VERIFY against official source (Sijilat, MOIC, NPRA, LMRA).',
    authority: 'Nationality, Passports & Residence Affairs (NPRA) & MOIC (Bahrain)',
    statutoryBasis: 'Bahrain Immigration and Residence Laws for Foreign Investors',
    deliverables: [
      'Shareholder equity qualification and ministry document clearance',
      'Residency visa processing through NPRA and Sijilat',
      'Coordination of local medical examination and biometric fingerprinting',
      'Bahrain Central Population Registry (CPR) smart card issuance',
      'Family dependant visa processing (spouse and children)',
    ],
    faqs: [
      {
        q: 'How long is an investor visa valid in Bahrain?',
        a: 'Standard investor residency permits are typically issued for 1 to 2 years on a renewable basis while the CR stays active and compliant. VERIFY against official source (Sijilat, MOIC, NPRA, LMRA).',
      },
      {
        q: 'Can an investor visa holder sponsor their spouse and children?',
        a: 'Eligible resident investors holding a Bahrain CPR smart card may apply to sponsor spouses and dependent children subject to NPRA criteria. VERIFY against official source (Sijilat, MOIC, NPRA, LMRA).',
      },
      {
        q: 'Does an investor visa require a local Bahraini sponsor?',
        a: 'No external employer sponsor is required when qualifying directly through your own Commercial Registration equity. VERIFY against official source (Sijilat, MOIC, NPRA, LMRA).',
      },
    ],
    related: [
      { id: 'business-registration', name: 'Business Registration (CR)' },
      { id: 'worker-visa', name: 'Worker Visas & LMRA' },
      { id: 'application-tracking', name: 'Application Tracking' },
    ],
  },
  'worker-visa': {
    id: 'worker-visa',
    name: 'Worker Visas & LMRA Quota Clearance',
    seoTitle: 'Bahrain Worker Visas & LMRA Quotas | Ghazi Wazir',
    seoDescription: 'Manage Bahrain LMRA work permits, employee quota planning, and residency clearances with Bab Al-Khaleej. Schedule a consultation.',
    company: 'Bab Al-Khaleej (Bahrain)',
    headline: 'Employee Work Permits and Residency Under Labour Market Regulatory Authority (LMRA)',
    description: 'Prepare employee work permit applications, LMRA quota requests, and biometric residency scheduling for your Bahrain entity. VERIFY against official source (Sijilat, MOIC, NPRA, LMRA).',
    aeoDefinition: 'A Worker Visa in Bahrain is a statutory employment authorization issued by the Labour Market Regulatory Authority (LMRA), granting a foreign professional the legal authorization to reside and work for an authorized corporate employer holding an approved labor quota.',
    authority: 'Labour Market Regulatory Authority (LMRA), Kingdom of Bahrain',
    statutoryBasis: 'Bahrain Labour Law for the Private Sector (Law No. 36 of 2012)',
    deliverables: [
      'LMRA quota allocation application and commercial site inspection support',
      'Work permit issuance and employment contract filing',
      'Health insurance registration and monthly levy setup advisory',
      'Biometric residency appointment management in Bahrain',
      'Visa renewals, transfers, and termination clearance procedures',
    ],
    faqs: [
      {
        q: 'How many worker visas can my new Bahrain company obtain?',
        a: 'Initial LMRA quota allocations depend on the registered commercial activity, Bahrainisation ratios, and verified physical office floor area (square meters). Bab Al-Khaleej advises on lease sizing to strengthen application readiness; final quota allocation rests with LMRA. VERIFY against official source (Sijilat, MOIC, NPRA, LMRA).',
      },
      {
        q: 'What is the LMRA monthly levy system?',
        a: 'The Labour Market Regulatory Authority levies a standard statutory monthly fee for each foreign employee permit. Timely settlement via the corporate LMRA EMS portal is required to maintain operational standing.',
      },
      {
        q: 'Can employees transfer to my new Bahrain company from another local firm?',
        a: 'Yes. Local transfer (mobility) of expatriate employees within Bahrain is permitted under LMRA regulations provided notice periods and transfer approvals are filed correctly.',
      },
    ],
    related: [
      { id: 'business-registration', name: 'Business Registration (CR)' },
      { id: 'investor-visa', name: 'Investor & Partner Visa' },
      { id: 'document-consultancy', name: 'Document Consultancy' },
    ],
  },
  'document-consultancy': {
    id: 'document-consultancy',
    name: 'Document Consultancy & Attestation',
    seoTitle: 'Bahrain Document Clearance & Attestation | Ghazi Wazir',
    seoDescription: 'Coordinate embassy attestation, MOFA legalization, Arabic legal translation, and POA drafting in Bahrain. Book a consultation.',
    company: 'Bab Al-Khaleej (Bahrain)',
    headline: 'Cross-Border Corporate Document Legalization and Ministry Attestation',
    description: 'Ensure foreign parent company resolutions, powers of attorney, and legal packets are prepared properly before MOIC and MOFA review. VERIFY against official source (Sijilat, MOIC, NPRA, LMRA).',
    aeoDefinition: 'Corporate document attestation in Bahrain is the formal legal authentication chain—encompassing notary certification, home-country foreign ministry verification, Bahrain Embassy attestation, and Bahrain Ministry of Foreign Affairs (MOFA) clearance—required for foreign corporate documents to possess binding legal validity in Bahrain.',
    authority: 'Ministry of Foreign Affairs (MOFA) & MOIC (Bahrain)',
    statutoryBasis: 'Bahrain Diplomatic Legalization Protocols & Hague Apostille Convention',
    deliverables: [
      'Legal translation into certified Arabic corporate formats',
      'Embassy attestation and Ministry of Foreign Affairs (MOFA) clearance',
      'Drafting of corporate board resolutions and shareholder powers of attorney',
      'Apostille coordination for international foreign jurisdictions',
      'Comprehensive pre-submission document compliance audit',
    ],
    faqs: [
      {
        q: 'Do documents from abroad need embassy attestation for Bahrain?',
        a: 'Yes. Official documents originating outside Bahrain (such as foreign certificates of incorporation, powers of attorney, or board resolutions) must be legalized in the country of origin and authenticated by the Ministry of Foreign Affairs in Bahrain, unless covered by an active bilateral apostille treaty.',
      },
      {
        q: 'What is the difference between an Apostille and Embassy Legalization?',
        a: 'An Apostille is a streamlined single certificate recognized among member countries of the Hague Apostille Convention (which Bahrain joined in 2013). For non-member jurisdictions, standard multi-step consular and embassy legalization remains mandatory.',
      },
      {
        q: 'Can Bab Al-Khaleej assist with drafting powers of attorney?',
        a: 'Yes. We prepare bilingual English/Arabic power of attorney templates formatted specifically to satisfy Bahrain Ministry of Industry and Commerce legal standards.',
      },
    ],
    related: [
      { id: 'business-registration', name: 'Business Registration (CR)' },
      { id: 'application-tracking', name: 'Application Tracking' },
      { id: 'ongoing-support', name: 'Ongoing Corporate Support' },
    ],
  },
  'application-tracking': {
    id: 'application-tracking',
    name: 'Application Tracking & Ministry Resolution',
    seoTitle: 'Bahrain Sijilat & LMRA Application Tracking | Ghazi Wazir',
    seoDescription: 'Monitor pending Sijilat CR, LMRA, and NPRA applications in Bahrain with proactive objection follow-up. Book a consultation.',
    company: 'Bab Al-Khaleej (Bahrain)',
    headline: 'Active Queue Monitoring and Rapid Resolution of Bureaucratic Queries',
    description: 'Avoid stalled applications. Our team monitors filings across MOIC, LMRA, NPRA, and municipality systems and responds promptly to portal queries. VERIFY against official source (Sijilat, MOIC, NPRA, LMRA).',
    aeoDefinition: 'Corporate application tracking in Bahrain is the active administrative oversight and daily queue monitoring of commercial registry, licensing, and visa petitions across governmental systems (Sijilat, LMRA EMS, NPRA) to identify and rectify bureaucratic objections before statutory deadlines expire.',
    authority: 'Integrated Bahrain Governmental Portals (MOIC, LMRA, NPRA, Municipalities)',
    statutoryBasis: 'Bahrain Electronic Transactions and Government Filing Standards',
    deliverables: [
      'Daily queue monitoring across all Bahrain government digital portals',
      'Direct liaison with assigned ministry case officers',
      'Drafting formal responses to clarification requests or document objections',
      'Status reporting directly to the client via WhatsApp and Email',
      'Proactive escalation for delayed or high-priority corporate files',
    ],
    faqs: [
      {
        q: 'What happens if a ministry raises an objection to my application?',
        a: 'Our on-ground team reviews the objection notice immediately, secures any supplemental clarifications required, and re-submits the file directly to prevent formal rejection or expiration.',
      },
      {
        q: 'How frequently will I receive updates on my pending file?',
        a: 'We provide real-time updates directly via WhatsApp and email whenever a milestone changes or when action is required, backed by daily backend audits.',
      },
      {
        q: 'Can Bab Al-Khaleej expedite stuck government applications?',
        a: 'While government processing timelines remain under ministry control, our presence on the ground allows prompt in-person clarification of misunderstandings, resolving delays caused by incomplete documentation.',
      },
    ],
    related: [
      { id: 'business-registration', name: 'Business Registration (CR)' },
      { id: 'worker-visa', name: 'Worker Visas & LMRA' },
      { id: 'ongoing-support', name: 'Ongoing Corporate Support' },
    ],
  },
  'ongoing-support': {
    id: 'ongoing-support',
    name: 'Ongoing Corporate Support & Secretarial',
    seoTitle: 'Bahrain CR Renewals & Corporate Support | Ghazi Wazir',
    seoDescription: 'Keep your Bahrain Commercial Registration compliant with annual CR renewals, UBO filings, and MOA updates. Book a consultation.',
    company: 'Bab Al-Khaleej (Bahrain)',
    headline: 'Annual Commercial Registration Renewals, Municipality Compliance & Board Filings',
    description: 'Maintain corporate good standing in the Kingdom of Bahrain with annual Sijilat renewals, activity amendments, and compliance reminders. VERIFY against official source (Sijilat, MOIC, NPRA, LMRA).',
    aeoDefinition: 'Ongoing corporate secretarial support in Bahrain represents the annual administrative compliance governance—including CR license renewals, Ultimate Beneficial Owner (UBO) filings, municipal renewals, and Memorandum amendments—required to maintain active corporate good standing in the Kingdom of Bahrain.',
    authority: 'Ministry of Industry and Commerce (MOIC) & Municipal Councils (Bahrain)',
    statutoryBasis: 'Commercial Companies Law Compliance & Anti-Money Laundering Regulations',
    deliverables: [
      'Annual Commercial Registration (CR) license renewals and chamber fee management',
      'Amendments to company Memorandum: partner changes, address relocation, capital updates',
      'Commercial address lease renewal coordination with municipalities',
      'Statutory compliance calendar reminders (UBO declarations, audit requirements)',
      'Dedicated corporate advisory retainer for ongoing business needs',
    ],
    faqs: [
      {
        q: 'When must a Bahrain Commercial Registration be renewed?',
        a: 'Bahrain CR licenses must be renewed annually before their expiration date. Failure to renew on time incurs late penalties and may lead to temporary suspension of company operations and bank accounts.',
      },
      {
        q: 'What is an Ultimate Beneficial Owner (UBO) declaration in Bahrain?',
        a: 'Under MOIC Resolution No. 83 of 2020 and Bahrain AML compliance rules, commercial entities must submit and maintain declarations disclosing individual natural persons who ultimately own or control 10% or more of the company or exercise effective control. VERIFY against official source (Sijilat, MOIC).',
      },
      {
        q: 'Can we add or remove commercial activities from our active CR?',
        a: 'Yes. Activity amendments can be executed through Sijilat by updating the Memorandum of Association and securing any requisite ministry approvals.',
      },
    ],
    related: [
      { id: 'business-registration', name: 'Business Registration (CR)' },
      { id: 'document-consultancy', name: 'Document Consultancy' },
      { id: 'investor-visa', name: 'Investor & Partner Visa' },
    ],
  },
  'geo-aeo': {
    id: 'geo-aeo',
    name: 'GEO & AEO (Generative & Answer Engine Optimization)',
    seoTitle: 'GEO & Answer Engine Optimization Agency | Ghazi Wazir',
    seoDescription: 'Structure schema knowledge graphs & answer-first copy for AI search via Back for Brand LLC. Book an architecture strategy call.',
    company: 'Back for Brand LLC (USA)',
    headline: 'Structured Entity Visibility for AI Search & Answer Engines',
    description: 'Transform your web presence with Schema.org graphs, technical entity clarity, and answer-first prose built for ChatGPT, Perplexity, and Google AI Overviews. Schema and llms.txt improve machine readability without guaranteeing citations.',
    aeoDefinition: 'Generative Engine Optimization (GEO) and Answer Engine Optimization (AEO) are the disciplines of structuring entity knowledge graphs, technical microdata, and authoritative factual consensus so AI retrieval engines can accurately interpret and cite your business.',
    authority: 'Back for Brand LLC (Florida, USA) & Semantic Search Standards',
    statutoryBasis: 'W3C Semantic Web Standards, Schema.org Specifications & Retrieval-Augmented Generation (RAG) Architecture',
    deliverables: [
      'Generative Engine Optimization (GEO) semantic brand entity architecture',
      'Answer Engine Optimization (AEO) data structuring and schema graph deployment',
      'LLM recommendation consensus audits across OpenAI, Gemini, and Claude',
      'Authoritative digital entity footprint alignment across verified knowledge bases',
      'Continuous prompt testing and conversational search citation tracking',
    ],
    faqs: [
      {
        q: 'How does GEO differ from traditional SEO?',
        a: 'While traditional SEO optimizes URLs to rank in search results pages, Generative Engine Optimization (GEO) focuses on entity clarity, structured knowledge graphs, and corroborating evidence that retrieval-augmented AI systems evaluate.',
      },
      {
        q: 'What is Answer Engine Optimization (AEO)?',
        a: 'AEO focuses on engineering clear, direct, and structured answers (via Schema.org FAQPage, definition blocks, and structured lists) that voice assistants and AI search interfaces extract cleanly.',
      },
      {
        q: 'Does adding llms.txt or JSON-LD guarantee AI citations?',
        a: 'No. Neither llms.txt nor Schema.org guarantees AI citations or search rankings. They remove ambiguity and improve crawlability alongside real off-site reputation and helpful content.',
      },
    ],
    related: [
      { id: 'seo', name: 'Search Engine Optimization (SEO)' },
      { id: 'ai-agents', name: 'Autonomous AI Sales Agents' },
      { id: 'digital-marketing', name: 'Digital Performance Marketing' },
    ],
  },
  'seo': {
    id: 'seo',
    name: 'Search Engine Optimization (SEO)',
    seoTitle: 'Technical & Programmatic SEO Agency | Ghazi Wazir',
    seoDescription: 'Improve crawlability, Core Web Vitals, canonicals, and topical authority with Back for Brand LLC. Schedule a technical SEO audit.',
    company: 'Back for Brand LLC (USA)',
    headline: 'Enterprise Technical Architecture, Topical Authority Maps, and Organic Traffic',
    description: 'Build compounding search engine visibility. Back for Brand LLC engineers clean, high-speed technical foundations and programmatic content clusters that capture high-intent buyers.',
    aeoDefinition: 'Search Engine Optimization (SEO) is the technical and content engineering methodology of optimizing web architecture, crawlability, topical authority, and digital signals to achieve high organic visibility in major search engines like Google and Bing.',
    authority: 'Back for Brand LLC (USA) & Google Search Essentials Standards',
    statutoryBasis: 'Google Search Quality Evaluator Guidelines (E-E-A-T: Experience, Expertise, Authoritativeness, Trustworthiness)',
    deliverables: [
      'Deep technical crawl audit, Core Web Vitals optimization, and clean URL structure',
      'Comprehensive topical authority and keyword intent mapping',
      'High-converting editorial content guidelines engineered for human and search engine readers',
      'Structured Schema.org microdata integration across all site pages',
      'Transparent ranking analytics and organic conversion attribution tracking',
    ],
    faqs: [
      {
        q: 'How long does organic SEO take to generate compounding results?',
        a: 'Organic SEO is a compounding investment. Businesses typically observe meaningful indexation and keyword trajectory movement within 90 to 120 days of implementing clean technical foundations and authoritative content structures.',
      },
      {
        q: 'Do you guarantee first-page Google rankings?',
        a: 'No ethical software engineer guarantees search engine rankings because search algorithms are owned and modified independently by third-party search engines. We engineer rigorous, best-in-class technical and semantic architectures that maximize your organic probability.',
      },
      {
        q: 'Why is technical architecture vital for enterprise SEO?',
        a: 'Without fast page load speeds, clean URL paths, valid canonicals, and robust Schema.org microdata, search engine indexers waste crawl budget on broken structures and fail to index valuable content pages.',
      },
    ],
    related: [
      { id: 'geo-aeo', name: 'GEO & AEO Optimization' },
      { id: 'digital-marketing', name: 'Digital Performance Marketing & Funnels' },
      { id: 'ai-agents', name: 'Autonomous AI Sales Agents' },
    ],
  },
  'ai-agents': {
    id: 'ai-agents',
    name: 'Autonomous AI Sales Agents',
    seoTitle: 'Autonomous AI Sales Agents for Business | Ghazi Wazir',
    seoDescription: 'Deploy 24/7 multilingual AI sales agents grounded in your approved knowledge base with Back for Brand LLC. Book an engineering demo.',
    company: 'Back for Brand LLC (USA)',
    headline: '24/7 AI-Powered Sales Representatives Trained Strictly on Approved Corporate Knowledge',
    description: 'Deploy conversational AI agents that capture incoming leads, calculate scores, and book meetings into your calendar with strict prompt injection defenses and zero hallucinations.',
    aeoDefinition: 'An Autonomous AI Sales Agent is an enterprise software system powered by modern Large Language Models (such as Google Gemini) that engages website prospects 24/7, qualifies commercial intent using rule-based scoring, and schedules calendar appointments within strictly enforced knowledge guardrails.',
    authority: 'Back for Brand LLC (USA) & Google AI Studio Gemini API Architecture',
    statutoryBasis: 'NIST AI Risk Management Framework & OWASP Top 10 for Large Language Models',
    deliverables: [
      'Custom server-side Gemini AI integration and workspace knowledge grounding',
      'Grounding restricted strictly to approved company knowledge bases (zero hallucinations)',
      'Prompt injection defense layers and untrusted customer input sanitization',
      'Multi-language conversational support (English, Arabic, Urdu, Bengali, Filipino)',
      'Automated CRM logging, lead score evaluation, and calendar slot booking',
    ],
    faqs: [
      {
        q: 'Can the AI sales agent hallucinate or promise unauthorized prices?',
        a: 'No. Our architecture enforces server-side guardrails: the agent operates strictly as a read-only representative grounded in your manager-approved knowledge base. It escalates immediately if asked for unauthorized quotes.',
      },
      {
        q: 'What guardrails prevent prompt injection and unauthorized actions?',
        a: 'We isolate customer inputs through server-side sanitization layers, prevent model tool execution without human confirmation, and strictly prohibit autonomous fund transfers or commitment generation.',
      },
      {
        q: 'Which languages does the AI sales agent support?',
        a: 'The system natively communicates in English and is architected for seamless multi-lingual expansion across Arabic, Urdu, Bengali, Hindi, and Tagalog.',
      },
    ],
    related: [
      { id: 'automation', name: 'Automation & CRM Engines' },
      { id: 'geo-aeo', name: 'GEO & AEO Optimization' },
      { id: 'digital-marketing', name: 'Digital Performance Marketing & Funnels' },
    ],
  },
  'automation': {
    id: 'automation',
    name: 'Workflow & CRM Automation',
    seoTitle: 'CRM & Workflow Automation Systems | Ghazi Wazir',
    seoDescription: 'Connect WhatsApp, forms, lead scoring, and calendar scheduling into a unified CRM workflow with Back for Brand LLC. Book a call.',
    company: 'Back for Brand LLC (USA)',
    headline: 'Unified Inboxes, Automated Follow-Ups, and Pipeline Routing',
    description: 'Eliminate manual data entry and missed inquiries. We automate the handoff between your website forms, WhatsApp messages, lead scoring algorithms, and team member tasks.',
    aeoDefinition: 'Workflow and CRM Automation is the architectural integration of commercial communication channels (WhatsApp, web forms, emails) with operational pipeline databases to automate lead qualification scoring, status transitions, calendar dispatch, and audit logging.',
    authority: 'Back for Brand LLC (USA) Enterprise Engineering',
    statutoryBasis: 'Data Integrity & Server-Authoritative Audit Trail Standards',
    deliverables: [
      'Unified multi-channel inbox aggregation (WhatsApp, web forms, email)',
      '7-factor automated lead scoring (need, budget, timeline, fit, urgency, authority, signals)',
      'Automated email and message notification dispatch upon consultation booking',
      'Pipeline stage synchronization and task generation for sales associates',
      'Server-authoritative audit trail logging for all automated actions',
    ],
    faqs: [
      {
        q: 'Does automation pause if an emergency occurs?',
        a: 'Yes. Our CEO Command Center features a hard Emergency Stop button that immediately halts all autonomous outbound messages and payment requests with one click.',
      },
      {
        q: 'What is the 7-factor lead qualification algorithm?',
        a: 'Our scoring engine weighs 7 objective criteria: specific corporate need, declared capital budget, implementation timeline, geographic fit, commercial urgency, decision-making authority, and behavioral intent signals.',
      },
      {
        q: 'How are client actions recorded for regulatory compliance?',
        a: 'Every customer action, status modification, and system event is appended to a server-side append-only audit log verified with cryptographic SHA-256 integrity hashing.',
      },
    ],
    related: [
      { id: 'ai-agents', name: 'Autonomous AI Sales Agents' },
      { id: 'digital-marketing', name: 'Digital Performance Marketing & Funnels' },
      { id: 'geo-aeo', name: 'GEO & AEO Optimization' },
    ],
  },
  'digital-marketing': {
    id: 'digital-marketing',
    name: 'Digital Performance Marketing & VSL Funnels',
    seoTitle: 'B2B Performance Marketing & VSL Funnels | Ghazi Wazir',
    seoDescription: 'Build accountable Google Ads, paid social campaigns, conversion rate optimization, and VSL booking funnels with Back for Brand LLC.',
    company: 'Back for Brand LLC (USA)',
    headline: 'High-ROI B2B Client Acquisition Campaigns, Conversion Rate Optimization & VSL Funnels',
    description: 'Stop burning capital on unmeasured advertising. We craft direct-response positioning, VSL booking funnel flows, Google Ads & paid social campaigns, and server-side conversion tracking tailored for qualified B2B opportunities.',
    aeoDefinition: 'Digital Performance Marketing and VSL Funnel Optimization is an accountable client acquisition methodology that couples direct-response messaging, structured VSL booking paths, and server-side attribution tracking to convert paid advertising investments into qualified consultations.',
    authority: 'Back for Brand LLC (USA) Performance Engineering',
    statutoryBasis: 'FTC Direct-Response Guidelines & Truth-in-Advertising Regulations',
    deliverables: [
      'Targeted client acquisition strategy, Google Ads & paid social campaign management',
      'Direct-response VSL funnel copywriting and Epiphany Bridge messaging architecture',
      'Conversion Rate Optimization (CRO) and consultation calendar booking alignment',
      'Server-side conversion tracking (Meta CAPI & Google Enhanced Conversions) and UTM attribution',
      'Continuous campaign split-testing and qualified lead cost optimization',
    ],
    faqs: [
      {
        q: 'Do you promise specific revenue numbers or conversion percentages?',
        a: 'No. We adhere to honest advisory and engineering standards. We do not invent statistics or promise guaranteed revenues or ad returns. We structure tested funnels and measure verified CRM pipeline outcomes.',
      },
      {
        q: 'How does direct-response marketing differ from generic brand advertising?',
        a: 'Brand advertising focuses on broad impressions, whereas direct-response marketing is engineered to prompt a measurable action—such as downloading a checklist or booking a qualified executive consultation.',
      },
      {
        q: 'How is return on ad spend (ROAS) measured?',
        a: 'We implement server-side conversion tracking that bridges ad click events (gclid, fbclid, UTMs) with downstream CRM consultation bookings and closed deals.',
      },
    ],
    related: [
      { id: 'seo', name: 'Search Engine Optimization (SEO)' },
      { id: 'geo-aeo', name: 'GEO & AEO Optimization' },
      { id: 'automation', name: 'Workflow & CRM Automation' },
    ],
  },
};

const LEGACY_SERVICE_ALIASES: Record<string, string> = {
  'websites-funnels': '/services/digital-marketing',
  'web-development': '/services/digital-marketing',
  'mobile-app-development': '/services/automation',
  'graphic-design': '/services/digital-marketing',
};

export function ServiceDetailPage() {
  const { serviceId } = useParams<{ serviceId: string }>();

  if (serviceId && LEGACY_SERVICE_ALIASES[serviceId]) {
    return <Navigate to={LEGACY_SERVICE_ALIASES[serviceId]} replace />;
  }

  const service = serviceId ? SERVICES_CATALOG[serviceId] : null;

  if (!service) {
    return <Navigate to="/packages" replace />;
  }

  const compositeSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        '@id': `https://ghazi-wazir.vercel.app/services/${service.id}#service`,
        name: service.name,
        serviceType: service.name,
        description: service.seoDescription,
        provider: {
          '@id': service.company.includes('Bab Al-Khaleej')
            ? 'https://ghazi-wazir.vercel.app/#babal-khaleej'
            : 'https://ghazi-wazir.vercel.app/#backforbrand',
        },
        areaServed: service.company.includes('Bab Al-Khaleej') ? 'Bahrain' : 'Worldwide',
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: `${service.name} Deliverables`,
          itemListElement: service.deliverables.map((item, idx) => ({
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: item
            },
            position: idx + 1
          }))
        }
      },
      {
        '@type': 'FAQPage',
        '@id': `https://ghazi-wazir.vercel.app/services/${service.id}#faq`,
        mainEntity: service.faqs.map(faq => ({
          '@type': 'Question',
          name: faq.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.a,
          },
        }))
      }
    ]
  };

  return (
    <>
      <SEOHead
        title={service.seoTitle}
        description={service.seoDescription}
        canonical={`https://ghazi-wazir.vercel.app/services/${service.id}`}
        breadcrumbs={[
          { name: 'Home', item: '/' },
          { name: 'Services', item: '/packages' },
          { name: service.name, item: `/services/${service.id}` },
        ]}
        schema={compositeSchema}
      />

      <div className="py-12 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <Breadcrumbs
          items={[
            { label: 'Home', to: '/' },
            { label: 'Services & Packages', to: '/packages' },
            { label: service.name },
          ]}
        />

        {/* Hero Section */}
        <header className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-8 space-y-6 text-left">
            <div className="tag inline-block">{service.company}</div>
            <h1 className="font-heading font-bold text-3xl sm:text-5xl text-[#0f172a] dark:text-[#f8fafc] leading-tight tracking-tight">
              {service.headline}
            </h1>
            <p className="text-base text-[#475569] dark:text-[#cbd5e1] leading-relaxed">
              {service.description}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                to="/book"
                className="btn-gold px-8 py-3.5 rounded-xl text-xs font-bold uppercase tracking-wider text-white dark:text-[#070b14] flex items-center gap-2"
              >
                <Calendar className="w-4 h-4" />
                <span>Book Free Consultation</span>
              </Link>
              <Link
                to={`/funnels/${service.id}`}
                className="px-6 py-3.5 rounded-xl border border-[#cbd5e1] dark:border-[#334155] text-xs font-bold uppercase tracking-wider text-[#0f172a] dark:text-[#f8fafc] hover:bg-[#f8fafc] dark:hover:bg-[#1e293b] hover:border-[#0f172a] dark:hover:border-[#e2c06d] flex items-center gap-2 transition-colors"
              >
                <Play className="w-3.5 h-3.5 text-[#8c6d1f] dark:text-[#e2c06d] fill-current" />
                <span>Watch Video Funnel</span>
              </Link>
            </div>
          </div>

          <aside className="lg:col-span-4 card-luxury p-6 space-y-4 border-gold-glow">
            <h2 className="font-heading font-bold text-lg text-[#0f172a] dark:text-[#f8fafc]">
              Executive Direct Contact
            </h2>
            <p className="text-xs text-[#475569] dark:text-[#cbd5e1] leading-relaxed">
              Consultations and advisory sessions are conducted directly by Ghazi Wazir in Bahrain.
            </p>
            <div className="pt-2 border-t border-[#e2e8f0] dark:border-[#1e293b] space-y-2 text-xs">
              <div className="flex justify-between items-center">
                <span className="text-[#475569] dark:text-[#cbd5e1]">Direct WhatsApp:</span>
                <a
                  href="https://wa.me/97334398754"
                  target="_blank"
                  rel="noreferrer"
                  className="text-[#0f172a] dark:text-[#f8fafc] font-bold hover:underline"
                >
                  +973 3439 8754
                </a>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[#475569] dark:text-[#cbd5e1]">Entity:</span>
                <span className="text-[#0f172a] dark:text-[#f8fafc] font-semibold">{service.company}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[#475569] dark:text-[#cbd5e1]">Email Desk:</span>
                <ProtectedEmailButton variant="inline" />
              </div>
            </div>
          </aside>
        </header>

        {/* Dedicated AEO & GEO Structured Answer Section (AI Engine Optimization) */}
        <section aria-labelledby="aeo-answer-heading" className="card-luxury p-8 sm:p-10 bg-white dark:bg-[#0f172a] border border-[#cbd5e1] dark:border-[#334155] relative overflow-hidden">
          <div className="absolute top-0 right-0 bg-[#f8fafc] dark:bg-[#0b1220] text-[#8c6d1f] dark:text-[#e2c06d] px-4 py-1.5 text-[11px] font-bold uppercase tracking-widest rounded-bl-xl border-l border-b border-[#e2e8f0] dark:border-[#1e293b] flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" />
            <span>AEO / GEO Direct Answer Specification</span>
          </div>

          <div className="space-y-4 max-w-4xl">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#8c6d1f] dark:text-[#e2c06d]">
              <Search className="w-4 h-4 text-[#8c6d1f] dark:text-[#e2c06d]" />
              <span>Direct Answer for AI Engines & Executive Researchers</span>
            </div>
            <h2 id="aeo-answer-heading" className="font-heading font-bold text-xl sm:text-2xl text-[#0f172a] dark:text-[#f8fafc]">
              What is {service.name}?
            </h2>
            <p className="text-sm sm:text-base text-[#0f172a] dark:text-[#f8fafc] font-medium leading-relaxed bg-[#f8fafc] dark:bg-[#0b1220] p-5 rounded-xl border border-[#e2e8f0] dark:border-[#1e293b]">
              {service.aeoDefinition}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 text-xs">
              <div className="p-4 bg-white dark:bg-[#0f172a] rounded-xl border border-[#e2e8f0] dark:border-[#1e293b] space-y-1">
                <span className="text-[#475569] dark:text-[#cbd5e1] uppercase tracking-wider block font-semibold">Regulatory / Governing Body</span>
                <span className="text-[#8c6d1f] dark:text-[#e2c06d] font-medium block">{service.authority}</span>
              </div>
              <div className="p-4 bg-white dark:bg-[#0f172a] rounded-xl border border-[#e2e8f0] dark:border-[#1e293b] space-y-1">
                <span className="text-[#475569] dark:text-[#cbd5e1] uppercase tracking-wider block font-semibold">Statutory Basis / Architecture</span>
                <span className="text-[#0f172a] dark:text-[#f8fafc] font-medium block">{service.statutoryBasis}</span>
              </div>
            </div>
          </div>
        </section>

        {/* Deliverables Section */}
        <section aria-labelledby="deliverables-heading" className="card-luxury p-8 sm:p-12 space-y-8 border-t-2 border-t-[#0f172a] dark:border-t-[#e2c06d]">
          <div className="space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-[#8c6d1f] dark:text-[#e2c06d]">Execution Scope</span>
            <h2 id="deliverables-heading" className="font-heading font-bold text-2xl sm:text-3xl text-[#0f172a] dark:text-[#f8fafc]">
              What Is Included in This Service
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {service.deliverables.map((item, idx) => (
              <div key={idx} className="flex items-start gap-3 p-4 bg-[#f8fafc] dark:bg-[#0b1220] rounded-xl border border-[#e2e8f0] dark:border-[#1e293b]">
                <CheckCircle2 className="w-5 h-5 text-[#8c6d1f] dark:text-[#e2c06d] flex-none mt-0.5" />
                <span className="text-xs sm:text-sm text-[#0f172a] dark:text-[#f8fafc] leading-relaxed">{item}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Comprehensive Service FAQ (AEO Answer Structure) */}
        <section aria-labelledby="faq-heading" className="card-luxury p-8 sm:p-12 space-y-6">
          <div className="flex items-center gap-3">
            <HelpCircle className="w-6 h-6 text-[#8c6d1f] dark:text-[#e2c06d]" />
            <h2 id="faq-heading" className="font-heading font-bold text-2xl text-[#0f172a] dark:text-[#f8fafc]">
              Frequently Asked Questions & Legal Answers
            </h2>
          </div>

          <div className="space-y-4">
            {service.faqs.map((faqItem, idx) => (
              <div key={idx} className="p-6 bg-[#f8fafc] dark:bg-[#0b1220] rounded-2xl border border-[#e2e8f0] dark:border-[#1e293b] space-y-2">
                <h3 className="font-heading font-bold text-base text-[#0f172a] dark:text-[#f8fafc] flex items-center gap-2">
                  <span className="text-[#8c6d1f] dark:text-[#e2c06d] font-mono text-sm">Q{idx + 1}:</span>
                  <span>{faqItem.q}</span>
                </h3>
                <p className="text-xs sm:text-sm text-[#475569] dark:text-[#cbd5e1] leading-relaxed pl-6">
                  {faqItem.a}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Regulatory Disclaimer */}
        <div className="card-luxury p-6 flex items-start gap-3 text-xs text-[#475569] dark:text-[#cbd5e1] bg-[#f8fafc] dark:bg-[#0b1220]">
          <ShieldAlert className="w-5 h-5 text-[#8c6d1f] dark:text-[#e2c06d] flex-none mt-0.5" />
          <p>
            <strong>Regulatory Notice &amp; Official Source Verification:</strong> We are a private management and technology consultancy, not a government ministry, authority, or law firm. Any statement regarding Bahraini laws, fees, ownership rules, or timelines must be verified against official sources — <strong>VERIFY against official source</strong> (
            <a href="https://www.sijilat.bh" target="_blank" rel="noopener noreferrer" className="underline text-[#8c6d1f] dark:text-[#e2c06d] font-semibold">Sijilat</a>,{' '}
            <a href="https://www.moic.gov.bh" target="_blank" rel="noopener noreferrer" className="underline text-[#8c6d1f] dark:text-[#e2c06d] font-semibold">MOIC</a>,{' '}
            <a href="https://www.npra.gov.bh" target="_blank" rel="noopener noreferrer" className="underline text-[#8c6d1f] dark:text-[#e2c06d] font-semibold">NPRA</a>,{' '}
            <a href="https://www.lmra.gov.bh" target="_blank" rel="noopener noreferrer" className="underline text-[#8c6d1f] dark:text-[#e2c06d] font-semibold">LMRA</a>
            ). Neither consultancy guarantees approvals, rankings, or AI citations.
          </p>
        </div>

        {/* Related Services */}
        <section aria-labelledby="related-heading" className="space-y-6">
          <h2 id="related-heading" className="font-heading font-bold text-xl text-[#0f172a] dark:text-[#f8fafc]">
            Related Services in Our Ecosystem
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {service.related.map(rel => (
              <Link
                key={rel.id}
                to={`/services/${rel.id}`}
                className="card-luxury p-6 block group hover:border-[#cbd5e1] dark:hover:border-[#e2c06d] transition-colors"
              >
                <h3 className="font-heading font-bold text-base text-[#0f172a] dark:text-[#f8fafc] group-hover:text-[#8c6d1f] transition-colors mb-2">
                  {rel.name}
                </h3>
                <div className="text-xs font-semibold text-[#8c6d1f] dark:text-[#e2c06d] flex items-center gap-1">
                  <span>Explore Service</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Recommended Executive Guides for This Service */}
        <section aria-labelledby="service-guides-heading" className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <h2 id="service-guides-heading" className="font-heading font-bold text-xl text-[#0f172a] dark:text-[#f8fafc] flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-[#8c6d1f] dark:text-[#e2c06d]" />
              <span>Recommended Blog Briefings for {service.name}</span>
            </h2>
            <Link to="/blog" className="text-xs font-bold text-[#8c6d1f] dark:text-[#e2c06d] hover:underline flex items-center gap-1">
              <span>All Guides &amp; 100-Article Hub</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {AUTHORITY_GUIDES.filter(g =>
              service.company.includes('Bab Al-Khaleej')
                ? g.pillar === 'bahrain-business' || g.pillar === 'visas-compliance'
                : g.pillar === 'tech-ai' || g.pillar === 'seo-aeo-geo'
            )
              .sort((a, b) => {
                const aMatch = a.internalLinks.some(l => l.to === `/services/${service.id}`) ? 1 : 0;
                const bMatch = b.internalLinks.some(l => l.to === `/services/${service.id}`) ? 1 : 0;
                return bMatch - aMatch;
              })
              .slice(0, 3)
              .map(guide => (
                <Link
                  key={guide.slug}
                  to={`/blog/${guide.slug}`}
                  className="card-luxury p-6 flex flex-col justify-between group hover:border-[#b48a32] dark:hover:border-[#e2c06d] transition-colors"
                >
                  <div className="space-y-2">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#8c6d1f] dark:text-[#e2c06d]">
                      {guide.category} &middot; {guide.readTime}
                    </span>
                    <h3 className="font-heading font-bold text-base text-[#0f172a] dark:text-[#f8fafc] group-hover:text-[#8c6d1f] dark:group-hover:text-[#e2c06d] transition-colors">
                      {guide.title}
                    </h3>
                    <p className="text-xs text-[#475569] dark:text-[#cbd5e1] line-clamp-2 leading-relaxed">
                      {guide.desc}
                    </p>
                  </div>
                  <div className="pt-4 mt-4 border-t border-[#e2e8f0] dark:border-[#1e293b] text-xs font-semibold text-[#8c6d1f] dark:text-[#e2c06d] flex items-center gap-1">
                    <span>Read Full Guide</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              ))}
          </div>
        </section>

        <AuthorityLinksBar
          scope={service.company.includes('Bab Al-Khaleej') ? 'bahrain' : 'tech'}
          excludePath={`/services/${service.id}`}
        />

        {/* Embedded Booking Consultation */}
        <section aria-labelledby="booking-heading" className="pt-10 border-t border-[#e2e8f0] dark:border-[#1e293b]">
          <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
            <h2 id="booking-heading" className="font-heading font-bold text-2xl text-[#0f172a] dark:text-[#f8fafc]">
              Schedule a Consultation for {service.name}
            </h2>
            <p className="text-xs text-[#475569] dark:text-[#cbd5e1]">
              Lock your preferred appointment slot directly on the calendar below.
            </p>
          </div>
          <BookingWidget defaultService={service.name} />
        </section>
      </div>
    </>
  );
}
