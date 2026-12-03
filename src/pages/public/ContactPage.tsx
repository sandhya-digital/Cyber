import React, { useState } from 'react';
import {
  Phone,
  MessageSquare,
  Mail,
  MapPin,
  Send,
  CheckCircle2,
  Clock,
  ArrowUpRight,
  Star,
  ShieldCheck,
  ExternalLink,
} from 'lucide-react';
import { api } from '../../services/api';
import { useLanguage } from '../../context/LanguageContext';
import { BrandLogo } from '../../components/common/BrandLogo';
import {
  OFFICIAL_EMAIL,
  OFFICIAL_PHONE,
  WHATSAPP_LINK,
  GOOGLE_REVIEW_LINK,
  GOOGLE_BUSINESS_PROFILE_LINK,
  OFFICIAL_GSTIN,
} from '../../data/googlePostsData';

export const ContactPage: React.FC = () => {
  const { t } = useLanguage();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [serviceOfInterest, setServiceOfInterest] = useState('PAN Card Assistance');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await api.createTicket({
        customerId: 'guest-contact',
        customerName: name,
        customerEmail: email,
        subject: `Inquiry: ${serviceOfInterest} from ${name}`,
        category: serviceOfInterest,
        priority: 'high',
        initialMessage: `Phone: ${phone}\nMessage: ${message}`,
      });
      setSubmitted(true);
    } catch {
      setSubmitted(true);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
      {/* Header */}
      <div className="max-w-3xl space-y-4">
        <div className="flex flex-wrap items-center gap-2.5 text-xs font-semibold text-slate-500 dark:text-slate-400">
          <BrandLogo size="sm" />
          <span className="text-indigo-600 dark:text-cyan-400 font-bold">Sandhya Enterprises</span>
          <span aria-hidden="true">·</span>
          <span>{t('ಸಂಪರ್ಕ ಪುಟ', 'Contact Page')}</span>
          <span aria-hidden="true">·</span>
          <span>{t('ಆನ್‌ಲೈನ್ ಸೇವೆಗಳು ಮತ್ತು ಡಿಜಿಟಲ್ ಪರಿಹಾರಗಳು', 'Online Services & Digital Solutions')}</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          {t('ಸಂಧ್ಯ ಎಂಟರ್‌ಪ್ರೈಸಸ್ ಜೊತೆ ನೇರವಾಗಿ ಸಂಪರ್ಕಿಸಿ', 'Connect Directly with Sandhya Enterprises')}
        </h1>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
          {t(
            'ಆನ್‌ಲೈನ್ ಅರ್ಜಿ ಸಹಾಯ, ದಾಖಲೆ ಪರಿಶೀಲನೆ ಅಥವಾ ಡಿಜಿಟಲ್ ಸೇವೆಗಳ ಮಾಹಿತಿಗಾಗಿ ಕರೆ ಮಾಡಿ, ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಸಂದೇಶ ಕಳುಹಿಸಿ ಅಥವಾ ಕೆಳಗಿನ ಫಾರ್ಮ್ ಭರ್ತಿ ಮಾಡಿ.',
            'Need guidance on online applications, certificates, or digital services? Call our helpline, chat directly on WhatsApp, or send your inquiry below.'
          )}
        </p>

        {/* Direct Action Buttons */}
        <div className="flex flex-wrap items-center gap-3 pt-2">
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold inline-flex items-center gap-2 shadow-sm transition-colors"
          >
            <MessageSquare className="w-4 h-4" />
            <span>{t('ವಾಟ್ಸಾಪ್ ಸಂಪರ್ಕ (+91 8073407706)', 'WhatsApp Button (+91 8073407706)')}</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
          <a
            href={GOOGLE_REVIEW_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-extrabold inline-flex items-center gap-2 shadow-sm transition-colors"
          >
            <Star className="w-4 h-4 fill-slate-950" />
            <span>{t('ಗೂಗಲ್ ವಿಮರ್ಶೆ ನೀಡಿ', 'Give Google Review')}</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
          <a
            href={GOOGLE_BUSINESS_PROFILE_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-800 dark:text-white text-xs font-bold inline-flex items-center gap-1.5 transition-colors"
          >
            <ExternalLink className="w-3.5 h-3.5 text-indigo-500" />
            <span>{t('ಗೂಗಲ್ ಬ್ಯುಸಿನೆಸ್ ಪ್ರೊಫೈಲ್', 'Google Business Profile')}</span>
          </a>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Column: Direct Business Info & Location Section */}
        <div className="lg:col-span-5 space-y-6">
          <div className="p-8 rounded-3xl bg-white dark:bg-[#0c1222] border border-slate-200 dark:border-slate-800 space-y-6">
            <div className="flex items-center gap-3 border-b border-slate-100 dark:border-slate-800 pb-4">
              <BrandLogo size="sm" />
              <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">Sandhya Enterprises</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {t('ಆನ್‌ಲೈನ್ ಸೇವೆಗಳು ಮತ್ತು ಡಿಜಿಟಲ್ ಪರಿಹಾರಗಳು', 'Online Services & Digital Solutions')}
                </p>
              </div>
            </div>

            <div className="space-y-4 text-xs">
              <div className="flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-xl bg-indigo-50 dark:bg-indigo-950 flex items-center justify-center text-indigo-600 dark:text-indigo-400 shrink-0">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[11px] text-slate-400 font-semibold">{t('ಅಧಿಕೃತ ಸಹಾಯವಾಣಿ', 'Official Helpline')}</div>
                  <a href="tel:+918073407706" className="text-sm font-bold text-slate-900 dark:text-white hover:text-indigo-600 font-mono">
                    {OFFICIAL_PHONE}
                  </a>
                  <div className="text-[11px] text-slate-500 mt-0.5">{t('ಸೋಮ–ಶನಿ, ಬೆಳಿಗ್ಗೆ 9:00 – ರಾತ್ರಿ 8:00 IST', 'Mon–Sat, 9:00 AM – 8:00 PM IST')}</div>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-xl bg-emerald-50 dark:bg-emerald-950 flex items-center justify-center text-emerald-600 dark:text-emerald-400 shrink-0">
                  <MessageSquare className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[11px] text-slate-400 font-semibold">{t('ವಾಟ್ಸಾಪ್ ಸಂಪರ್ಕ', 'WhatsApp Support')}</div>
                  <a
                    href={WHATSAPP_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-bold text-emerald-600 dark:text-emerald-400 hover:underline flex items-center gap-1"
                  >
                    <span>{OFFICIAL_PHONE}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                  <div className="text-[11px] text-slate-500 mt-0.5">{t('ನೇರ ವಾಟ್ಸಾಪ್ ಸಂದೇಶ ಮತ್ತು ದಾಖಲೆ ಮಾರ್ಗದರ್ಶನ', 'Direct chat & document support')}</div>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-xl bg-indigo-50 dark:bg-indigo-950 flex items-center justify-center text-indigo-600 dark:text-indigo-400 shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[11px] text-slate-400 font-semibold">{t('ಅಧಿಕೃತ ಇಮೇಲ್', 'Official Email')}</div>
                  <a href={`mailto:${OFFICIAL_EMAIL}`} className="text-sm font-bold text-slate-900 dark:text-white font-mono hover:underline break-all">
                    {OFFICIAL_EMAIL}
                  </a>
                  <div className="text-[11px] text-slate-500 mt-0.5">
                    GSTIN: <span className="font-mono font-semibold text-slate-700 dark:text-slate-300">{OFFICIAL_GSTIN}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-700 dark:text-slate-300 shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[11px] text-slate-400 font-semibold">{t('ಸ್ಥಳ ಮತ್ತು ಸೇವಾ ವ್ಯಾಪ್ತಿ', 'Location & Service Area')}</div>
                  <div className="text-xs font-bold text-slate-900 dark:text-white">
                    {t('ಕರ್ನಾಟಕ, ಭಾರತ · ಆನ್‌ಲೈನ್ ಸೇವಾ ವಿತರಣೆ', 'Karnataka, India · Online Service Delivery')}
                  </div>
                  <p className="text-[11px] text-slate-500 mt-0.5 leading-relaxed">
                    {t(
                      'ಸಂಪೂರ್ಣ ಆನ್‌ಲೈನ್ ಪ್ರಕ್ರಿಯೆ—ಮನೆಯಿಂದಲೇ ವಾಟ್ಸಾಪ್ ಮತ್ತು ಗ್ರಾಹಕ ಪೋರ್ಟಲ್ ಮೂಲಕ ಸೇವೆ ಪಡೆಯಿರಿ.',
                      '100% online service assistance across Karnataka & India via our portal and WhatsApp desk.'
                    )}
                  </p>
                  <a
                    href={GOOGLE_BUSINESS_PROFILE_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-indigo-600 dark:text-cyan-400 font-bold hover:underline mt-1"
                  >
                    <span>{t('ಗೂಗಲ್ ಬ್ಯುಸಿನೆಸ್‌ನಲ್ಲಿ ಸ್ಥಳ ಮತ್ತು ವಿವರ ನೋಡಿ', 'View Business Listing on Google')}</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Support Guarantee Card */}
          <div className="p-6 rounded-2xl bg-slate-50 dark:bg-[#0c1222] border border-slate-200 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-400 space-y-2">
            <div className="flex items-center gap-2 font-bold text-slate-900 dark:text-white">
              <Clock className="w-4 h-4 text-indigo-500" />
              <span>{t('ತ್ವರಿತ ಗ್ರಾಹಕ ಬೆಂಬಲ', 'Prompt Customer Support')}</span>
            </div>
            <p>
              {t(
                'ನಿಮ್ಮ ವಿಚಾರಣೆಗೆ ನಮ್ಮ ತಂಡವು ಕೆಲಸದ ಸಮಯದಲ್ಲಿ ವೇಗವಾಗಿ ಸ್ಪಂದಿಸುತ್ತದೆ. ಎಲ್ಲಾ ಪಾವತಿಗಳಿಗೆ ಅಧಿಕೃತ GST ಇನ್‌ವಾಯ್ಸ್ ನೀಡಲಾಗುತ್ತದೆ.',
                'Our team responds promptly during business hours. All confirmed orders receive official Sandhya Enterprises GST invoices.'
              )}
            </p>
          </div>
        </div>

        {/* Right Column: Inquiry Form */}
        <div className="lg:col-span-7">
          <div className="p-8 sm:p-10 rounded-3xl bg-white dark:bg-[#0c1222] border border-slate-200 dark:border-slate-800 shadow-sm">
            {submitted ? (
              <div className="py-12 text-center space-y-4">
                <CheckCircle2 className="w-16 h-16 text-emerald-500 mx-auto" />
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">{t('ವಿಚಾರಣೆ ಕಳುಹಿಸಲಾಗಿದೆ!', 'Inquiry Sent!')}</h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 max-w-md mx-auto">
                  {t('ಧನ್ಯವಾದಗಳು, ', 'Thank you, ')}
                  <strong>{name}</strong>.{' '}
                  {t(
                    'ಸಂಧ್ಯ ಎಂಟರ್‌ಪ್ರೈಸಸ್ ತಂಡಕ್ಕೆ ನಿಮ್ಮ ಸಂದೇಶ ತಲುಪಿದೆ. ನಾವು ಶೀಘ್ರದಲ್ಲೇ ನಿಮ್ಮನ್ನು ',
                    'Sandhya Enterprises has received your inquiry and will contact you via '
                  )}
                  <strong>{phone || email}</strong>
                  {t(' ಮೂಲಕ ಸಂಪರ್ಕಿಸುತ್ತೇವೆ.', ' shortly.')}
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="px-5 py-2.5 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-950 font-bold text-xs cursor-pointer"
                >
                  {t('ಮತ್ತೊಂದು ವಿಚಾರಣೆ ಕಳುಹಿಸಿ', 'Send Another Inquiry')}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 text-xs">
                <div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1">
                    {t('ಸೇವಾ ವಿಚಾರಣೆ ಕಳುಹಿಸಿ', 'Send a Service Inquiry')}
                  </h3>
                  <p className="text-slate-500">
                    {t('ನಿಮ್ಮ ಅಗತ್ಯವನ್ನು ತಿಳಿಸಿ, ನಮ್ಮ ತಂಡವು ಶೀಘ್ರದಲ್ಲೇ ಸಂಪರ್ಕಿಸುತ್ತದೆ.', 'Share your query and our team will respond promptly.')}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <div>
                    <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      {t('ಪೂರ್ಣ ಹೆಸರು *', 'Full Name *')}
                    </label>
                    <input
                      type="text"
                      required
                      placeholder={t('ನಿಮ್ಮ ಹೆಸರು', 'Enter your name')}
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-indigo-500"
                    />
                  </div>

                  <div>
                    <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      {t('ಮೊಬೈಲ್ / ವಾಟ್ಸಾಪ್ ಸಂಖ್ಯೆ *', 'Mobile / WhatsApp Number *')}
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="+91 9XXXXXXXXX"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-mono focus:outline-none focus:ring-1 focus:ring-indigo-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      {t('ಇಮೇಲ್ ವಿಳಾಸ *', 'Email Address *')}
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="name@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-indigo-500"
                    />
                  </div>

                  <div>
                    <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      {t('ಸೇವೆಯ ವಿಭಾಗ', 'Select Service')}
                    </label>
                    <select
                      value={serviceOfInterest}
                      onChange={(e) => setServiceOfInterest(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
                    >
                      <optgroup label={t('ಆನ್‌ಲೈನ್ ಸೇವೆಗಳು', 'Online Services')}>
                        <option value="PAN Card Assistance">{t('ಪ್ಯಾನ್ ಕಾರ್ಡ್ ಸಹಾಯ (PAN Card Assistance)', 'PAN Card Assistance')}</option>
                        <option value="Aadhaar Related Services">{t('ಆಧಾರ್ ಸಂಬಂಧಿತ ಸೇವೆಗಳು (Aadhaar Services)', 'Aadhaar Related Services')}</option>
                        <option value="Government Forms">{t('ಸರ್ಕಾರಿ ಫಾರ್ಮ್ ಸೇವೆಗಳು (Government Forms)', 'Government Forms')}</option>
                        <option value="Certificate Applications">{t('ಪ್ರಮಾಣಪತ್ರ ಅರ್ಜಿಗಳು (Certificates)', 'Certificate Applications')}</option>
                        <option value="Scholarship Applications">{t('ವಿದ್ಯಾರ್ಥಿವೇತನ ಅರ್ಜಿಗಳು (Scholarships)', 'Scholarship Applications')}</option>
                        <option value="Online Applications">{t('ಆನ್‌ಲೈನ್ ಅರ್ಜಿಗಳು (Online Applications)', 'Online Applications')}</option>
                        <option value="Document Services">{t('ದಾಖಲೆ ಸೇವೆಗಳು (Document Services)', 'Document Services')}</option>
                      </optgroup>
                      <optgroup label={t('ಡಿಜಿಟಲ್ ಸೇವೆಗಳು', 'Digital Services')}>
                        <option value="Website Design">{t('ವೆಬ್‌ಸೈಟ್ ವಿನ್ಯಾಸ (Website Design)', 'Website Design')}</option>
                        <option value="Logo Design">{t('ಲೋಗೋ ವಿನ್ಯಾಸ (Logo Design)', 'Logo Design')}</option>
                        <option value="Poster & Banner Design">{t('ಪೋಸ್ಟರ್ ಮತ್ತು ಬ್ಯಾನರ್ ವಿನ್ಯಾಸ', 'Poster & Banner Design')}</option>
                        <option value="Google Business Profile Setup">{t('ಗೂಗಲ್ ಬ್ಯುಸಿನೆಸ್ ಪ್ರೊಫೈಲ್ ಸೆಟಪ್', 'Google Business Profile Setup')}</option>
                        <option value="Digital Support Services">{t('ಡಿಜಿಟಲ್ ಬೆಂಬಲ ಸೇವೆಗಳು', 'Digital Support Services')}</option>
                      </optgroup>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    {t('ಸಂದೇಶ / ವಿವರಗಳು *', 'Message / Inquiry Details *')}
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder={t('ನಿಮ್ಮ ಅಗತ್ಯವನ್ನು ಇಲ್ಲಿ ಬರೆಯಿರಿ...', 'Write your message or service details here...')}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-indigo-500"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-3.5 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{submitting ? t('ಕಳುಹಿಸಲಾಗುತ್ತಿದೆ...', 'Submitting Inquiry...') : t('ವಿಚಾರಣೆ ಕಳುಹಿಸಿ', 'Send Inquiry')}</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
