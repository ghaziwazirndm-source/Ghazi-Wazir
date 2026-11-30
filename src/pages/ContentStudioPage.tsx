import { SEOHead } from '../components/SEOHead';
import { ContentStudio } from '../components/ContentStudio';
import { useToast } from '../context/ToastContext';
import { Link } from 'react-router-dom';
import { Activity, ArrowRight, ShieldCheck } from 'lucide-react';

export function ContentStudioPage() {
  const { showToast } = useToast();

  const handleNotify = (msg: string, type: 'success' | 'error' | 'info') => {
    showToast({
      title: type === 'success' ? 'Content Autopilot' : type === 'error' ? 'Autopilot Error' : 'Autopilot Update',
      message: msg,
      type: type === 'error' ? 'error' : 'success',
      theme: 'sapphire'
    });
  };

  return (
    <>
      <SEOHead
        title="All-Platform Content Studio & AI Autopilot | Ghazi Wazir"
        description="Cross-platform content management, AI generation, and autonomous syndication across LinkedIn, X/Twitter, Instagram, TikTok, Google Business, and GEO blogs."
        noindex={true}
      />

      <div className="py-10 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Top Breadcrumb Bar */}
        <div className="flex items-center justify-between text-xs text-[#475569] dark:text-[#cbd5e1]">
          <div className="flex items-center gap-2">
            <Link to="/" className="hover:text-[#0f172a] dark:hover:text-white">Home</Link>
            <span>/</span>
            <span className="text-[#0f172a] dark:text-[#f8fafc] font-bold">Content Studio & AI Autopilot</span>
          </div>

          <Link
            to="/admin"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white dark:bg-[#0f172a] hover:bg-[#f1f5f9] dark:hover:bg-[#1e293b] border border-[#e2e8f0] dark:border-[#1e293b] text-xs font-semibold text-[#0f172a] dark:text-[#f8fafc] transition-colors"
          >
            <Activity className="w-3.5 h-3.5 text-[#0f172a] dark:text-[#f8fafc]" />
            <span>Open CEO Command Center &rarr;</span>
          </Link>
        </div>

        {/* Dedicated Content Studio & Autopilot Interface */}
        <ContentStudio onNotify={handleNotify} standalone={true} />
      </div>
    </>
  );
}
