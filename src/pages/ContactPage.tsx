import { useState } from 'react';
import { Link } from 'react-router-dom';
import { SEOHead } from '../components/SEOHead';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { api } from '../services/api';
import { useToast } from '../context/ToastContext';
import { useABTheme } from '../context/ABThemeContext';
import { Phone, PhoneCall, MapPin, Send, CheckCircle2, AlertCircle, Calendar } from 'lucide-react';
import { ProtectedEmailButton } from '../components/ProtectedEmailButton';
import { AuthorityLinksBar } from '../components/AuthorityLinksBar';

export function ContactPage() {
  const { variantId, recordConversion } = useABTheme();
  const { success, error } = useToast();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState('General Corporate Inquiry');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [consent, setConsent] = useState(false);

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!consent) {
      setErrorMsg('Please confirm your consent to be contacted.');
      error('Consent Required', 'Please confirm your consent to be contacted.', 'crimson');
      return;
    }

    setLoading(true);
    setErrorMsg('');

    try {
      await api.submitLead({
        name,
        email,
        phone,
        service,
        message,
        honeypot,
        consent,
        abVariant: variantId
      });
      recordConversion('lead');
      setSubmitted(true);
      success(
        'Inquiry Dispatched to Ghazi Wazir',
        'Your commercial inquiry has been logged in the CEO Unified Inbox and emailed to advisory leadership.',
        variantId === 'variant_modern_emerald' ? 'emerald' : 'sapphire'
      );
    } catch (err: any) {
      setErrorMsg(err.message || 'Submission failed. Please try again.');
      error('Submission Error', err.message || 'Submission failed. Please try again.', 'crimson');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <SEOHead
        title="Contact Ghazi Wazir | Manama Office & WhatsApp"
        description="Contact Ghazi Wazir at The Collective Hub, Yateem Center, Manama (+973 3439 8754 / WhatsApp +973 3439 8754). Send an inquiry today."
        canonical="https://ghazi-wazir.vercel.app/contact"
        breadcrumbs={[
          { name: 'Home', item: '/' },
          { name: 'Contact', item: '/contact' },
        ]}
      />

      <div className="py-12 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        <Breadcrumbs
          items={[
            { label: 'Home', to: '/' },
            { label: 'Contact Executive Office' },
          ]}
        />
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="tag inline-block">Direct Executive Communication</div>
          <h1 className="font-heading font-black text-4xl sm:text-5xl text-[#0f172a] dark:text-[#f8fafc]">
            Get in Touch with <span className="text-gold-gradient">Ghazi Wazir</span>
          </h1>
          <p className="text-base text-[#475569] dark:text-[#cbd5e1] leading-relaxed">
            Reach out via verified WhatsApp, send an email, or submit a detailed corporate inquiry. All correspondence is handled confidentially by Ghazi Wazir and the executive team.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Contact Details Column */}
          <div className="lg:col-span-5 space-y-6">
            {/* Direct Cards */}
            <div className="card-luxury p-6 space-y-4">
              <h2 className="font-heading font-bold text-lg text-[#0f172a] dark:text-[#f8fafc]">
                Direct Contacts
              </h2>

              <div className="space-y-4 text-xs">
                <a
                  href="https://wa.me/97334398754"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-start gap-3 p-3.5 rounded-xl border border-[#e2e8f0] dark:border-[#1e293b] bg-[#f8fafc] dark:bg-[#0b1220] hover:border-[#cbd5e1] dark:hover:border-[#e2c06d] transition-colors"
                >
                  <Phone className="w-5 h-5 text-[#0f172a] dark:text-[#f8fafc] flex-none mt-0.5" />
                  <div>
                    <span className="font-bold text-[#0f172a] dark:text-[#f8fafc] text-sm block">WhatsApp VIP</span>
                    <span className="text-[#475569] dark:text-[#cbd5e1]">+973 3439 8754 (Immediate messaging)</span>
                  </div>
                </a>

                <a
                  href="tel:+97334398754"
                  className="flex items-start gap-3 p-3.5 rounded-xl border border-[#e2e8f0] dark:border-[#1e293b] bg-[#f8fafc] dark:bg-[#0b1220] hover:border-[#cbd5e1] dark:hover:border-[#e2c06d] transition-colors"
                >
                  <PhoneCall className="w-5 h-5 text-[#8c6d1f] dark:text-[#e2c06d] flex-none mt-0.5" />
                  <div>
                    <span className="font-bold text-[#0f172a] dark:text-[#f8fafc] text-sm block">Manama Office Line</span>
                    <span className="text-[#475569] dark:text-[#cbd5e1]">+973 3439 8754 (Yateem Center Direct)</span>
                  </div>
                </a>

                <ProtectedEmailButton variant="card" />
              </div>
            </div>

            {/* Entity Locations */}
            <div className="card-luxury p-6 space-y-4 text-xs text-[#475569] dark:text-[#cbd5e1]">
              <h2 className="font-heading font-bold text-lg text-[#0f172a] dark:text-[#f8fafc]">
                Corporate Locations
              </h2>

              <div className="space-y-3">
                <div className="p-3.5 bg-[#f8fafc] dark:bg-[#0b1220] rounded-xl border border-[#e2e8f0] dark:border-[#1e293b] space-y-1">
                  <strong className="text-[#0f172a] dark:text-[#f8fafc] flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#8c6d1f] dark:text-[#e2c06d]" />
                    <span>Bab Al-Khaleej (Bahrain)</span>
                  </strong>
                  <p className="text-[#0f172a] dark:text-[#f8fafc] font-medium">The Collective Hub, Yateem Center</p>
                  <p>Manama, Kingdom of Bahrain</p>
                  <p className="text-[11px] text-[#8c6d1f] dark:text-[#e2c06d] pt-0.5">
                    Direct Office: <a href="tel:+97334398754" className="hover:underline font-semibold">+973 3439 8754</a>
                  </p>
                </div>

                <div className="p-3.5 bg-[#f8fafc] dark:bg-[#0b1220] rounded-xl border border-[#e2e8f0] dark:border-[#1e293b]">
                  <strong className="text-[#0f172a] dark:text-[#f8fafc] block mb-1">Back for Brand LLC (USA)</strong>
                  <p>State of Florida, United States of America</p>
                </div>
              </div>
            </div>

            <div className="p-6 bg-white dark:bg-[#0f172a] rounded-2xl border border-[#e2e8f0] dark:border-[#1e293b] text-center space-y-3">
              <span className="text-xs text-[#475569] dark:text-[#cbd5e1]">Prefer to schedule a direct 1-on-1 consultation?</span>
              <div>
                <Link to="/book" className="btn-gold inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider text-white dark:text-[#070b14]">
                  <Calendar className="w-4 h-4" />
                  <span>Open Calendar</span>
                </Link>
              </div>
              <div className="pt-3 border-t border-[#e2e8f0] dark:border-[#1e293b] flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-[11px] font-semibold text-[#8c6d1f] dark:text-[#e2c06d]">
                <Link to="/blog" className="hover:underline">Blog &amp; Backlinks</Link>
                <Link to="/packages" className="hover:underline">Service Packages</Link>
                <Link to="/companies" className="hover:underline">Two Companies</Link>
                <Link to="/social" className="hover:underline">Social Hub</Link>
              </div>
            </div>
          </div>

          {/* Form Column */}
          <div className="lg:col-span-7">
            <div className="card-luxury p-8 sm:p-10 border-gold-glow">
              {submitted ? (
                <div className="text-center py-12 space-y-4">
                  <div className="w-16 h-16 rounded-full bg-[#f1f5f9] dark:bg-[#1e293b] border border-[#cbd5e1] dark:border-[#334155] flex items-center justify-center mx-auto mb-2">
                    <CheckCircle2 className="w-8 h-8 text-[#0f172a] dark:text-[#f8fafc]" />
                  </div>
                  <h2 className="font-heading font-bold text-2xl text-[#0f172a] dark:text-[#f8fafc]">
                    Inquiry Received
                  </h2>
                  <p className="text-sm text-[#475569] dark:text-[#cbd5e1] max-w-md mx-auto">
                    Your inquiry has been stored directly in the CEO Command Center. Ghazi Wazir or an authorized senior associate will respond to you promptly.
                  </p>
                  <div className="pt-4">
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="px-6 py-2.5 rounded-full border border-[#e2e8f0] dark:border-[#1e293b] text-xs font-semibold text-[#0f172a] dark:text-[#f8fafc] hover:border-[#cbd5e1] dark:hover:border-[#e2c06d]"
                    >
                      Send Another Message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <h2 className="font-heading font-bold text-xl text-[#0f172a] dark:text-[#f8fafc]">
                    Send a Message to the CEO
                  </h2>
                  <p className="text-xs text-[#475569] dark:text-[#cbd5e1]">
                    Fill in your project requirements below. All submissions are processed through our secure server pipeline with honeypot spam protection.
                  </p>

                  {/* Honeypot trap */}
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="hp_contact">Do not fill</label>
                    <input
                      id="hp_contact"
                      type="text"
                      value={honeypot}
                      onChange={e => setHoneypot(e.target.value)}
                      tabIndex={-1}
                      autoComplete="off"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold text-[#475569] dark:text-[#cbd5e1] uppercase tracking-wider mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={e => setName(e.target.value)}
                      placeholder="Your full name"
                      className="w-full px-4 py-3 rounded-xl border border-[#e2e8f0] dark:border-[#1e293b] bg-[#f8fafc] dark:bg-[#0b1220] text-sm text-[#0f172a] dark:text-[#f8fafc] focus:outline-none focus:border-[#cbd5e1] dark:focus:border-[#e2c06d]"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] font-semibold text-[#475569] dark:text-[#cbd5e1] uppercase tracking-wider mb-1">
                        Corporate Email *
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                        placeholder="corporate@domain.com"
                        className="w-full px-4 py-3 rounded-xl border border-[#e2e8f0] dark:border-[#1e293b] bg-[#f8fafc] dark:bg-[#0b1220] text-sm text-[#0f172a] dark:text-[#f8fafc] focus:outline-none focus:border-[#cbd5e1] dark:focus:border-[#e2c06d]"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-semibold text-[#475569] dark:text-[#cbd5e1] uppercase tracking-wider mb-1">
                        WhatsApp (Optional)
                      </label>
                      <input
                        type="tel"
                        value={phone}
                        onChange={e => setPhone(e.target.value)}
                        placeholder="+973 3xxx xxxx"
                        className="w-full px-4 py-3 rounded-xl border border-[#e2e8f0] dark:border-[#1e293b] bg-[#f8fafc] dark:bg-[#0b1220] text-sm text-[#0f172a] dark:text-[#f8fafc] focus:outline-none focus:border-[#cbd5e1] dark:focus:border-[#e2c06d]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold text-[#475569] dark:text-[#cbd5e1] uppercase tracking-wider mb-1">
                      Service Category
                    </label>
                    <select
                      value={service}
                      onChange={e => setService(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-[#e2e8f0] dark:border-[#1e293b] bg-[#f8fafc] dark:bg-[#0b1220] text-sm text-[#0f172a] dark:text-[#f8fafc] focus:outline-none focus:border-[#cbd5e1] dark:focus:border-[#e2c06d]"
                    >
                      <option value="business-registration">Bahrain Business Registration (CR)</option>
                      <option value="investor-visa">Investor & Partner Residency</option>
                      <option value="worker-visa">Worker Visas & LMRA Quota</option>
                      <option value="document-consultancy">Document Clearance & Attestation</option>
                      <option value="geo-aeo">GEO / AEO Engine Optimization</option>
                      <option value="ai-agents">Autonomous AI Sales Agents</option>
                      <option value="digital-marketing">Digital Performance Marketing &amp; VSL Funnels</option>
                      <option value="General Corporate Inquiry">General Corporate Inquiry</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold text-[#475569] dark:text-[#cbd5e1] uppercase tracking-wider mb-1">
                      Project Details / Brief *
                    </label>
                    <textarea
                      rows={4}
                      required
                      value={message}
                      onChange={e => setMessage(e.target.value)}
                      placeholder="Share your company background, target timeline, or specific questions..."
                      className="w-full px-4 py-3 rounded-xl border border-[#e2e8f0] dark:border-[#1e293b] bg-[#f8fafc] dark:bg-[#0b1220] text-xs text-[#0f172a] dark:text-[#f8fafc] focus:outline-none focus:border-[#cbd5e1] dark:focus:border-[#e2c06d]"
                    />
                  </div>

                  <div className="flex items-start gap-2 pt-1">
                    <input
                      id="contact-consent"
                      type="checkbox"
                      required
                      checked={consent}
                      onChange={e => setConsent(e.target.checked)}
                      className="mt-0.5 accent-[#0f172a] w-4 h-4 rounded cursor-pointer"
                    />
                    <label htmlFor="contact-consent" className="text-[11px] text-[#475569] dark:text-[#cbd5e1] cursor-pointer">
                      I agree to receive communications regarding this inquiry. I understand Bab Al-Khaleej and Back for Brand LLC are private consultancies and not government authorities.
                    </label>
                  </div>

                  {errorMsg && (
                    <div className="p-3 bg-[#fef2f2] dark:bg-[#450a0a]/60 border border-[#ff5d5d] rounded-xl flex items-center gap-2 text-xs text-[#991b1b] dark:text-[#fca5a5]">
                      <AlertCircle className="w-4 h-4 flex-none" />
                      <span>{errorMsg}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={loading}
                    className="btn-gold w-full py-4 rounded-full text-xs font-bold uppercase tracking-wider text-white dark:text-[#070b14] flex items-center justify-center gap-2 shadow-xl disabled:opacity-50"
                  >
                    <Send className="w-4 h-4" />
                    <span>{loading ? 'Transmitting to Server...' : 'Submit Inquiry'}</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        <AuthorityLinksBar scope="both" excludePath="/contact" />
      </div>
    </>
  );
}
