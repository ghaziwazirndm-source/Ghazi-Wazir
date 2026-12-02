export type ProblemCategory =
  | 'All'
  | 'Bahrain CR Setup'
  | 'Visas & LMRA'
  | 'Tax, Banking & US LLC'
  | 'GEO, SEO & AI Growth';

export interface TopProblemItem {
  id: string;
  number: string;
  category: Exclude<ProblemCategory, 'All'>;
  question: string;
  problemSummary: string;
  solution: string;
  keywords: string[];
  internalLink: {
    label: string;
    to: string;
  };
  externalSource?: {
    label: string;
    url: string;
  };
}

export const TOP_20_PROBLEMS: TopProblemItem[] = [
  {
    id: 'p01-foreign-ownership',
    number: '01',
    category: 'Bahrain CR Setup',
    question: 'Do I need a local Bahraini 51% sponsor to open a company in Bahrain?',
    problemSummary: 'Founders mistakenly give away 51% equity to silent sponsors out of fear of Gulf ownership restrictions.',
    solution:
      'No—for the majority of commercial, consulting, trading, industrial, and technology ISIC activities, foreign founders may hold up to 100% equity in a Bahrain W.L.L. without a local sponsor. A smaller subset of restricted activities still requires GCC or local participation. VERIFY against official source (Sijilat, MOIC, NPRA, LMRA).',
    keywords: ['100% foreign ownership Bahrain', 'local sponsor', 'Sijilat CR', 'WLL', 'SPC'],
    internalLink: {
      label: 'Explore 100% Ownership CR Registration',
      to: '/services/business-registration',
    },
    externalSource: {
      label: 'Official Sijilat Commercial Portal',
      url: 'https://www.sijilat.bh',
    },
  },
  {
    id: 'p02-sijilat-rejections',
    number: '02',
    category: 'Bahrain CR Setup',
    question: 'Why do Sijilat Commercial Registration (CR) applications get delayed or rejected?',
    problemSummary: 'Wrong ISIC4 activity codes, unapproved trade names, missing eKey verification, or non-compliant commercial lease addresses stall CR filings.',
    solution:
      'Most Sijilat delays happen when founders select restricted ISIC4 activities requiring secondary ministry pre-approvals or submit invalid commercial addresses. Bab Al-Khaleej pre-checks ISIC4 activity compatibility, eKey documentation, and municipality-approved addresses at Yateem Center before filing. VERIFY against official source (Sijilat, MOIC, NPRA, LMRA).',
    keywords: ['Sijilat rejection', 'ISIC4 code Bahrain', 'MOIC approval', 'trade name reservation', 'eKey'],
    internalLink: {
      label: 'Follow the 7-Step Formation Blueprint',
      to: '/formation/blueprint',
    },
    externalSource: {
      label: 'Bahrain Ministry of Industry & Commerce (MOIC)',
      url: 'https://www.moic.gov.bh',
    },
  },
  {
    id: 'p03-wll-vs-spc',
    number: '03',
    category: 'Bahrain CR Setup',
    question: 'Should I register a W.L.L., S.P.C., or Foreign Branch in Bahrain?',
    problemSummary: 'Choosing the wrong corporate legal structure limits future shareholder onboarding, bank readiness, or triggers extra parent-company attestation.',
    solution:
      'A With Limited Liability (W.L.L.) company—including single-shareholder W.L.L. setups that replaced legacy standalone SPC registrations—is the primary limited-liability vehicle for solo or multi-partner foreign founders, while established overseas corporations may evaluate a Foreign Branch. Standard W.L.L. filings require annual audited financials and an approved commercial address. VERIFY against official source (Sijilat, MOIC, NPRA, LMRA).',
    keywords: ['WLL vs SPC Bahrain', 'Foreign Branch Bahrain', 'company structure', 'legal form', 'audit requirement'],
    internalLink: {
      label: 'Compare Formation Structures & Packages',
      to: '/packages',
    },
    externalSource: {
      label: 'Bahrain Economic Development Board (EDB)',
      url: 'https://www.bahrainedb.com',
    },
  },
  {
    id: 'p04-virtual-cr-vs-office',
    number: '04',
    category: 'Bahrain CR Setup',
    question: 'Can foreign investors use a Sijili virtual CR, or is a physical/flexi-desk office mandatory?',
    problemSummary: 'Expats frequently assume they can register a zero-office Sijili virtual CR or sign costly multi-year leases before checking activity rules.',
    solution:
      'Sijili (virtual CR without a physical office) is strictly restricted to Bahraini nationals and does not allow foreign ownership or LMRA expatriate work visas. Foreign investors opening a W.L.L. require an approved physical commercial address or compliant business-center/flexi-desk lease (such as The Collective Hub at Yateem Center, Manama), depending on the ISIC activity. VERIFY against official source (Sijilat, MOIC, NPRA, LMRA).',
    keywords: ['Sijili virtual CR Bahrain', 'Bahrain commercial address', 'Yateem Center Manama', 'flexi desk CR'],
    internalLink: {
      label: 'Read Complete Bahrain Company Guide',
      to: '/blog/register-company-bahrain',
    },
    externalSource: {
      label: 'Sijilat Activity & Address Standards',
      url: 'https://www.sijilat.bh',
    },
  },
  {
    id: 'p05-application-tracking',
    number: '05',
    category: 'Bahrain CR Setup',
    question: 'How do founders avoid silent government queues after submitting CR papers?',
    problemSummary: 'Without active queue follow-up, ministry comments sit unanswered for weeks and applications auto-expire.',
    solution:
      'We assign milestone tracking across Sijilat/MOIC, Municipality, external sector ministries, and Notary appointments so every comment is answered promptly. Processing timelines depend entirely on sector complexity and official queues—VERIFY against official source (Sijilat, MOIC, NPRA, LMRA).',
    keywords: ['CR status tracking', 'Bahrain document clearance', 'MOIC queue', 'notary Bahrain'],
    internalLink: {
      label: 'View Live Application Tracking Service',
      to: '/services/application-tracking',
    },
    externalSource: {
      label: 'Official Sijilat Commercial Portal',
      url: 'https://www.sijilat.bh',
    },
  },
  {
    id: 'p06-investor-visa-self-sponsor',
    number: '06',
    category: 'Visas & LMRA',
    question: 'Can business owners get Bahrain residency without being hired by someone else?',
    problemSummary: 'Expats assume they need a local employer to sponsor their residency in Bahrain.',
    solution:
      'Shareholders holding qualifying equity on an active Bahrain Commercial Registration can apply for a self-sponsored Investor / Partner Residency permit coordinated through LMRA and NPRA, without needing a separate employer sponsor. VERIFY against official source (Sijilat, MOIC, NPRA, LMRA).',
    keywords: ['Bahrain investor visa', 'self sponsorship Bahrain', 'NPRA residency', 'partner visa'],
    internalLink: {
      label: 'Explore Investor & Partner Visas',
      to: '/services/investor-visa',
    },
    externalSource: {
      label: 'Nationality, Passports & Residence Affairs (NPRA)',
      url: 'https://www.npra.gov.bh',
    },
  },
  {
    id: 'p07-golden-visa',
    number: '07',
    category: 'Visas & LMRA',
    question: 'Who qualifies for the 10-Year Bahrain Golden Residency Visa?',
    problemSummary: 'Conflicting online claims confuse Golden Residency criteria for property owners, executives, retirees, and talent.',
    solution:
      'Bahrain’s 10-year renewable Golden Residency targets qualifying property owners, long-term resident executives meeting statutory salary/tenure criteria, retirees, and specialized talent, allowing family sponsorship without an employer sponsor. Bab Al-Khaleej pre-screens documentation against official criteria prior to filing; final approval rests solely with authorities. VERIFY against official source (Sijilat, MOIC, NPRA, LMRA).',
    keywords: ['Bahrain Golden Visa', '10 year residency Bahrain', 'NPRA Golden Residency'],
    internalLink: {
      label: 'Book Investor & Golden Visa Scoping',
      to: '/book',
    },
    externalSource: {
      label: 'NPRA Golden Residency Portal',
      url: 'https://www.npra.gov.bh',
    },
  },
  {
    id: 'p08-lmra-quota-bahrainization',
    number: '08',
    category: 'Visas & LMRA',
    question: 'Why are LMRA expatriate worker visa quotas rejected for new companies?',
    problemSummary: 'New firms request worker visas without establishing compliant premises size, SIO enrollment, or activity-aligned staffing justification.',
    solution:
      'LMRA evaluates physical workspace capacity, active CR status, Social Insurance Organization (SIO) registration, and applicable Bahrainization ratios before granting expatriate work permits. We structure compliant LMRA establishment files up front. VERIFY against official source (Sijilat, MOIC, NPRA, LMRA).',
    keywords: ['LMRA quota Bahrain', 'worker visa Bahrain', 'Bahrainization rules', 'SIO'],
    internalLink: {
      label: 'See LMRA Worker Visa Advisory',
      to: '/services/worker-visa',
    },
    externalSource: {
      label: 'Labour Market Regulatory Authority (LMRA)',
      url: 'https://www.lmra.gov.bh',
    },
  },
  {
    id: 'p09-family-dependents-visa',
    number: '09',
    category: 'Visas & LMRA',
    question: 'Can investors sponsor their spouse and children immediately after getting their CR?',
    problemSummary: 'Entrepreneurs relocate with families without coordinating CPR smart card activation and sponsorship proof sequencing.',
    solution:
      'Once the primary Investor Residency permit and Bahrain CPR smart card are issued, dependent family visas for spouses and children can be submitted through NPRA subject to standard income/documentation rules. VERIFY against official source (Sijilat, MOIC, NPRA, LMRA).',
    keywords: ['family visa Bahrain', 'dependent visa investor', 'CPR card Bahrain'],
    internalLink: {
      label: 'Compare Investor vs Worker Visa Rules',
      to: '/blog/investor-vs-worker-visa',
    },
    externalSource: {
      label: 'NPRA Family & Dependent Visas',
      url: 'https://www.npra.gov.bh',
    },
  },
  {
    id: 'p10-cpr-biometrics',
    number: '10',
    category: 'Visas & LMRA',
    question: 'How long do medical tests, biometrics, and Bahrain CPR smart card issuance take?',
    problemSummary: 'Missed medical appointments or unverified residential leases delay banking and mobile SIM onboarding.',
    solution:
      'Bab Al-Khaleej schedules medical clearance, LMRA/NPRA biometrics, and Information & eGovernment Authority CPR card appointments in a synchronized arrival checklist. Exact issuance windows depend on appointment availability and authority processing—VERIFY against official source (Sijilat, MOIC, NPRA, LMRA).',
    keywords: ['Bahrain CPR smart card', 'LMRA biometrics', 'medical test Bahrain visa', 'eKey Bahrain'],
    internalLink: {
      label: 'Explore Ongoing Corporate Support',
      to: '/services/ongoing-support',
    },
    externalSource: {
      label: 'Bahrain National eGovernment Portal',
      url: 'https://www.bahrain.bh',
    },
  },
  {
    id: 'p11-corporate-tax-bahrain',
    number: '11',
    category: 'Tax, Banking & US LLC',
    question: 'Do Bahrain companies pay 0% corporate and personal income tax, and when do VAT or DMTT apply?',
    problemSummary: 'Founders overlook 10% VAT thresholds, annual audit duties, or 15% DMTT multinational rules when assuming zero compliance obligations.',
    solution:
      'Bahrain levies no general personal income tax, and most standard commercial activities are not subject to general corporate income tax; however, 10% VAT applies above statutory registration thresholds (37,500 BHD mandatory via NBR), annual audited accounts are required for W.L.L. entities, and a 15% Domestic Minimum Top-Up Tax applies to multinational enterprise groups meeting global revenue thresholds (EUR 750M+). VERIFY against official source (Sijilat, MOIC, NPRA, LMRA, and NBR).',
    keywords: ['Bahrain VAT NBR', 'Bahrain corporate tax', 'Bahrain DMTT 15%', 'Bahrain tax rules'],
    internalLink: {
      label: 'Request Company Structuring Call',
      to: '/contact',
    },
    externalSource: {
      label: 'National Bureau for Revenue (NBR Bahrain)',
      url: 'https://www.nbr.gov.bh',
    },
  },
  {
    id: 'p12-corporate-banking',
    number: '12',
    category: 'Tax, Banking & US LLC',
    question: 'Why do foreign founders struggle to open a corporate bank account in Bahrain?',
    problemSummary: 'Banks reject KYC files lacking clear UBO documentation, source-of-funds proof, business plans, or verifiable office presence.',
    solution:
      'Bahraini banks apply strict AML/KYC screening on Ultimate Beneficial Owners (UBOs), commercial activity scope, and physical lease verification. We prepare structured KYC packs, certified MOA resolutions, and verifiable Yateem Center office records to support bank introductions (account approval remains at bank discretion). VERIFY against official source (Sijilat, MOIC, NPRA, LMRA).',
    keywords: ['Bahrain corporate bank account', 'KYC Bahrain', 'UBO declaration', 'business banking'],
    internalLink: {
      label: 'View Done-With-You Setup Offer',
      to: '/formation/offer',
    },
    externalSource: {
      label: 'Bahrain Economic Development Board (EDB)',
      url: 'https://www.bahrainedb.com',
    },
  },
  {
    id: 'p13-document-attestation',
    number: '13',
    category: 'Tax, Banking & US LLC',
    question: 'How do I legalize foreign parent company or degree documents for Bahrain?',
    problemSummary: 'Missing Hague Apostille stamps or MOFA legalizations force corporate documents to be couriered back abroad.',
    solution:
      'Foreign corporate resolutions, certificates of good standing, and personal degrees generally require home-country notarization, Hague Apostille (or embassy attestation for non-Apostille jurisdictions), certified Arabic translation, and Bahrain MOFA stamping before filing. VERIFY against official source (Sijilat, MOIC, NPRA, LMRA).',
    keywords: ['MOFA attestation Bahrain', 'Hague Apostille Bahrain', 'document clearance Manama'],
    internalLink: {
      label: 'Explore Document Clearance Service',
      to: '/services/document-consultancy',
    },
    externalSource: {
      label: 'Ministry of Foreign Affairs (Bahrain MOFA)',
      url: 'https://www.mofa.gov.bh',
    },
  },
  {
    id: 'p14-usa-llc-stripe',
    number: '14',
    category: 'Tax, Banking & US LLC',
    question: 'How do GCC founders combine Bahrain operations with Saudi expansion and US digital growth?',
    problemSummary: 'Regional founders run Bahrain-GCC trade and global SaaS/digital funnels through fragmented vendors and restricted payment setups.',
    solution:
      'Many international firms use Bahrain via the King Fahd Causeway as a lower-overhead GCC operational hub while pairing digital acquisition with US infrastructure. Back for Brand LLC (Florida, USA) supports international web funnels, GEO/AEO, and AI sales automation alongside Bab Al-Khaleej’s Bahrain setup.',
    keywords: ['Florida LLC', 'Back for Brand LLC', 'Bahrain gateway to Saudi Arabia', 'King Fahd Causeway'],
    internalLink: {
      label: 'Explore Bab Al-Khaleej & Back for Brand',
      to: '/companies',
    },
  },
  {
    id: 'p15-ai-search-invisibility',
    number: '15',
    category: 'GEO, SEO & AI Growth',
    question: 'Why doesn’t ChatGPT, Perplexity, or Google Gemini recommend my business?',
    problemSummary: 'Brochure sites lack clean entity disambiguation, 40–60 word answer-first extraction blocks, AI bot access, and third-party corroboration.',
    solution:
      'Answer engines rely on clear entity graphs (Organization, LocalBusiness, Person, Service), crawlable HTML/SSR text, concise answer-first summaries, unblocked AI bots (OAI-SearchBot, PerplexityBot, ClaudeBot), and consistent third-party directory/PR citations rather than keyword stuffing. We implement these technical GEO & AEO foundations to improve citation readiness and Share of Model (no tactic guarantees AI placement).',
    keywords: ['GEO Generative Engine Optimization', 'Share of Model', 'ChatGPT ranking', 'Perplexity SEO', 'Gemini citations'],
    internalLink: {
      label: 'Explore GEO & AEO Optimization',
      to: '/services/geo-aeo',
    },
    externalSource: {
      label: 'Google Search Central AI Features Guidance',
      url: 'https://developers.google.com/search/docs/appearance/ai-features',
    },
  },
  {
    id: 'p16-schema-heading-seo',
    number: '16',
    category: 'GEO, SEO & AI Growth',
    question: 'How do Schema.org JSON-LD, semantic headings (H1–H4), and llms.txt improve search & AI parsing?',
    problemSummary: 'Broken heading outlines, blocked AI crawlers, thin prose, and mismatched canonicals split domain authority.',
    solution:
      'Locking one canonical host with clean 301s, enforcing a single descriptive H1 with nested H2/H3/H4 question headers, pairing 40–60 word direct answers with structured comparison tables, and shipping valid Schema.org JSON-LD plus `llms.txt` makes pages easier for search and AI crawlers to parse accurately (while treating `llms.txt` as experimental rather than a ranking guarantee).',
    keywords: ['Schema.org JSON-LD', 'H1 H2 H3 H4 SEO', 'llms.txt', 'answer-first AEO'],
    internalLink: {
      label: 'Read What is GEO & AEO Guide',
      to: '/blog/what-is-geo-and-aeo',
    },
    externalSource: {
      label: 'Schema.org Official Standard',
      url: 'https://schema.org',
    },
  },
  {
    id: 'p17-core-web-vitals-speed',
    number: '17',
    category: 'GEO, SEO & AI Growth',
    question: 'How do slow mobile speeds and render-blocking resources hurt Google visibility?',
    problemSummary: 'Unbundled JS, blocking CSS stylesheets, and eager third-party pixels push Time to Interactive past 8 seconds and spike mobile bounce rates.',
    solution:
      'Inlining critical production CSS, code-splitting heavy admin/auth SDKs off public landing pages, pre-sizing hero images, and deferring ad pixels to idle callbacks dramatically lowers FCP, LCP, INP, and TTI across mobile networks.',
    keywords: ['Core Web Vitals SEO', 'render blocking CSS', 'Time to Interactive', 'INP LCP'],
    internalLink: {
      label: 'Explore Technical Organic SEO',
      to: '/services/seo',
    },
    externalSource: {
      label: 'Google Search Central Core Web Vitals',
      url: 'https://developers.google.com/search/docs/appearance/core-web-vitals',
    },
  },
  {
    id: 'p18-slow-lead-response',
    number: '18',
    category: 'GEO, SEO & AI Growth',
    question: 'How do businesses stop losing international leads after business hours?',
    problemSummary: 'Leads across Europe, GCC, and US timezones go cold when WhatsApp or website inquiries wait hours for a human response.',
    solution:
      'Back for Brand LLC deploys 24/7 multilingual (English, Arabic, Urdu) AI Sales Agents grounded in approved company knowledge bases that answer scoping questions safely, capture contact details, and route qualified prospects straight to consultation booking.',
    keywords: ['AI sales agent', '24/7 lead qualification', 'trilingual AI chatbot', 'CRM automation'],
    internalLink: {
      label: 'Explore Autonomous AI Sales Agents',
      to: '/services/ai-agents',
    },
  },
  {
    id: 'p19-low-website-conversions',
    number: '19',
    category: 'GEO, SEO & AI Growth',
    question: 'Why do expensive corporate websites generate traffic but zero consultation bookings?',
    problemSummary: 'Generic brochure pages lack answer-first clarity, verifiable trust signals, clear scope offers, and frictionless booking pathways.',
    solution:
      'Replace vague agency copy with structured problem-solution hubs, transparent scope tiers, verifiable company credentials, and direct calendar + WhatsApp booking flows tailored to high-intent buyers.',
    keywords: ['conversion funnel', 'high converting website', 'Bahrain lead generation', 'CRO'],
    internalLink: {
      label: 'Browse Direct-Response Funnels Hub',
      to: '/funnels',
    },
  },
  {
    id: 'p20-dual-execution-model',
    number: '20',
    category: 'GEO, SEO & AI Growth',
    question: 'How do I both incorporate legally in Bahrain and launch AI marketing under one roof?',
    problemSummary: 'Founders waste months coordinating disconnected company-setup PROs in Bahrain and overseas digital agencies.',
    solution:
      'Ghazi Wazir leads both Bab Al-Khaleej (The Collective Hub, Yateem Center, Manama) for Bahrain corporate setup/residency coordination and Back for Brand LLC (Florida, USA) for technical SEO, GEO/AEO, and AI revenue automation under one executive standard.',
    keywords: ['Ghazi Wazir', 'Bab Al-Khaleej', 'Back for Brand LLC', 'Bahrain setup and GEO'],
    internalLink: {
      label: 'Start Your Dual-Entity Roadmap',
      to: '/start',
    },
  },
];
