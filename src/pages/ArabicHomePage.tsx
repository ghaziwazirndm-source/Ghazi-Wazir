import { Link } from 'react-router-dom';
import { SEOHead } from '../components/SEOHead';
import { ThemeToggleButton } from '../components/ThemeToggleButton';
import {
  Building2,
  Globe,
  ShieldCheck,
  Calendar,
  Phone,
  ArrowLeft,
  CheckCircle2,
  ShieldAlert,
  MapPin
} from 'lucide-react';

export function ArabicHomePage() {
  const arabicFaqSchema = {
    '@type': 'FAQPage',
    '@id': 'https://ghazi-wazir.vercel.app/ar#faq',
    inLanguage: 'ar',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'كيف تبدأ شركة في البحرين بملكية أجنبية ١٠٠٪ مع باب الخليج؟',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'نساعد المستثمرين في اختيار الأنشطة التجارية المناسبة عبر بوابة سجلات، وتجهيز عقد التأسيس، وترتيب العنوان التجاري المعتمد. تخضع الأهلية النهائية والموافقات الرسمية للجهات المختصة في مملكة البحرين (يرجى التحقق من المصادر الرسمية: سجلات ووزارة الصناعة والتجارة).'
        }
      },
      {
        '@type': 'Question',
        name: 'ما هي الخدمات التي تقدمها باك فور براند (Back for Brand LLC)؟',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'تقدم شركة باك فور براند خدمات تحسين محركات التوليد والذكاء الاصطناعي (GEO و AEO)، وتحسين محركات البحث (SEO)، ووكلاء المبيعات الذكيين متعددي اللغات، وبناء مسارات التحويل الرقمية.'
        }
      }
    ]
  };

  return (
    <>
      <SEOHead
        title="تأسيس الشركات في البحرين والتسويق بالذكاء الاصطناعي | غازي وزير"
        description="خدمات تأسيس الشركات في البحرين وإقامات المستثمرين مع باب الخليج، وحلول GEO و AEO والذكاء الاصطناعي مع باك فور براند. احجز استشارتك."
        canonical="https://ghazi-wazir.vercel.app/ar"
        lang="ar"
        alternateEn="https://ghazi-wazir.vercel.app/"
        alternateAr="https://ghazi-wazir.vercel.app/ar"
        breadcrumbs={[
          { name: 'الرئيسية', item: 'https://ghazi-wazir.vercel.app/ar' }
        ]}
        schema={arabicFaqSchema}
      />

      <div className="py-12 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16" dir="rtl">
        {/* Language & Theme Switch Strip */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#e2e8f0] dark:border-[#1e293b]">
          <span className="text-xs font-semibold text-[#8c6d1f] dark:text-[#e2c06d]">
            النسخة العربية الرسمية &middot; غازي وزير
          </span>
          <div className="flex items-center gap-2">
            <ThemeToggleButton variant="inline" />
            <Link
              to="/"
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-white dark:bg-[#0f172a] border border-[#e2e8f0] dark:border-[#1e293b] hover:border-[#cbd5e1] dark:hover:border-[#e2c06d] text-xs font-semibold text-[#0f172a] dark:text-[#f8fafc] transition-colors"
            >
              <span>English Version</span>
              <ArrowLeft className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Hero Section */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6 text-right">
            <div className="tag inline-block">القيادة التنفيذية &middot; المنامة وفلوريدا</div>
            <h1 className="font-heading font-bold text-4xl sm:text-5xl text-[#0f172a] dark:text-[#f8fafc] leading-tight">
              تأسيس الشركات والاستشارات التنفيذية في البحرين{' '}
              <span className="text-gold-gradient">— للتأسيس والنمو والأتمتة.</span>
            </h1>
            <p className="text-base text-[#475569] dark:text-[#cbd5e1] leading-relaxed max-w-2xl">
              يقود غازي وزير شركتين متخصصتين بمعيار تنفيذي موحد: <strong className="text-[#0f172a] dark:text-[#f8fafc]">باب الخليج</strong> لتأسيس الشركات واستخراج السجل التجاري والإقامات في البحرين، و<strong className="text-[#0f172a] dark:text-[#f8fafc]">باك فور براند (Back for Brand LLC)</strong> لحلول البحث الذكي GEO و AEO ووكلاء المبيعات المؤتمتين.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                to="/book"
                className="btn-gold min-h-[48px] px-7 py-3.5 rounded-xl text-xs font-bold text-white dark:text-[#070b14] inline-flex items-center gap-2 shadow-md"
              >
                <Calendar className="w-4 h-4" />
                <span>احجز استشارة مجانية</span>
              </Link>
              <a
                href="https://wa.me/97334398754"
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[48px] px-6 py-3.5 rounded-xl bg-white dark:bg-[#0f172a] hover:bg-[#f8fafc] dark:hover:bg-[#1e293b] border border-[#cbd5e1] dark:border-[#334155] hover:border-[#0f172a] dark:hover:border-[#e2c06d] text-xs font-semibold text-[#0f172a] dark:text-[#f8fafc] inline-flex items-center gap-2 shadow-sm transition-colors"
              >
                <Phone className="w-4 h-4 text-[#8c6d1f] dark:text-[#e2c06d]" />
                <span>واتساب مباشر (+973 3439 8754)</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 flex justify-center">
            <div className="w-full max-w-sm bg-[#0f172a] border border-[#1e293b] rounded-3xl overflow-hidden shadow-[0_24px_50px_-15px_rgba(15,23,42,0.22)]">
              <img
                src="/ghazi-wazir-photo.jpg"
                alt="غازي وزير - الرئيس التنفيذي لباب الخليج وباك فور براند"
                width={400}
                height={500}
                className="w-full aspect-[4/5] object-cover"
              />
              <div className="p-5 space-y-1.5 bg-[#0f172a]">
                <div className="font-heading font-bold text-2xl text-[#e2c06d]">غازي وزير</div>
                <div className="text-xs text-[#e2c06d] font-semibold">الرئيس التنفيذي &middot; المنامة، البحرين</div>
                <div className="flex items-center gap-1.5 text-[11px] text-[#e2e8f0] pt-1">
                  <MapPin className="w-3.5 h-3.5 text-[#e2c06d]" />
                  <span>مركز يتيم (The Collective Hub)، المنامة &middot; هاتف: 34398754 973+</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Two Companies Breakdown */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <article className="card-luxury p-8 space-y-5 border-t-2 border-t-[#0f172a] dark:border-t-[#e2c06d]">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-[#8c6d1f] dark:text-[#e2c06d]">البحرين &middot; المنامة</span>
              <Building2 className="w-5 h-5 text-[#8c6d1f] dark:text-[#e2c06d]" />
            </div>
            <h2 className="font-heading font-bold text-2xl text-[#0f172a] dark:text-[#f8fafc]">
              باب الخليج لخدمات الأعمال وتخليص المعاملات
            </h2>
            <p className="text-xs text-[#475569] dark:text-[#cbd5e1] leading-relaxed">
              مؤسسة استشارية خاصة تساعد رواد الأعمال والمستثمرين في تجهيز ملفات تأسيس الشركات والسجل التجاري وطلبات الإقامة وتصاريح العمل وتصديق الوثائق.
            </p>
            <ul className="space-y-2.5 text-xs text-[#0f172a] dark:text-[#f8fafc]">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#8c6d1f] dark:text-[#e2c06d] flex-none mt-0.5" />
                <span>تأسيس الشركات والسجل التجاري (CR) عبر بوابة سجلات</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#8c6d1f] dark:text-[#e2c06d] flex-none mt-0.5" />
                <span>تنسيق تأشيرات المستثمرين والإقامات (NPRA) وتصاريح العمل (LMRA)</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#8c6d1f] dark:text-[#e2c06d] flex-none mt-0.5" />
                <span>تصديق المستندات والترجمة القانونية وصياغة عقود التأسيس</span>
              </li>
            </ul>
            <div className="pt-4 border-t border-[#e2e8f0] dark:border-[#1e293b] flex flex-wrap gap-3">
              <Link to="/services/business-registration" className="text-xs font-bold text-[#8c6d1f] dark:text-[#e2c06d] hover:underline">
                تفاصيل تأسيس الشركات &larr;
              </Link>
              <Link to="/services/investor-visa" className="text-xs font-bold text-[#0f172a] dark:text-[#f8fafc] hover:text-[#8c6d1f] dark:hover:text-[#e2c06d]">
                تأشيرات المستثمرين &larr;
              </Link>
            </div>
          </article>

          <article className="card-luxury p-8 space-y-5 border-t-2 border-t-[#8c6d1f]">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-[#8c6d1f] dark:text-[#e2c06d]">الولايات المتحدة والعالم</span>
              <Globe className="w-5 h-5 text-[#8c6d1f] dark:text-[#e2c06d]" />
            </div>
            <h2 className="font-heading font-bold text-2xl text-[#0f172a] dark:text-[#f8fafc]">
              باك فور براند (Back for Brand LLC)
            </h2>
            <p className="text-xs text-[#475569] dark:text-[#cbd5e1] leading-relaxed">
              وكالة تقنية مسجلة في فلوريدا تساعد الشركات على الظهور في محركات الإجابات والذكاء الاصطناعي وبناء وكلاء مبيعات مؤتمتين ومسارات تحويل عالية الكفاءة.
            </p>
            <ul className="space-y-2.5 text-xs text-[#0f172a] dark:text-[#f8fafc]">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#8c6d1f] dark:text-[#e2c06d] flex-none mt-0.5" />
                <span>تحسين محركات التوليد والإجابة (GEO و AEO) والبيانات المنظمة Schema</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#8c6d1f] dark:text-[#e2c06d] flex-none mt-0.5" />
                <span>تطوير وكلاء المبيعات بالذكاء الاصطناعي باللغتين العربية والإنجليزية</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#8c6d1f] dark:text-[#e2c06d] flex-none mt-0.5" />
                <span>التسويق الرقمي وإدارة مسارات المبيعات (Funnels) وربط أنظمة CRM</span>
              </li>
            </ul>
            <div className="pt-4 border-t border-[#e2e8f0] dark:border-[#1e293b] flex flex-wrap gap-3">
              <Link to="/services/geo-aeo" className="text-xs font-bold text-[#8c6d1f] dark:text-[#e2c06d] hover:underline">
                خدمات GEO و AEO &larr;
              </Link>
              <Link to="/services/ai-agents" className="text-xs font-bold text-[#0f172a] dark:text-[#f8fafc] hover:text-[#8c6d1f] dark:hover:text-[#e2c06d]">
                وكلاء الذكاء الاصطناعي &larr;
              </Link>
            </div>
          </article>
        </section>

        {/* Official Sources & Legal Notice */}
        <section className="card-luxury p-6 sm:p-8 space-y-4 bg-[#f8fafc] dark:bg-[#0b1220]">
          <div className="flex items-start gap-3">
            <ShieldAlert className="w-5 h-5 text-[#8c6d1f] dark:text-[#e2c06d] flex-none mt-0.5" />
            <div className="space-y-2 text-xs text-[#475569] dark:text-[#cbd5e1] leading-relaxed">
              <h2 className="text-sm font-bold text-[#0f172a] dark:text-[#f8fafc]">
                إفصاح رسمي والتحقق من المصادر الحكومية (VERIFY against official source)
              </h2>
              <p>
                باب الخليج وباك فور براند هي جهات استشارية خاصة وليست جهات حكومية أو مكاتب محاماة. تخضع جميع قوانين التملك الأجنبي والرسوم الحكومية وشروط التأشيرات والمدد الزمنية للتحديثات والقرارات الرسمية الصادرة عن الجهات المختصة في مملكة البحرين فقط:
              </p>
              <div className="flex flex-wrap gap-4 pt-1 font-semibold text-[#8c6d1f] dark:text-[#e2c06d]">
                <a href="https://www.sijilat.bh" target="_blank" rel="noopener noreferrer" className="hover:underline">بوابة سجلات (Sijilat)</a>
                <a href="https://www.moic.gov.bh" target="_blank" rel="noopener noreferrer" className="hover:underline">وزارة الصناعة والتجارة (MOIC)</a>
                <a href="https://www.lmra.gov.bh" target="_blank" rel="noopener noreferrer" className="hover:underline">هيئة تنظيم سوق العمل (LMRA)</a>
                <a href="https://www.npra.gov.bh" target="_blank" rel="noopener noreferrer" className="hover:underline">شؤون الجنسية والجوازات (NPRA)</a>
                <a href="https://www.nbr.gov.bh" target="_blank" rel="noopener noreferrer" className="hover:underline">الجهاز الوطني للإيرادات (NBR VAT)</a>
                <a href="https://www.bahrainedb.com" target="_blank" rel="noopener noreferrer" className="hover:underline">مجلس التنمية الاقتصادية (EDB)</a>
                <a href="https://developers.google.com/search" target="_blank" rel="noopener noreferrer" className="hover:underline">Google Search Central</a>
                <a href="https://schema.org" target="_blank" rel="noopener noreferrer" className="hover:underline">Schema.org</a>
              </div>
              <div className="pt-3 mt-2 border-t border-[#e2e8f0] dark:border-[#1e293b] flex flex-wrap gap-4 text-xs font-semibold text-[#0f172a] dark:text-[#f8fafc]">
                <Link to="/blog" className="hover:text-[#8c6d1f] dark:hover:text-[#e2c06d] hover:underline">المدونة والدراسات الاستراتيجية (100 مقال)</Link>
                <Link to="/blog#ecosystem-backlinks" className="hover:text-[#8c6d1f] dark:hover:text-[#e2c06d] hover:underline">دليل الروابط والمصادر الموثوقة</Link>
                <Link to="/top-20-problems" className="hover:text-[#8c6d1f] dark:hover:text-[#e2c06d] hover:underline">أهم 20 سؤالاً وحلاً</Link>
                <Link to="/packages" className="hover:text-[#8c6d1f] dark:hover:text-[#e2c06d] hover:underline">الباقات والخدمات</Link>
                <Link to="/companies" className="hover:text-[#8c6d1f] dark:hover:text-[#e2c06d] hover:underline">نبذة عن الشركتين</Link>
                <Link to="/contact" className="hover:text-[#8c6d1f] dark:hover:text-[#e2c06d] hover:underline">تواصل مع مكتب المنامة</Link>
                <Link to="/social" className="hover:text-[#8c6d1f] dark:hover:text-[#e2c06d] hover:underline">القنوات الرسمية</Link>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
