import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { SEOHead } from '../../components/SEOHead';
import { Breadcrumbs } from '../../components/Breadcrumbs';
import { api } from '../../services/api';
import { Printer, CheckSquare, Square, ShieldAlert } from 'lucide-react';
import { FunnelSalesAgent } from '../../components/FunnelSalesAgent';
import { AuthorityLinksBar } from '../../components/AuthorityLinksBar';

interface StepData {
  number: number;
  title: string;
  items: string[];
}

const BLUEPRINT_STEPS: StepData[] = [
  {
    number: 1,
    title: 'Step 1: Decide Your Business Plan & Activity',
    items: [
      'Define exactly what your business will sell, to whom, and your revenue model',
      'Select your specific ISIC commercial activity code (trading, consulting, technology, etc.)',
      'Decide whether you will incorporate as a solo founder or with equity partners',
      'Establish your initial operating budget and target operational launch date',
    ],
  },
  {
    number: 2,
    title: 'Step 2: Choose Your Bahrain Legal Form',
    items: [
      'Compare company types in Bahrain (W.L.L. vs. branch of foreign company vs. sole proprietorship)',
      'Confirm whether your chosen commercial activity permits 100% full foreign ownership',
      'Structure shareholder equity percentages and liability parameters',
      'Verify requirements with a qualified Bahrain corporate adviser before paying ministry fees',
    ],
  },
  {
    number: 3,
    title: 'Step 3: Commercial Name & Shareholder Documents',
    items: [
      'Select 3 proposed commercial trade names in order of preference adhering to MOIC guidelines',
      'Verify that proposed names are available and not already trademarked in the Kingdom',
      'Prepare high-resolution color passport copies (min. 6 months validity) for all shareholders',
      'Gather verified proof of residential address (utility bill / bank statement within 90 days)',
    ],
  },
  {
    number: 4,
    title: 'Step 4: Sijilat Registration & Commercial Lease',
    items: [
      'File the commercial registration application through Sijilat (national portal)',
      'Obtain external regulatory approvals if required (Central Bank, NHRA, Telecommunications)',
      'Draft and sign the corporate Memorandum of Association (MOA) at the notary',
      'Secure a verified commercial lease address (office, business center, or incubator) approved by municipality',
    ],
  },
  {
    number: 5,
    title: 'Step 5: Visas, CPR Cards & LMRA Workforce',
    items: [
      'Determine how many foreign staff members you require and calculate LMRA quota parameters',
      'Apply for self-sponsorship Investor / Partner Visas or employee work permits',
      'Complete Bahrain biometric fingerprinting, pre-employment medical examinations, and CPR smart card issuance',
      'Enroll your enterprise and workforce with the Social Insurance Organization (SIO)',
    ],
  },
  {
    number: 6,
    title: 'Step 6: Corporate Banking & Tax Compliance',
    items: [
      'Prepare your attested corporate resolution and CR certificate packet for the bank',
      'Open your commercial corporate bank account with an authorized Bahraini retail bank',
      'Establish compliant bookkeeping, chart of accounts, and invoicing standards',
      'Check National Bureau for Revenue (NBR) Value Added Tax (VAT) registration threshold requirements',
    ],
  },
  {
    number: 7,
    title: 'Step 7: Launch & Acquire Your First Clients',
    items: [
      'Establish an authoritative search & conversion presence highlighting your service catalog',
      'Establish your verified Google Business Profile in Manama',
      'Deploy basic technical and programmatic SEO so corporate buyers find you organically',
      'Structure your semantic entity data for GEO & AEO so ChatGPT and Perplexity recommend your firm',
      'Deploy an autonomous 24/7 AI sales agent to qualify incoming leads and book discovery calls',
    ],
  },
];

export function FormationBlueprintPage() {
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});

  useEffect(() => {
    api.trackFunnelEvent('/formation/blueprint', 'view', { service: 'Statutory 7-Step Blueprint' });
  }, []);

  const toggleCheck = (id: string) => {
    setCheckedItems(prev => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <>
      <SEOHead
        title="7-Step Bahrain Setup Blueprint Checklist | Ghazi Wazir"
        description="Follow our 7-step Bahrain company formation checklist from ISIC selection and Sijilat CR to banking & visas. Start your checklist now."
        canonical="https://ghazi-wazir.vercel.app/formation/blueprint"
        breadcrumbs={[
          { name: 'Home', item: '/' },
          { name: 'Formation', item: '/formation' },
          { name: '7-Step Blueprint', item: '/formation/blueprint' },
        ]}
      />

      <div className="py-12 sm:py-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <Breadcrumbs
          items={[
            { label: 'Home', to: '/' },
            { label: 'Formation', to: '/formation' },
            { label: '7-Step Blueprint' },
          ]}
        />
        {/* Top Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#e2e8f0] dark:border-[#1e293b]">
          <div>
            <div className="tag inline-block mb-1">Interactive Action Guide</div>
            <h1 className="font-heading font-black text-2xl sm:text-4xl text-[#0f172a] dark:text-[#f8fafc]">
              The Bahrain Company Formation Blueprint
            </h1>
            <p className="text-xs text-[#475569] dark:text-[#cbd5e1] mt-1">
              Follow and check off each step sequentially to ensure an error-free corporate launch.
            </p>
          </div>

          <button
            type="button"
            onClick={handlePrint}
            className="flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#cbd5e1]/60 dark:border-[#334155]/60 text-xs font-bold text-[#8c6d1f] dark:text-[#e2c06d] hover:bg-[#f1f5f9] dark:hover:bg-[#1e293b] transition-colors print:hidden"
          >
            <Printer className="w-4 h-4" />
            <span>Print / Save as PDF</span>
          </button>
        </div>

        {/* 7 Interactive Steps */}
        <div className="space-y-6">
          {BLUEPRINT_STEPS.map(step => (
            <div key={step.number} className="card-luxury p-6 sm:p-8 space-y-4">
              <div className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-lg bg-[#f1f5f9] dark:bg-[#1e293b] border border-[#cbd5e1]/50 dark:border-[#334155]/50 text-[#8c6d1f] dark:text-[#e2c06d] font-heading font-bold text-sm flex items-center justify-center">
                  0{step.number}
                </span>
                <h2 className="font-heading font-bold text-lg text-[#0f172a] dark:text-[#f8fafc]">
                  {step.title}
                </h2>
              </div>

              <div className="space-y-2.5 pt-2">
                {step.items.map((item, idx) => {
                  const itemId = `s${step.number}-i${idx}`;
                  const isChecked = !!checkedItems[itemId];
                  return (
                    <button
                      key={itemId}
                      type="button"
                      onClick={() => toggleCheck(itemId)}
                      className={`w-full text-left p-3.5 rounded-xl border flex items-start gap-3 transition-colors ${
                        isChecked
                          ? 'bg-[#f1f5f9]/60 dark:bg-[#1e293b]/60 border-[#cbd5e1]/40 dark:border-[#334155]/40 text-[#0f172a] dark:text-[#f8fafc]'
                          : 'bg-[#f8fafc] dark:bg-[#0b1220] border-[#e2e8f0] dark:border-[#1e293b] text-[#475569] dark:text-[#cbd5e1] hover:border-[#8c6d1f] dark:hover:border-[#e2c06d]'
                      }`}
                    >
                      {isChecked ? (
                        <CheckSquare className="w-4 h-4 text-[#0f172a] dark:text-[#f8fafc] flex-none mt-0.5" />
                      ) : (
                        <Square className="w-4 h-4 text-[#475569] dark:text-[#cbd5e1] flex-none mt-0.5" />
                      )}
                      <span className={`text-xs sm:text-sm leading-relaxed ${isChecked ? 'line-through text-[#475569] dark:text-[#cbd5e1]' : ''}`}>
                        {item}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Disclaimer */}
        <div className="card-luxury p-6 flex items-start gap-3 text-xs text-[#475569] dark:text-[#cbd5e1] bg-[#f8fafc] dark:bg-[#0b1220]">
          <ShieldAlert className="w-5 h-5 text-[#8c6d1f] dark:text-[#e2c06d] flex-none mt-0.5" />
          <p>
            General business roadmap only; not legal counsel. Ministry fees, office requirements, 100% foreign ownership eligibility, and LMRA levies vary by activity — <strong>VERIFY against official source</strong> (
            <a href="https://www.sijilat.bh" target="_blank" rel="noopener noreferrer" className="underline text-[#8c6d1f] dark:text-[#e2c06d] font-semibold">Sijilat</a>,{' '}
            <a href="https://www.moic.gov.bh" target="_blank" rel="noopener noreferrer" className="underline text-[#8c6d1f] dark:text-[#e2c06d] font-semibold">MOIC</a>,{' '}
            <a href="https://www.npra.gov.bh" target="_blank" rel="noopener noreferrer" className="underline text-[#8c6d1f] dark:text-[#e2c06d] font-semibold">NPRA</a>,{' '}
            <a href="https://www.lmra.gov.bh" target="_blank" rel="noopener noreferrer" className="underline text-[#8c6d1f] dark:text-[#e2c06d] font-semibold">LMRA</a>
            ) before financial deployment.
          </p>
        </div>

        {/* Interactive AI Blueprint Consultant */}
        <div className="print:hidden">
          <FunnelSalesAgent
            funnelSlug="/formation/blueprint"
            serviceName="Bahrain Company Formation Blueprint"
            companyName="Bab Al-Khaleej"
            defaultQuestions={[
              'Which legal structure allows 100% foreign ownership in Bahrain?',
              'What are the mandatory documents for Sijilat CR registration?',
              'How long does an Investor Visa take after CR issuance?',
              'Can I connect with Ghazi Wazir directly on WhatsApp?'
            ]}
          />
        </div>

        {/* Want This Done With You CTA Banner */}
        <div className="card-luxury p-8 sm:p-10 border-gold-glow text-center space-y-4 print:hidden">
          <div className="tag inline-block">Done-With-You Corporate Execution</div>
          <h3 className="font-heading font-bold text-2xl text-[#0f172a] dark:text-[#f8fafc]">
            Want Bab Al-Khaleej to Handle This For You?
          </h3>
          <p className="text-xs sm:text-sm text-[#475569] dark:text-[#cbd5e1] max-w-lg mx-auto">
            We review your business plan, audit your shareholder documentation, coordinate Sijilat filings, and prepare investor visa files thoroughly to help avoid preventable rejections.
          </p>
          <div className="pt-2">
            <Link
              to="/formation/offer"
              className="btn-gold inline-flex items-center gap-2 px-8 py-4 rounded-full text-xs font-bold uppercase tracking-wider text-white dark:text-[#070b14] shadow-2xl"
            >
              <span>Explore Done-With-You Setup Offer &rarr;</span>
            </Link>
          </div>
        </div>

        <div className="print:hidden">
          <AuthorityLinksBar scope="bahrain" excludePath="/formation/blueprint" />
        </div>
      </div>
    </>
  );
}
