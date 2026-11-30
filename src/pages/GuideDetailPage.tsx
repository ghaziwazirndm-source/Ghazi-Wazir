import { useParams, Link, Navigate } from 'react-router-dom';
import { SEOHead } from '../components/SEOHead';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { GUIDE_DETAILS_BY_SLUG, SLUG_ALIASES } from '../data/bahrainAuthorityBlog';
import {
  Clock,
  ArrowRight,
  CheckCircle2,
  ShieldAlert,
  Sparkles,
  HelpCircle,
  ExternalLink,
  Link2,
} from 'lucide-react';

export function GuideDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const resolvedSlug = slug ? SLUG_ALIASES[slug] || slug : null;
  const guide = resolvedSlug ? GUIDE_DETAILS_BY_SLUG[resolvedSlug] : null;

  if (!guide) {
    return <Navigate to="/blog" replace />;
  }

  // Schema.org Graph combining BlogPosting, FAQPage, Author/Publisher References & External Citations
  const compositeSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BlogPosting',
        '@id': `https://ghazi-wazir.vercel.app/blog/${guide.slug}#article`,
        headline: guide.title,
        description: guide.lead,
        datePublished: guide.publishedDate,
        dateModified: guide.updatedDate,
        keywords: guide.keywords.join(', '),
        citation: guide.sources.map(s => s.url),
        author: {
          '@type': 'Person',
          '@id': 'https://ghazi-wazir.vercel.app/#person',
          name: 'Ghazi Wazir',
          jobTitle: 'CEO, Business Consultant & Technology Consultant',
          url: 'https://ghazi-wazir.vercel.app/',
        },
        publisher: {
          '@type': 'Person',
          '@id': 'https://ghazi-wazir.vercel.app/#person',
          name: 'Ghazi Wazir',
        },
        mainEntityOfPage: `https://ghazi-wazir.vercel.app/blog/${guide.slug}`,
        speakable: {
          '@type': 'SpeakableSpecification',
          cssSelector: ['#aeo-answer-box', '#guide-title'],
        },
      },
      {
        '@type': 'FAQPage',
        '@id': `https://ghazi-wazir.vercel.app/blog/${guide.slug}#faq`,
        mainEntity: guide.faqs.map(faq => ({
          '@type': 'Question',
          name: faq.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.a,
          },
        })),
      },
    ],
  };

  return (
    <>
      <SEOHead
        title={guide.seoTitle}
        description={guide.seoDescription}
        canonical={`https://ghazi-wazir.vercel.app/blog/${guide.slug}`}
        ogType="article"
        breadcrumbs={[
          { name: 'Home', item: '/' },
          { name: 'Executive Blog', item: '/blog' },
          { name: guide.title, item: `/blog/${guide.slug}` },
        ]}
        schema={compositeSchema}
      />

      <article className="py-12 sm:py-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <Breadcrumbs
          items={[
            { label: 'Home', to: '/' },
            { label: 'Executive Blog', to: '/blog' },
            { label: guide.title },
          ]}
        />

        {/* Article Header (H1) */}
        <header className="space-y-4">
          <div className="flex flex-wrap items-center gap-3 text-xs text-[#475569] dark:text-[#cbd5e1]">
            <span className="tag">{guide.category}</span>
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              <span>{guide.readTime}</span>
            </span>
            <span className="font-mono text-[11px]">Updated {guide.updatedDate}</span>
          </div>

          <h1
            id="guide-title"
            className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl text-[#0f172a] dark:text-[#f8fafc] leading-tight tracking-tight"
          >
            {guide.title}
          </h1>

          <p className="text-base sm:text-lg text-[#475569] dark:text-[#cbd5e1] leading-relaxed pt-2 border-l-2 border-[#b48a32] pl-4 italic">
            {guide.lead}
          </p>

          <div className="pt-4 flex flex-wrap items-center justify-between gap-4 text-xs text-[#475569] dark:text-[#cbd5e1]">
            <div className="flex items-center gap-3">
              <img
                src="/ghazi-wazir-photo.jpg"
                alt="Ghazi Wazir — CEO, Business Consultant & Technology Consultant"
                className="w-11 h-11 rounded-full object-cover border border-[#b48a32]"
              />
              <div>
                <span className="font-bold text-[#0f172a] dark:text-[#f8fafc] block">Ghazi Wazir</span>
                <span>{guide.authorRole}</span>
              </div>
            </div>

            <Link
              to="/blog#keywords-100"
              className="text-[11px] font-bold text-[#8c6d1f] dark:text-[#e2c06d] hover:underline"
            >
              Browse 100 Authority Keywords &rarr;
            </Link>
          </div>
        </header>

        {/* AEO / GEO Direct Answer Callout Block (H2 -> H3) */}
        <section
          id="aeo-answer-box"
          aria-labelledby="aeo-summary-title"
          className="card-luxury p-6 sm:p-8 bg-white dark:bg-[#0f172a] border border-[#cbd5e1] dark:border-[#334155] relative overflow-hidden space-y-4"
        >
          <div className="flex items-center justify-between flex-wrap gap-2">
            <h2
              id="aeo-summary-title"
              className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#8c6d1f] dark:text-[#e2c06d]"
            >
              <Sparkles className="w-4 h-4 text-[#8c6d1f] dark:text-[#e2c06d]" />
              <span>Executive Answer &amp; AI Engine Summary (AEO / GEO)</span>
            </h2>
            <span className="text-[10px] font-mono text-[#475569] dark:text-[#cbd5e1] bg-[#f8fafc] dark:bg-[#0b1220] px-2.5 py-1 rounded border border-[#e2e8f0] dark:border-[#1e293b]">
              Schema Verified &middot; H1–H4 Compliant
            </span>
          </div>

          <p className="text-sm sm:text-base text-[#0f172a] dark:text-[#f8fafc] font-medium leading-relaxed bg-[#f8fafc] dark:bg-[#0b1220] p-5 rounded-xl border border-[#e2e8f0] dark:border-[#1e293b]">
            {guide.aeoDirectAnswer}
          </p>

          <div className="space-y-2 pt-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#8c6d1f] dark:text-[#e2c06d]">
              Key Strategic Takeaways
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-[#475569] dark:text-[#cbd5e1]">
              {guide.keyTakeaways.map((takeaway, tIdx) => (
                <li
                  key={tIdx}
                  className="flex items-start gap-2 bg-white dark:bg-[#0f172a] p-3 rounded-lg border border-[#e2e8f0] dark:border-[#1e293b]"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#8c6d1f] dark:text-[#e2c06d] flex-none mt-0.5" />
                  <span className="text-[#0f172a] dark:text-[#f8fafc] leading-snug">{takeaway}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Article Body (H2 -> H3 -> H4 Hierarchy) */}
        <div className="space-y-10 text-sm sm:text-base text-[#0f172a] dark:text-[#f8fafc] leading-relaxed">
          {guide.sections.map((sec, idx) => (
            <section key={idx} className="space-y-5">
              <h2 className="font-heading font-bold text-2xl text-[#8c6d1f] dark:text-[#e2c06d] pt-2">
                {sec.heading}
              </h2>
              {sec.body.map((p, pIdx) => (
                <p key={pIdx} className="text-[#475569] dark:text-[#cbd5e1] leading-relaxed">
                  {p}
                </p>
              ))}

              {sec.subsections &&
                sec.subsections.map((sub, sIdx) => (
                  <div
                    key={sIdx}
                    className="p-5 rounded-2xl bg-[#f8fafc] dark:bg-[#0b1220] border border-[#e2e8f0] dark:border-[#1e293b] space-y-3"
                  >
                    <h3 className="font-heading font-bold text-lg text-[#0f172a] dark:text-[#f8fafc]">
                      {sub.h3Title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#475569] dark:text-[#cbd5e1] leading-relaxed">
                      {sub.text}
                    </p>
                    {sub.h4Points && sub.h4Points.length > 0 && (
                      <div className="space-y-2 pt-1">
                        {sub.h4Points.map((pt, ptIdx) => {
                          const [label, ...rest] = pt.split(':');
                          return (
                            <div key={ptIdx} className="pl-3 border-l-2 border-[#b48a32]/60 space-y-0.5">
                              <h4 className="text-xs font-bold text-[#0f172a] dark:text-[#e2c06d]">
                                {label}
                              </h4>
                              {rest.length > 0 && (
                                <p className="text-xs text-[#475569] dark:text-[#cbd5e1]">
                                  {rest.join(':').trim()}
                                </p>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                ))}

              {sec.checklist && (
                <div className="p-6 bg-white dark:bg-[#0f172a] rounded-2xl border border-[#e2e8f0] dark:border-[#1e293b] space-y-3 mt-4">
                  <h3 className="font-heading font-bold text-sm text-[#8c6d1f] dark:text-[#e2c06d] uppercase tracking-wider">
                    Key Execution Checklist
                  </h3>
                  <ul className="space-y-2 text-xs text-[#0f172a] dark:text-[#f8fafc]">
                    {sec.checklist.map((item, cIdx) => (
                      <li key={cIdx} className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-[#8c6d1f] dark:text-[#e2c06d] flex-none mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </section>
          ))}
        </div>

        {/* Internal Cross-Links & External Verified Sources (H2 -> H3 -> H4) */}
        <section aria-labelledby="links-and-sources-heading" className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="card-luxury p-6 space-y-4">
            <h2 id="links-and-sources-heading" className="font-heading font-bold text-lg text-[#0f172a] dark:text-[#f8fafc] flex items-center gap-2">
              <Link2 className="w-4 h-4 text-[#8c6d1f] dark:text-[#e2c06d]" />
              <span>Related Services &amp; Guides (Internal)</span>
            </h2>
            <div className="space-y-2.5">
              {guide.internalLinks.map(link => (
                <Link
                  key={link.to + link.label}
                  to={link.to}
                  className="flex items-center justify-between p-3 rounded-xl bg-[#f8fafc] dark:bg-[#0b1220] border border-[#e2e8f0] dark:border-[#1e293b] hover:border-[#b48a32] transition-colors text-xs"
                >
                  <div>
                    <h3 className="font-bold text-[#0f172a] dark:text-[#f8fafc]">{link.label}</h3>
                    <h4 className="text-[10px] text-[#8c6d1f] dark:text-[#e2c06d] uppercase font-semibold">
                      {link.type}
                    </h4>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#8c6d1f] dark:text-[#e2c06d]" />
                </Link>
              ))}
            </div>
          </div>

          <div className="card-luxury p-6 space-y-4">
            <h2 className="font-heading font-bold text-lg text-[#0f172a] dark:text-[#f8fafc] flex items-center gap-2">
              <ExternalLink className="w-4 h-4 text-[#8c6d1f] dark:text-[#e2c06d]" />
              <span>Authoritative External Sources</span>
            </h2>
            <div className="space-y-2.5">
              {guide.sources.map(src => (
                <a
                  key={src.url}
                  href={src.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block p-3 rounded-xl bg-[#f8fafc] dark:bg-[#0b1220] border border-[#e2e8f0] dark:border-[#1e293b] hover:border-[#b48a32] transition-colors space-y-1"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-xs font-bold text-[#0f172a] dark:text-[#f8fafc]">{src.name}</h3>
                    <ExternalLink className="w-3.5 h-3.5 text-[#8c6d1f] dark:text-[#e2c06d] shrink-0" />
                  </div>
                  <h4 className="text-[11px] text-[#475569] dark:text-[#cbd5e1]">{src.note}</h4>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* In-Guide FAQ Section (AEO Schema Backed) */}
        <section aria-labelledby="guide-faq-heading" className="card-luxury p-8 space-y-6">
          <div className="flex items-center gap-2">
            <HelpCircle className="w-5 h-5 text-[#8c6d1f] dark:text-[#e2c06d]" />
            <h2 id="guide-faq-heading" className="font-heading font-bold text-xl text-[#0f172a] dark:text-[#f8fafc]">
              Frequently Asked Questions (AEO Answers)
            </h2>
          </div>
          <div className="space-y-4">
            {guide.faqs.map((faq, fIdx) => (
              <div
                key={fIdx}
                className="p-5 bg-[#f8fafc] dark:bg-[#0b1220] rounded-xl border border-[#e2e8f0] dark:border-[#1e293b] space-y-2"
              >
                <h3 className="font-heading font-bold text-sm text-[#0f172a] dark:text-[#f8fafc]">
                  {faq.q}
                </h3>
                <p className="text-xs text-[#475569] dark:text-[#cbd5e1] leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Regulatory disclaimer */}
        <div className="card-luxury p-6 flex items-start gap-3 text-xs text-[#475569] dark:text-[#cbd5e1] bg-[#f8fafc] dark:bg-[#0b1220]">
          <ShieldAlert className="w-5 h-5 text-[#8c6d1f] dark:text-[#e2c06d] flex-none mt-0.5" />
          <p>
            <strong>Regulatory Disclaimer &amp; Verification:</strong> This guide is prepared for informational business education only and is not legal advice. All company formation rules, government fees, visa requirements, and timelines must be confirmed independently —{' '}
            <strong>VERIFY against official source (Sijilat, MOIC, NPRA, LMRA, NBR)</strong>.
          </p>
        </div>

        {/* Contextual CTA Box */}
        <div className="card-luxury p-8 sm:p-10 border-gold-glow text-center space-y-4">
          <h2 className="font-heading font-bold text-2xl text-[#0f172a] dark:text-[#f8fafc]">
            Work With Ghazi Wazir (Business &amp; Technology Consultant)
          </h2>
          <p className="text-xs text-[#475569] dark:text-[#cbd5e1] max-w-md mx-auto">
            Book a 1-on-1 strategy session to launch your Bahrain Commercial Registration via Bab Al-Khaleej or deploy AI, GEO, AEO &amp; high-speed SEO systems via Back for Brand LLC.
          </p>
          <div className="pt-2 flex flex-wrap justify-center gap-3">
            <Link
              to="/book"
              className="btn-gold px-8 py-3.5 rounded-xl text-xs font-bold uppercase tracking-wider text-white dark:text-[#070b14] transition-all"
            >
              Book Consultation With Ghazi
            </Link>
            <Link
              to="/blog"
              className="px-6 py-3.5 rounded-xl border border-[#cbd5e1] dark:border-[#334155] text-xs font-semibold text-[#0f172a] dark:text-[#f8fafc] hover:border-[#0f172a] dark:hover:border-[#e2c06d] transition-colors"
            >
              All 10 Guides &amp; 100 Keywords
            </Link>
          </div>
        </div>
      </article>
    </>
  );
}
